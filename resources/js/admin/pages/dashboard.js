export function dashboardPage() {
    return {
        stats: null,
        period: '7d',
        loading: true,
        error: '',
        trendActive: null,
        visitorSort: { key: 'last_chat_at', desc: true },

        init() {
            this.loadStats()
        },

        async loadStats() {
            this.loading = true
            this.error = ''
            try {
                const data = await window.__chatpilot_api.get(`/v1/admin/stats?period=${this.period}`)
                this.trendActive = null
                this.stats = data
            } catch (err) {
                this.error = err.message || 'Failed to load stats'
            } finally {
                this.loading = false
            }
        },

        changePeriod(p) {
            this.period = p
            this.loadStats()
        },

        maxDaily() {
            if (!this.stats?.daily_conversations?.length) return 1
            return Math.max(...this.stats.daily_conversations.map(d => d.count || 0), 1)
        },

        barHeight(count) {
            return Math.max((count / this.maxDaily()) * 120, 2) + 'px'
        },

        // At most 7 dates fit under a chart on a phone
        showsTick(i, total) {
            return i % Math.ceil(total / 7) === 0
        },

        // ----- Visitor satisfaction -----

        ratingChange() {
            const { average, previous_average: previous } = this.stats.ratings
            const period = `previous ${parseInt(this.stats.period)} days`
            if (average === null || previous === null) return { text: `No ratings in the ${period}`, tone: 'text-gray-500' }

            const change = Math.round((average - previous) * 10) / 10
            if (change === 0) return { text: `Same as the ${period}`, tone: 'text-gray-500' }

            return {
                text: `${change > 0 ? '▲' : '▼'} ${Math.abs(change).toFixed(1)} vs ${period}`,
                tone: change > 0 ? 'text-green-700' : 'text-red-700',
            }
        },

        distributionWidth(count) {
            return (count / Math.max(...this.stats.ratings.distribution.map(d => d.count), 1)) * 100 + '%'
        },

        // Positions are percentages of the plot area, so the chart follows the card width
        trendX(i) {
            return ((i + 0.5) / this.stats.ratings.trend.length) * 100
        },

        trendY(average) {
            return ((5 - average) / 4) * 100
        },

        trendLine() {
            return this.stats.ratings.trend
                .map((step, i) => step.average === null ? null : `${this.trendX(i)},${this.trendY(step.average)}`)
                .filter(Boolean)
                .join(' ')
        },

        trendTicks() {
            return this.stats.ratings.trend
                .map((step, i) => ({ text: this.formatDay(step.from), x: this.trendX(i) }))
                .filter((_, i) => this.showsTick(i, this.stats.ratings.trend.length))
        },

        trendLabel(step) {
            return step.from === step.to
                ? this.formatDay(step.from)
                : `${this.formatDay(step.from)} – ${this.formatDay(step.to)}`
        },

        formatDay(date) {
            // Days come from the server in UTC
            return new Date(date).toLocaleDateString([], { month: 'short', day: 'numeric', timeZone: 'UTC' })
        },

        plural(count, word) {
            return `${count} ${word}${count === 1 ? '' : 's'}`
        },

        sortVisitors(key) {
            // A new column starts with what needs attention: the lowest score, or the highest count and date
            const desc = this.visitorSort.key === key ? !this.visitorSort.desc : key !== 'average' && key !== 'lowest'
            this.visitorSort = { key, desc }
        },

        sortedVisitors() {
            const { key, desc } = this.visitorSort
            return [...this.stats.ratings.visitors].sort((a, b) => {
                const order = a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0
                return desc ? -order : order
            })
        }
    }
}
