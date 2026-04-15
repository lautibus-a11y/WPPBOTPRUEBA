import { config } from "dotenv";
config();
const required = (name, fallback) => {
    const value = process.env[name] ?? fallback;
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
};
const rawPort = process.env.PORT ?? "3000";
const rawHost = process.env.HOST?.trim();
export const env = {
    nodeEnv: process.env.NODE_ENV ?? "development",
    /** Puerto HTTP del panel (ej. 3000). */
    port: Number(rawPort),
    /**
     * Interfaz donde escucha Express.
     * Local: 127.0.0.1 o localhost → abrís http://localhost:PUERTO
     * Produccion (Railway, etc.): 0.0.0.0 para aceptar conexiones externas.
     */
    host: rawHost || "127.0.0.1",
    botName: process.env.BOT_NAME ?? "BroadCastweb Bot",
    businessName: process.env.BUSINESS_NAME ?? "BroadCastweb - Soluciones Informaticas",
    responseDelayMs: Number(process.env.RESPONSE_DELAY_MS ?? 1200),
    databaseUrl: required("DATABASE_URL", "file:./prisma/dev.db"),
};
const loopbackHosts = new Set(["127.0.0.1", "localhost", "::1"]);
export const getPanelWebUrl = () => {
    if (loopbackHosts.has(env.host) || env.host === "") {
        return `http://localhost:${env.port}`;
    }
    if (env.host === "0.0.0.0") {
        return `http://localhost:${env.port}`;
    }
    return `http://${env.host}:${env.port}`;
};
