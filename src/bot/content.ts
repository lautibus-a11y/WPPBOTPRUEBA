import { env } from "../config/env.js";

export const buildWelcomeMessage = (name?: string): string => {
  const salutation = name ? `¡Hola ${name}! 👋` : "¡Hola! 👋";
  return `${salutation} Soy el asistente inteligente de *${env.businessName}* ✨

¿En qué te puedo ayudar hoy? Escribí el número de la opción:

1️⃣ Servicios 🛠️
2️⃣ Sobre nosotros 🏢
3️⃣ Hablar con un asesor 👨‍💻`;
};

export const buildMenuMessage = (): string => `¡Acá tenés el menú! 📋👇

1️⃣ *Servicios*
2️⃣ *Info*
3️⃣ *Asesor*`;

export const businessInfo = `En *${env.businessName}* desarrollamos tecnología a medida para potenciar negocios, automatizar tareas y vender más 🚀 ¡Nos encanta dar buenas soluciones! ✨`;

export const servicesMessage = `Estos son nuestros servicios estrella 💻:

▪️ Páginas y Diseño Web 🌐
▪️ Aplicaciones a Medida 📱
▪️ Chatbots para WhatsApp 🤖
▪️ Sistemas de Gestión 📊
▪️ IA y Automatizaciones 🧠
▪️ Soporte Técnico 🔧

👉 *Escribime de qué trata el servicio* que te interesa o tu idea, así te ayudamos.`;

export const serviceChosenMessage = `¡Qué buena elección! 🙌🔥

Contanos un poquito... *¿Qué es exactamente lo que tenés en mente o qué necesitás?* 🤔📝

Dejanos tu idea por acá. Un asesor humano ya recibe este mensaje y en breve se va a comunicar con vos para avanzar 🏃‍♂️💬`;

export const contactMessage = `¡Genial! Pasamos al equipo humano 👨‍💻✨

Por favor, dejanos tu consulta detallada o lo que estés buscando, y enseguida un asesor real se conecta para charlar con vos 👇💬`;
