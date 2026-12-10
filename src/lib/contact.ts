export const UNIT_PHONE = '551154110010';
export const UNIT_PHONE_LABEL = '(11) 5411-0010';
export const UNIT_ADDRESS = 'R. Floriano Peixoto, 934 - Centro, Itu - SP, 13300-055';
export const CATALOG_URL = 'https://www.oticaindaiaconceito.com.br/';
export const INSTAGRAM_URL = 'https://www.instagram.com/oticaindaiaconceito/';

export function whatsappUrl(subject?: string) {
  const message = `Olá! Vim pela página da Ótica Indaiá Conceito de Itu e gostaria de ${subject ?? 'atendimento'}.`;
  return `https://wa.me/${UNIT_PHONE}?text=${encodeURIComponent(message)}`;
}

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(UNIT_ADDRESS)}`;
