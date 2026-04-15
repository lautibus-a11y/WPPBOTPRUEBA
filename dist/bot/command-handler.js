import { buildMenuMessage, buildWelcomeMessage, businessInfo, contactMessage, servicesMessage, } from "./content.js";
export const resolveBotReply = (messageBody, pushName) => {
    const normalized = messageBody.trim().toLowerCase();
    if (!normalized) {
        return buildMenuMessage();
    }
    if (["hola", "buenas", "buen dia", "buenas tardes", "buenas noches", "menu", "menú"].includes(normalized)) {
        return `${buildWelcomeMessage(pushName)}\n\n${buildMenuMessage()}`;
    }
    if (normalized === "servicios" || normalized === "1") {
        return servicesMessage;
    }
    if (normalized === "info" || normalized === "2") {
        return businessInfo;
    }
    if (normalized === "contacto" || normalized === "3") {
        return contactMessage;
    }
    if (normalized === "4") {
        return buildMenuMessage();
    }
    return `Gracias por escribirnos 🙌

No entendi del todo tu mensaje. Escribi *menu* para ver opciones o *servicios* para recibir toda la info.`;
};
