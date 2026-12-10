import { UNITS, unitDirectionsUrl, unitWhatsappUrl } from './units';

const ITU = UNITS.itu;
export const UNIT_PHONE = ITU.phone;
export const UNIT_PHONE_LABEL = ITU.phoneLabel;
export const UNIT_ADDRESS = ITU.address;
export const CATALOG_URL = 'https://www.oticaindaiaconceito.com.br/';
export const INSTAGRAM_URL = 'https://www.instagram.com/oticaindaiaconceito/';

export function whatsappUrl(subject?: string) {
  return unitWhatsappUrl(ITU, subject);
}

export const directionsUrl = unitDirectionsUrl(ITU);
