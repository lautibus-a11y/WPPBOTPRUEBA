# BroadCastweb WhatsApp Chatbot

Proyecto completo de chatbot para WhatsApp orientado a negocio, construido con:

- Node.js + TypeScript
- `whatsapp-web.js`
- SQLite
- Prisma ORM
- Arquitectura modular escalable

## Funcionalidades incluidas

- Respuesta automatica a mensajes entrantes en chats privados.
- Comandos: `hola`, `menu`, `servicios`, `info`, `contacto`.
- Tono profesional y cercano (espanol rioplatense), con emojis moderados.
- Ignora grupos y cualquier mensaje antiguo previo al arranque.
- Guarda usuarios automaticamente en SQLite.
- Panel de administracion web:
  - Ver QR para vincular WhatsApp.
  - Ver estado del bot.
  - Pausar/reanudar respuestas.
  - Gestionar blacklist (agregar/eliminar numeros).
- Delay configurable entre respuestas para reducir riesgos de bloqueo.
- Logs claros para operacion y debugging.
- Sesion persistente con `LocalAuth`.

## Estructura del proyecto

```txt
src/
  bot/
  config/
  database/
  panel/
  services/
  types/
  utils/
  whatsapp/
```

## Instalacion

1. Instalar dependencias:

```bash
npm install
```

2. Crear archivo de entorno:

```bash
cp .env.example .env
```

3. Generar cliente Prisma:

```bash
npm run prisma:generate
```

4. Ejecutar migraciones:

```bash
npm run prisma:migrate
```

5. Levantar en desarrollo:

```bash
npm run dev
```

## Uso diario

1. Abri `http://localhost:3000`.
2. Escanea el QR desde WhatsApp (Dispositivos vinculados).
3. Verifica estado `ready` en el panel.
4. El bot empieza a responder chats privados automaticamente.

## Restricciones implementadas

- No responde en grupos.
- No envia estados.
- Solo procesa chats individuales (`@c.us`).
- Ignora mensajes anteriores al momento de conexion.
- Respeta pausa manual desde el panel admin.

## Scripts utiles

- `npm run dev`: desarrollo con TypeScript.
- `npm run build`: compila a `dist/`.
- `npm start`: ejecuta version compilada.
- `npm run prisma:generate`: genera cliente Prisma.
- `npm run prisma:migrate`: crea y aplica migracion inicial.
- `npm run prisma:studio`: UI para explorar base.

## Deploy en Railway (base)

- Usar `npm run build` como build command.
- Usar `npm start` como start command.
- Persistir sesion de WhatsApp (volumen para carpeta `.wwebjs_auth` recomendado).
- Definir variables de entorno del `.env.example`.

## Nota operativa

`whatsapp-web.js` automatiza WhatsApp Web con Puppeteer. En servidores Linux puede requerir libs de Chromium adicionales segun entorno.
