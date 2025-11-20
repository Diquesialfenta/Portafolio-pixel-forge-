export const WHATSAPP_NUMBER = "51914315249";
export const DEFAULT_MESSAGE = "Hola Rafael, quiero desarrollo de página web full‑stack (frontend + backend) y un dashboard/admin para gestionar mi sitio. Soy [tu nombre].";
export const WHATSAPP_LINK = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
export function getWhatsAppLink(message?: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message || DEFAULT_MESSAGE)}`;
}
