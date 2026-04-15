class BotControlService {
    paused = false;
    status = "initializing";
    lastQrDataUrl = null;
    pause() {
        this.paused = true;
    }
    resume() {
        this.paused = false;
    }
    isPaused() {
        return this.paused;
    }
    setStatus(status) {
        this.status = status;
    }
    getStatus() {
        return this.status;
    }
    setQrDataUrl(qr) {
        this.lastQrDataUrl = qr;
    }
    getQrDataUrl() {
        return this.lastQrDataUrl;
    }
}
export const botControlService = new BotControlService();
