import qrcode from "qrcode";
import pkg from "whatsapp-web.js";
import { env } from "../config/env.js";
import { botControlService } from "../services/bot-control.service.js";
import { logger } from "../utils/logger.js";

const { Client, LocalAuth } = pkg as any;

export const whatsappClient = new Client({
  authStrategy: new LocalAuth({
    clientId: "broadcastweb-bot",
  }),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
  webVersionCache: {
    type: "remote",
    remotePath:
      "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html",
  },
});

export const bindClientLifecycleEvents = (): void => {
  whatsappClient.on("qr", async (qr: string) => {
    botControlService.setStatus("qr_ready");
    const qrDataUrl = await qrcode.toDataURL(qr);
    botControlService.setQrDataUrl(qrDataUrl);
    logger.info("QR generado. Escanealo desde el panel admin.");
  });

  whatsappClient.on("authenticated", () => {
    botControlService.setStatus("authenticated");
    botControlService.setQrDataUrl(null);
    logger.info("Sesion autenticada correctamente.");
  });

  whatsappClient.on("ready", () => {
    botControlService.setStatus("ready");
    botControlService.setQrDataUrl(null);
    logger.info(`${env.botName} conectado y listo para responder.`);
  });

  whatsappClient.on("disconnected", (reason: string) => {
    botControlService.setStatus("disconnected");
    logger.warn({ reason }, "Cliente desconectado de WhatsApp.");
  });

  whatsappClient.on("auth_failure", (message: string) => {
    botControlService.setStatus("disconnected");
    logger.error({ message }, "Fallo de autenticacion de WhatsApp.");
  });
};
