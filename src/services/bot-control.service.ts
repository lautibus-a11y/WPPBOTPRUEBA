type BotStatus = "initializing" | "qr_ready" | "authenticated" | "ready" | "disconnected";

class BotControlService {
  private paused = false;
  private status: BotStatus = "initializing";
  private lastQrDataUrl: string | null = null;

  pause(): void {
    this.paused = true;
  }

  resume(): void {
    this.paused = false;
  }

  isPaused(): boolean {
    return this.paused;
  }

  setStatus(status: BotStatus): void {
    this.status = status;
  }

  getStatus(): BotStatus {
    return this.status;
  }

  setQrDataUrl(qr: string | null): void {
    this.lastQrDataUrl = qr;
  }

  getQrDataUrl(): string | null {
    return this.lastQrDataUrl;
  }
}

export const botControlService = new BotControlService();
