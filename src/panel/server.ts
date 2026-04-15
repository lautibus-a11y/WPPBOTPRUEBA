import express, { type RequestHandler } from "express";
import { env, getPanelWebUrl } from "../config/env.js";
import {
  addToBlacklist,
  listBlacklist,
  removeFromBlacklist,
} from "../database/repositories/blacklist.repository.js";
import { clearUsersMemory } from "../database/repositories/user.repository.js";
import { botControlService } from "../services/bot-control.service.js";
import { logger } from "../utils/logger.js";
import { getPanelTemplateMeta, PANEL_BUILD_ID, renderAdminPanelHtml } from "./render-panel.js";

const sendPanelDebugJson: RequestHandler = (_req, res) => {
  const meta = getPanelTemplateMeta();
  res.json({
    buildId: PANEL_BUILD_ID,
    cwd: process.cwd(),
    templatePath: meta.path,
    templateExists: meta.exists,
    templateMtimeMs: meta.mtimeMs,
    note:
      "Si ves otro diseño o Cannot GET: otra carpeta del proyecto (duplicado NFC/NFD) u otro proceso en el mismo puerto. Revisa el log 'Panel HTTP listo' y usá la misma URL (http://localhost:PUERTO).",
    panelUrl: getPanelWebUrl(),
  });
};

export const startAdminPanel = async (): Promise<void> => {
  const app = express();
  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());

  app.get("/", async (_, res) => {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("X-Broadcastweb-Panel", PANEL_BUILD_ID);
    const entries = await listBlacklist();
    const status = botControlService.getStatus();
    const paused = botControlService.isPaused();
    const qrDataUrl = botControlService.getQrDataUrl();

    const html = renderAdminPanelHtml({
      status,
      paused,
      qrDataUrl,
      blacklist: entries,
    });
    res.type("html").send(html);
  });

  app.get("/debug/panel", sendPanelDebugJson);
  app.get("/debug-panel", sendPanelDebugJson);
  app.get("/api/panel-debug", sendPanelDebugJson);

  app.post("/bot/toggle", (_, res) => {
    if (botControlService.isPaused()) {
      botControlService.resume();
    } else {
      botControlService.pause();
    }
    res.redirect("/");
  });

  app.post("/bot/reset-memory", async (_, res) => {
    try {
      await clearUsersMemory();
      logger.info("Memoria de chats (usuarios) reseteada desde el panel.");
    } catch (error) {
      logger.error({ error }, "Error al resetear memoria de usuarios.");
    }
    res.redirect("/");
  });

  app.post("/blacklist/add", async (req, res) => {
    const { waId, reason } = req.body as { waId?: string; reason?: string };
    if (!waId?.trim()) {
      return res.status(400).send("waId es requerido");
    }
    await addToBlacklist(waId.trim(), reason?.trim() || undefined);
    return res.redirect("/");
  });

  app.post("/blacklist/remove", async (req, res) => {
    const { waId } = req.body as { waId?: string };
    if (!waId?.trim()) {
      return res.status(400).send("waId es requerido");
    }
    await removeFromBlacklist(waId.trim());
    return res.redirect("/");
  });

  app.get("/api/status", (_, res) => {
    res.json({
      buildId: PANEL_BUILD_ID,
      status: botControlService.getStatus(),
      paused: botControlService.isPaused(),
      hasQr: Boolean(botControlService.getQrDataUrl()),
    });
  });

  const baseUrl = getPanelWebUrl();

  app.listen(env.port, env.host, () => {
    const meta = getPanelTemplateMeta();
    logger.info(
      {
        buildId: PANEL_BUILD_ID,
        cwd: process.cwd(),
        host: env.host,
        port: env.port,
        panelTemplatePath: meta.path,
        panelTemplateExists: meta.exists,
      },
      "Panel HTTP listo (usá la URL de abajo en el navegador)",
    );
    logger.info(
      `Panel UI ${baseUrl}/ · debug ${baseUrl}/debug-panel · escucha en ${env.host}:${env.port} · X-Broadcastweb-Panel=${PANEL_BUILD_ID}`,
    );
  });
};
