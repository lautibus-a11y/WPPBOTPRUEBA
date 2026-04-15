import qrcode from "qrcode";
import pkg from "whatsapp-web.js";
import { env } from "../config/env.js";
import { botControlService } from "../services/bot-control.service.js";
import { logger } from "../utils/logger.js";
const { Client, LocalAuth } = pkg;
export const whatsappClient = new Client({
    authStrategy: new LocalAuth({
        clientId: "broadcastweb-bot",
    }),
    puppeteer: {
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
    },
});
export const bindClientLifecycleEvents = () => {
    whatsappClient.on("qr", async (qr) => {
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
    whatsappClient.on("disconnected", (reason) => {
        botControlService.setStatus("disconnected");
        logger.warn({ reason }, "Cliente desconectado de WhatsApp.");
    });
    whatsappClient.on("auth_failure", (message) => {
        botControlService.setStatus("disconnected");
        logger.error({ message }, "Fallo de autenticacion de WhatsApp.");
    });
};
