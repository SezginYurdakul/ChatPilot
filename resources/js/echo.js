import Echo from 'laravel-echo';

import Pusher from 'pusher-js';
import { api } from './admin/api.js';
window.Pusher = Pusher;

window.Echo = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: import.meta.env.VITE_REVERB_PORT ?? 80,
    wssPort: import.meta.env.VITE_REVERB_PORT ?? 443,
    forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
    enabledTransports: ['ws', 'wss'],
    // Private channels: ask the API with the current login token
    channelAuthorization: {
        customHandler: ({ socketId, channelName }, callback) => {
            api.post('/v1/admin/broadcasting/auth', { socket_id: socketId, channel_name: channelName })
                .then((data) => callback(null, data))
                .catch((error) => callback(error, null));
        },
    },
});
