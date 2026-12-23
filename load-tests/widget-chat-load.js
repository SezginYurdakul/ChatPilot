import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Rate, Trend } from 'k6/metrics';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';
const SITE_KEY = __ENV.SITE_KEY || '';
const VISITORS = Number(__ENV.VISITORS || 100);
const LANGUAGE = __ENV.LANGUAGE || 'nl';
const MESSAGE_LENGTH = Number(__ENV.MESSAGE_LENGTH || 1000);
const SESSION_SECONDS = Number(__ENV.SESSION_SECONDS || 30);
const HEARTBEAT_INTERVAL = Number(__ENV.HEARTBEAT_INTERVAL || 10);
const MESSAGE_INTERVAL = Number(__ENV.MESSAGE_INTERVAL || 6);
const POLL_INTERVAL = Number(__ENV.POLL_INTERVAL || 3);
const MAINTAIN_ADMIN_ONLINE = (__ENV.MAINTAIN_ADMIN_ONLINE || 'true') === 'true';
const ADMIN_HEARTBEAT_INTERVAL = Number(__ENV.ADMIN_HEARTBEAT_INTERVAL || 10);
const ADMIN_TOKEN = __ENV.ADMIN_TOKEN || '';
const ADMIN_EMAIL = __ENV.ADMIN_EMAIL || '';
const ADMIN_PASSWORD = __ENV.ADMIN_PASSWORD || '';

const conversationCreateDuration = new Trend('conversation_create_duration');
const messageSendDuration = new Trend('message_send_duration');
const heartbeatDuration = new Trend('heartbeat_duration');
const pollDuration = new Trend('poll_duration');
const conversationCreateFailures = new Counter('conversation_create_failures');
const messageSendFailures = new Counter('message_send_failures');
const heartbeatFailures = new Counter('heartbeat_failures');
const pollFailures = new Counter('poll_failures');
const successRate = new Rate('scenario_success');

const scenarios = {
    widget_load: {
        executor: 'per-vu-iterations',
        exec: 'widgetSession',
        vus: VISITORS,
        iterations: 1,
        maxDuration: '10m',
    },
};

if (MAINTAIN_ADMIN_ONLINE) {
    scenarios.admin_presence = {
        executor: 'constant-vus',
        exec: 'adminPresence',
        vus: 1,
        duration: `${SESSION_SECONDS + 5}s`,
    };
}

export const options = {
    scenarios,
    thresholds: {
        http_req_failed: ['rate<0.05'],
        scenario_success: ['rate>0.95'],
        conversation_create_duration: ['p(95)<1500'],
        message_send_duration: ['p(95)<3000'],
        heartbeat_duration: ['p(95)<1500'],
        poll_duration: ['p(95)<2000'],
    },
};

function buildMessage(length) {
    const seed = 'nederlandse-testtekst-';
    return seed.repeat(Math.ceil(length / seed.length)).slice(0, length);
}

function jsonHeaders(extra = {}) {
    return {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...extra,
    };
}

function nextActionDelay(now, heartbeatAt, messageAt, pollAt, sessionDeadline) {
    const nextTick = Math.min(heartbeatAt, messageAt, pollAt, sessionDeadline);
    return Math.max(0, nextTick - now);
}

function adminHeaders(token) {
    return jsonHeaders({
        Authorization: `Bearer ${token}`,
    });
}

export function setup() {
    if (!MAINTAIN_ADMIN_ONLINE) {
        return { adminToken: null };
    }

    if (ADMIN_TOKEN) {
        return { adminToken: ADMIN_TOKEN };
    }

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
        throw new Error('Set ADMIN_TOKEN or ADMIN_EMAIL and ADMIN_PASSWORD when MAINTAIN_ADMIN_ONLINE=true.');
    }

    const loginResponse = http.post(
        `${BASE_URL}/api/v1/auth/login`,
        JSON.stringify({
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
        }),
        {
            headers: jsonHeaders(),
            tags: {
                endpoint: 'admin_login',
            },
        },
    );

    const loggedIn = check(loginResponse, {
        'admin login accepted': (res) => res.status === 200,
        'admin token returned': (res) => Boolean(res.json('token')),
    });

    if (!loggedIn) {
        throw new Error(`Admin login failed with status ${loginResponse.status}`);
    }

    return { adminToken: loginResponse.json('token') };
}

export function adminPresence(data) {
    if (!MAINTAIN_ADMIN_ONLINE || !data.adminToken) {
        return;
    }

    const deadline = Date.now() + (SESSION_SECONDS + 2) * 1000;

    while (Date.now() < deadline) {
        const response = http.post(
            `${BASE_URL}/api/v1/admin/presence/heartbeat`,
            null,
            {
                headers: adminHeaders(data.adminToken),
                tags: {
                    endpoint: 'admin_presence_heartbeat',
                },
            },
        );

        check(response, {
            'admin heartbeat accepted': (res) => res.status === 200,
        });

        sleep(ADMIN_HEARTBEAT_INTERVAL);
    }

    http.post(
        `${BASE_URL}/api/v1/admin/presence/offline`,
        null,
        {
            headers: adminHeaders(data.adminToken),
            tags: {
                endpoint: 'admin_presence_offline',
            },
        },
    );
}

export function widgetSession() {
    if (!SITE_KEY) {
        throw new Error('SITE_KEY environment variable is required.');
    }

    const visitorName = `Load Visitor ${__VU}`;
    const conversationPayload = JSON.stringify({
        visitor_name: visitorName,
        metadata: {
            page_url: `https://load-test.local/session/${__VU}`,
            language: LANGUAGE,
        },
    });

    const conversationResponse = http.post(
        `${BASE_URL}/api/v1/conversations`,
        conversationPayload,
        {
            headers: jsonHeaders({
                'X-Site-Key': SITE_KEY,
            }),
            tags: {
                endpoint: 'create_conversation',
            },
        },
    );

    conversationCreateDuration.add(conversationResponse.timings.duration);

    const conversationCreated = check(conversationResponse, {
        'conversation created': (res) => res.status === 201,
        'conversation contains id': (res) => Boolean(res.json('id')),
        'conversation contains visitor token': (res) => Boolean(res.json('visitor_token')),
    });

    if (!conversationCreated) {
        conversationCreateFailures.add(1);
        successRate.add(false);
        return;
    }

    const conversationId = conversationResponse.json('id');
    const visitorToken = conversationResponse.json('visitor_token');
    const sessionDeadline = Date.now() + SESSION_SECONDS * 1000;
    let nextHeartbeatAt = Date.now();
    let nextMessageAt = Date.now();
    let nextPollAt = Date.now();
    let lastMessageId = null;
    let scenarioOk = true;
    let messageSequence = 0;

    while (Date.now() < sessionDeadline) {
        const now = Date.now();

        if (now >= nextHeartbeatAt) {
            const heartbeatResponse = http.post(
                `${BASE_URL}/api/v1/conversations/${conversationId}/heartbeat`,
                null,
                {
                    headers: jsonHeaders({
                        'X-Site-Key': SITE_KEY,
                        'X-Visitor-Token': visitorToken,
                    }),
                    tags: {
                        endpoint: 'heartbeat',
                    },
                },
            );

            heartbeatDuration.add(heartbeatResponse.timings.duration);

            const heartbeatOk = check(heartbeatResponse, {
                'heartbeat accepted': (res) => res.status === 200,
                'heartbeat online true': (res) => res.json('online') === true,
            });

            if (!heartbeatOk) {
                heartbeatFailures.add(1);
                scenarioOk = false;
            }

            nextHeartbeatAt = now + HEARTBEAT_INTERVAL * 1000;
        }

        if (now >= nextMessageAt) {
            messageSequence += 1;
            const messagePayload = JSON.stringify({
                text: `${buildMessage(MESSAGE_LENGTH - 16)}-${__VU}-${messageSequence}`,
                language: LANGUAGE,
            });

            const messageResponse = http.post(
                `${BASE_URL}/api/v1/conversations/${conversationId}/messages`,
                messagePayload,
                {
                    headers: jsonHeaders({
                        'X-Site-Key': SITE_KEY,
                        'X-Visitor-Token': visitorToken,
                    }),
                    tags: {
                        endpoint: 'send_message',
                    },
                },
            );

            messageSendDuration.add(messageResponse.timings.duration);

            const messageSent = check(messageResponse, {
                'message accepted': (res) => res.status === 201,
                'message payload returned': (res) => Boolean(res.json('message.id')),
            });

            if (!messageSent) {
                messageSendFailures.add(1);
                scenarioOk = false;
            } else {
                lastMessageId = messageResponse.json('message.id');
            }

            nextMessageAt = now + MESSAGE_INTERVAL * 1000;
        }

        if (now >= nextPollAt) {
            const afterQuery = lastMessageId ? `?after=${lastMessageId}&language=${LANGUAGE}` : `?language=${LANGUAGE}`;
            const pollResponse = http.get(
                `${BASE_URL}/api/v1/conversations/${conversationId}/messages${afterQuery}`,
                {
                    headers: jsonHeaders({
                        'X-Site-Key': SITE_KEY,
                        'X-Visitor-Token': visitorToken,
                    }),
                    tags: {
                        endpoint: 'poll_messages',
                    },
                },
            );

            pollDuration.add(pollResponse.timings.duration);

            const pollOk = check(pollResponse, {
                'poll accepted': (res) => res.status === 200,
                'poll payload returned': (res) => Array.isArray(res.json('messages')),
            });

            if (!pollOk) {
                pollFailures.add(1);
                scenarioOk = false;
            }

            nextPollAt = now + POLL_INTERVAL * 1000;
        }

        const delaySeconds = nextActionDelay(
            Date.now(),
            nextHeartbeatAt,
            nextMessageAt,
            nextPollAt,
            sessionDeadline,
        ) / 1000;

        if (delaySeconds > 0) {
            sleep(delaySeconds);
        }
    }

    http.post(
        `${BASE_URL}/api/v1/conversations/${conversationId}/offline`,
        null,
        {
            headers: jsonHeaders({
                'X-Site-Key': SITE_KEY,
                'X-Visitor-Token': visitorToken,
            }),
            tags: {
                endpoint: 'offline',
            },
        },
    );

    successRate.add(scenarioOk);
}
