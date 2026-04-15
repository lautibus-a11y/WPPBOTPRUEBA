import { fileURLToPath } from "node:url";
import { prisma } from "./database/prisma.js";
import { startAdminPanel } from "./panel/server.js";
import { PANEL_BUILD_ID } from "./panel/render-panel.js";
import { logger } from "./utils/logger.js";
import { bindClientLifecycleEvents, whatsappClient } from "./whatsapp/client.js";
import { bindMessageListener } from "./whatsapp/message-listener.js";
logger.info({
    entry: fileURLToPath(import.meta.url),
    cwd: process.cwd(),
    panelBuildId: PANEL_BUILD_ID,
}, "Inicio del proceso (si esto no coincide con la carpeta de Cursor, tenes dos copias del proyecto)");
const bootstrap = async () => {
    try {
        bindClientLifecycleEvents();
        bindMessageListener();
        await startAdminPanel();
        await whatsappClient.initialize();
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (message.includes("browser is already running")) {
            logger.error("Ya hay otra instancia del bot usando la misma sesion de WhatsApp. Cerra el otro proceso (o Chromium) y volve a ejecutar.");
        }
        const normalizedError = error instanceof Error
            ? { name: error.name, message: error.message, stack: error.stack }
            : { value: String(error) };
        logger.fatal({ error: normalizedError }, "Error fatal al iniciar la aplicacion.");
        await prisma.$disconnect();
        process.exit(1);
    }
};
bootstrap();
const gracefulShutdown = async () => {
    logger.info("Cerrando servicios...");
    await whatsappClient.destroy().catch(() => undefined);
    await prisma.$disconnect();
    process.exit(0);
};
process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);
