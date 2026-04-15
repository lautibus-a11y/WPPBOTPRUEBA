import { env } from "../config/env.js";
export const buildWelcomeMessage = (name) => {
    const salutation = name ? `Hola ${name}!` : "Hola!";
    return `${salutation} Soy el asistente de *${env.businessName}* 👋

Te puedo ayudar con info de nuestros servicios y asesorarte rapido.

Escribi una opcion:
1) servicios
2) info
3) contacto
4) menu`;
};
export const buildMenuMessage = () => `Menu principal 📋

Comandos disponibles:
- *hola* -> bienvenida
- *servicios* -> lista completa
- *info* -> quien somos
- *contacto* -> como avanzar
- *menu* -> ver este menu`;
export const businessInfo = `En *${env.businessName}* ayudamos a emprendedores y negocios a digitalizar procesos, vender mas y automatizar tareas con soluciones tecnicas a medida 🚀`;
export const servicesMessage = `Estos son nuestros servicios:

1) *Diseno y desarrollo de paginas web*
Creamos sitios profesionales, rapidos y optimizados para mostrar tu marca y convertir visitas en clientes.

2) *Desarrollo de aplicaciones web*
Construimos plataformas web a medida con foco en escalabilidad, seguridad y buena experiencia de usuario.

3) *Desarrollo de chatbots*
Implementamos bots para WhatsApp y otros canales que atienden consultas, automatizan respuestas y mejoran la atencion.

4) *Sistemas para negocios*
Desarrollamos sistemas internos para ventas, stock, turnos, gestion y procesos administrativos.

5) *Automatizacion con IA*
Integramos inteligencia artificial para optimizar tareas repetitivas, clasificar datos y acelerar decisiones.

6) *Soporte tecnico a computadoras*
Brindamos mantenimiento, diagnostico y solucion de problemas en equipos de trabajo.

7) *Soluciones especificas a medida*
Analizamos tu caso puntual y desarrollamos una solucion personalizada para tu operacion.`;
export const contactMessage = `Perfecto, si queres avanzar contanos:
- Cual es tu necesidad principal
- Si ya tenes web/sistema actual
- Presupuesto estimado

Con eso te proponemos la mejor solucion 👍`;
