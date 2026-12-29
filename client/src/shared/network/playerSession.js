import { getApiUrl } from "./serverUrl.js";

export class PlayerSession {
    constructor(apiPrefix, onExpired) {
        this.apiPrefix = apiPrefix;
        this.onExpired = onExpired;
        this.accessToken = null;
        this.refreshToken = null;
        this.refreshTimer = null;
        this.refreshEarly = 2 * 60 * 1000;
        this.retryDelay = 15 * 1000;
    }

    start(data) {
        this.accessToken = data.access_token;
        this.refreshToken = data.refresh_token;
        this.scheduleRefresh(data.expires_in * 1000 - this.refreshEarly);
    }

    getAccessToken() {
        return this.accessToken;
    }

    getRefreshToken() {
        return this.refreshToken;
    }

    scheduleRefresh(delay) {
        clearTimeout(this.refreshTimer);
        this.refreshTimer = setTimeout(() => this.refresh(), Math.max(delay, 0));
    }

    async refresh() {
        const request = await fetch(getApiUrl(this.apiPrefix + "login/refresh"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ "refresh_token": this.refreshToken })
        }).catch(() => null);

        if(request?.status === 401) {
            this.stop();
            this.onExpired();
            return;
        }

        if(request == null || !request.ok) {
            this.scheduleRefresh(this.retryDelay);
            return;
        }

        const response = await request.json();
        this.start(response.data);
    }

    stop() {
        clearTimeout(this.refreshTimer);
        this.accessToken = null;
        this.refreshToken = null;
    }
}
