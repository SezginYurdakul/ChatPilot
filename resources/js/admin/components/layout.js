export function layoutComponent() {
    return {
        sidebarOpen: false,
        _heartbeatInterval: null,
        _beforeUnloadHandler: null,
        _initialized: false,
        _offlineSent: false,
        passwordForm: null,
        passwordError: '',
        passwordSaved: false,
        passwordSaving: false,

        init() {
            if (this._initialized) {
                return
            }

            this._initialized = true
            this._offlineSent = false
            this.startHeartbeat()

            this._beforeUnloadHandler = () => this.goOffline()
            window.addEventListener('beforeunload', this._beforeUnloadHandler)
        },

        async logout() {
            this.stopHeartbeat()
            await this.goOffline()

            if (window.__chatpilot_app && typeof window.__chatpilot_app.logout === 'function') {
                window.__chatpilot_app.logout({ skipOffline: true })
            }
        },

        openPasswordForm() {
            this.passwordForm = { current_password: '', password: '', password_confirmation: '' }
            this.passwordError = ''
            this.passwordSaved = false
        },

        async changePassword() {
            this.passwordError = ''
            if (this.passwordForm.password.length < 8) { this.passwordError = 'Password must be at least 8 characters'; return }
            if (this.passwordForm.password !== this.passwordForm.password_confirmation) { this.passwordError = 'Passwords do not match'; return }

            this.passwordSaving = true
            try {
                await window.__chatpilot_api.patch('/v1/auth/password', this.passwordForm)
                this.passwordSaved = true
            } catch (err) {
                this.passwordError = err.data?.message || err.message || 'Failed to change password'
            } finally {
                this.passwordSaving = false
            }
        },

        startHeartbeat() {
            if (this._heartbeatInterval) {
                return
            }

            this.sendHeartbeat()
            this._heartbeatInterval = setInterval(() => this.sendHeartbeat(), 10000)
        },

        stopHeartbeat() {
            if (this._heartbeatInterval) {
                clearInterval(this._heartbeatInterval)
                this._heartbeatInterval = null
            }
        },

        async sendHeartbeat() {
            const token = window.__chatpilot_api.getToken()
            if (!token) {
                return
            }

            try {
                await window.__chatpilot_api.post('/v1/admin/presence/heartbeat')
            } catch (error) {
                if (error.message === 'Unauthorized') {
                    this.stopHeartbeat()
                }
            }
        },

        async goOffline() {
            if (this._offlineSent) {
                return
            }

            try {
                const token = window.__chatpilot_api.getToken()
                if (!token) return

                this._offlineSent = true

                await fetch(window.location.origin + '/api/v1/admin/presence/offline', {
                    method: 'POST',
                    keepalive: true,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                    body: '{}',
                })
            } catch {
                this._offlineSent = false
            }
        },

        destroy() {
            this.stopHeartbeat()
            if (this._beforeUnloadHandler) {
                window.removeEventListener('beforeunload', this._beforeUnloadHandler)
                this._beforeUnloadHandler = null
            }
        }
    }
}
