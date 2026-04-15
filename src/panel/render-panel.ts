import { readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Blacklist } from "@prisma/client";

export const PANEL_BUILD_ID = "panel-green-file-v3";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const PANEL_TEMPLATE_PATH = join(__dirname, "ui", "panel.template.html");

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const getPanelTemplateMeta = (): { path: string; exists: boolean; mtimeMs: number | null } => {
  try {
    const stat = statSync(PANEL_TEMPLATE_PATH);
    return { path: PANEL_TEMPLATE_PATH, exists: true, mtimeMs: stat.mtimeMs };
  } catch {
    return { path: PANEL_TEMPLATE_PATH, exists: false, mtimeMs: null };
  }
};

const buildBlacklistMarkup = (entries: Blacklist[]): string => {
  if (!entries.length) {
    return '<li class="empty">Sin numeros bloqueados</li>';
  }
  return entries
    .map(
      (item) => `
          <li class="blacklist-item">
            <div>
              <code>${escapeHtml(item.waId)}</code>
              <span>${item.reason ? `- ${escapeHtml(item.reason)}` : "- Sin motivo"}</span>
            </div>
            <form method="post" action="/blacklist/remove">
              <input type="hidden" name="waId" value="${escapeHtml(item.waId)}" />
              <button class="btn danger" type="submit">Eliminar</button>
            </form>
          </li>
        `,
    )
    .join("");
};

type RenderPanelInput = {
  status: string;
  paused: boolean;
  qrDataUrl: string | null;
  blacklist: Blacklist[];
};

export const renderAdminPanelHtml = (input: RenderPanelInput): string => {
  const statusClass =
    input.status === "ready" ? "ok" : input.status === "disconnected" ? "bad" : "warn";
  const pausedStr = input.paused ? "Pausadas" : "Activas";
  const botToggleLabel = input.paused ? "Reanudar bot" : "Pausar bot";

  const qrSection = input.qrDataUrl
    ? `<div class="qr-box"><p class="meta">Escanealo desde WhatsApp &gt; Dispositivos vinculados</p><img src="${input.qrDataUrl}" alt="QR" width="280" /></div>`
    : '<div class="qr-box"><p class="meta">No hay QR activo en este momento (si ya esta conectado, es normal).</p></div>';

  let template = readFileSync(PANEL_TEMPLATE_PATH, "utf-8");

  template = template
    .replaceAll("{{PANEL_BUILD_ID}}", PANEL_BUILD_ID)
    .replaceAll("{{STATUS_CLASS}}", statusClass)
    .replaceAll("{{STATUS}}", escapeHtml(input.status))
    .replaceAll("{{PAUSED_STR}}", pausedStr)
    .replaceAll("{{BOT_TOGGLE_LABEL}}", botToggleLabel)
    .replaceAll("{{QR_SECTION}}", qrSection)
    .replaceAll("{{BLACKLIST_HTML}}", buildBlacklistMarkup(input.blacklist));

  return template;
};
