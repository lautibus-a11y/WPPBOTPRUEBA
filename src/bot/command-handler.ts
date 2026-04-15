import {
  buildMenuMessage,
  buildWelcomeMessage,
  businessInfo,
  contactMessage,
  serviceChosenMessage,
  servicesMessage,
} from "./content.js";

const serviceKeywords = [
  "web", "pagina", "aplicación", "aplicacion", "app", "bot", "chatbot",
  "sistema", "gestión", "gestion", "ia", "automatización", "automatizacion",
  "soporte", "técnico", "tecnico", "medida", "diseño"
];

export const resolveBotReply = (messageBody: string, pushName?: string): string => {
  const normalized = messageBody.trim().toLowerCase();

  if (!normalized) {
    return buildMenuMessage();
  }

  if (["hola", "buenas", "buen dia", "buenas tardes", "buenas noches", "menu", "menú"].includes(normalized)) {
    return buildWelcomeMessage(pushName);
  }

  if (normalized === "servicios" || normalized === "1") {
    return servicesMessage;
  }

  if (normalized === "info" || normalized === "2") {
    return businessInfo;
  }

  if (normalized === "contacto" || normalized === "3" || normalized === "asesor") {
    return contactMessage;
  }
  
  const isServiceChosen = serviceKeywords.some(kw => normalized.includes(kw));
  if (isServiceChosen || normalized.length > 30) {
    // Si menciona un servicio o nos cuenta algo largo, asumimos que está contando su idea
    return serviceChosenMessage;
  }

  return `¡Ups! No te entendí del todo 😅

Escribí *menu* o *1*, *2*, *3* para ver las opciones disponibles 🙌`;
};
