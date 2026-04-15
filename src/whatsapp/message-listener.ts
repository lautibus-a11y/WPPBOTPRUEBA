import { resolveBotReply } from "../bot/command-handler.js";
import { env } from "../config/env.js";
import { isBlacklisted } from "../database/repositories/blacklist.repository.js";
import { upsertUser } from "../database/repositories/user.repository.js";
import { botControlService } from "../services/bot-control.service.js";
import { delay } from "../utils/delay.js";
import { logger } from "../utils/logger.js";
import { whatsappClient } from "./client.js";

const startupTimestamp = Date.now();

const shouldIgnoreMessage = async (message: any): Promise<boolean> => {
  if (message.from.includes("@g.us")) {
    return true;
  }

  if (!message.from.endsWith("@c.us")) {
    return true;
  }

  if (message.timestamp * 1000 < startupTimestamp) {
    return true;
  }

  if (message.fromMe || message.type !== "chat") {
    return true;
  }

  if (botControlService.isPaused()) {
    return true;
  }

  return isBlacklisted(message.from);
};

export const bindMessageListener = (): void => {
  whatsappClient.on("message", async (message: any) => {
    try {
      if (await shouldIgnoreMessage(message)) {
        return;
      }

      const contact = await message.getContact();
      await upsertUser(message.from, contact.pushname ?? contact.name);

      const reply = resolveBotReply(message.body, contact.pushname ?? contact.name);
      
      const chat = await message.getChat();
      await chat.sendStateTyping();

      const randomDelay = Math.floor(Math.random() * 4000) + 1000; // 1 to 5 seconds
      await delay(randomDelay);

      await chat.clearState();
      await message.reply(reply);

      logger.info({ from: message.from, body: message.body }, "Mensaje procesado y respondido.");
    } catch (error) {
      logger.error({ error, from: message.from }, "No se pudo procesar el mensaje entrante.");
    }
  });
};
