/** WhatsApp da central da Indaiá Conceito: o mesmo para todas as lojas. A mensagem já diz de qual unidade o cliente veio. */
export const CENTRAL_PHONE = '551154110010';
export const CENTRAL_PHONE_LABEL = '(11) 5411-0010';

export type Unit = {
  slug: string;
  /** Nome curto usado nos textos: "Itu", "Indaiatuba" */
  city: string;
  /** Como a loja aparece no título: "no Centro de Itu" */
  where: string;
  street: string;
  /** Endereço completo, usado no mapa */
  address: string;
  addressLines: [string, string];
  /** WhatsApp com DDI e DDD, só números. Vazio = ainda não confirmado. */
  phone: string;
  phoneLabel: string;
  photos: {
    front: { src: string; alt: string };
    inside: { src: string; srcSet?: string; width: number; height: number; alt: string };
    detail: { src: string; alt: string };
  };
};

export const UNITS = {
  itu: {
    slug: 'itu',
    city: 'Itu',
    where: 'no Centro de Itu',
    street: 'Rua Floriano Peixoto',
    address: 'R. Floriano Peixoto, 934 - Centro, Itu - SP, 13300-055',
    addressLines: ['R. Floriano Peixoto, 934', 'Centro, Itu (SP)'],
    phone: CENTRAL_PHONE,
    phoneLabel: CENTRAL_PHONE_LABEL,
    photos: {
      front: { src: '/fotos/loja-itu-fachada.webp', alt: 'Fachada amarela da Ótica Indaiá Conceito na Rua Floriano Peixoto, em Itu' },
      inside: {
        src: '/fotos/loja-itu-interior.webp',
        srcSet: '/fotos/loja-itu-interior-700.webp 700w, /fotos/loja-itu-interior.webp 1360w',
        width: 1360,
        height: 765,
        alt: 'Interior da loja de Itu, com expositores de armações e balcões de vidro',
      },
      detail: { src: '/fotos/loja-parede-armacoes-700.webp', alt: 'Armações de grau organizadas nas prateleiras' },
    },
  },
  indaiatuba: {
    slug: 'indaiatuba',
    city: 'Indaiatuba',
    where: 'no Centro de Indaiatuba',
    street: 'Rua Cerqueira César',
    address: 'Rua Cerqueira César, 915 - Centro, Indaiatuba - SP',
    addressLines: ['Rua Cerqueira César, 915', 'Centro, Indaiatuba (SP)'],
    phone: CENTRAL_PHONE,
    phoneLabel: CENTRAL_PHONE_LABEL,
    photos: {
      front: { src: '/fotos/indaiatuba-fachada.webp', alt: 'Fachada laranja da Ótica Indaiá Conceito na Rua Cerqueira César, em Indaiatuba' },
      inside: {
        src: '/fotos/indaiatuba-interior.webp',
        srcSet: '/fotos/indaiatuba-interior-700.webp 700w, /fotos/indaiatuba-interior.webp 1360w',
        width: 1360,
        height: 1020,
        alt: 'Interior da loja de Indaiatuba, com balcões de atendimento e expositores',
      },
      detail: { src: '/fotos/indaiatuba-laboratorio.webp', alt: 'Laboratório envidraçado dentro da loja de Indaiatuba' },
    },
  },
} satisfies Record<string, Unit>;

export function unitWhatsappUrl(unit: Unit, subject?: string) {
  const message = `Olá! Vim pela página da Ótica Indaiá Conceito de ${unit.city} e gostaria de ${subject ?? 'atendimento'}.`;
  const base = unit.phone ? `https://wa.me/${unit.phone}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function unitDirectionsUrl(unit: Unit) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unit.address)}`;
}
