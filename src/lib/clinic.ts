// Single source for the clinic's contact details and service list.
export const CLINIC = {
  name: "Victor Bispo",
  role: "Enfermeiro Podiatra",
  whatsappNumber: "5541998147095",
  whatsappUrl: "https://wa.me/5541998147095",
  phoneDisplay: "(41) 99814-7095",
  phoneHref: "tel:+5541998147095",
  instagramHandle: "@victorbispoenf",
  instagramUrl: "https://www.instagram.com/victorbispoenf",
  addressLine1: "R. Padre Anchieta, 1256 - Mercês",
  addressLine2: "Curitiba - PR, 80430-061",
  hours: "Segunda a Domingo, das 09h00 às 18h00",
} as const;

const MAPS_QUERY = encodeURIComponent(
  "R. Padre Anchieta, 1256 - Mercês, Curitiba - PR, 80430-061",
);
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;

export const SERVICES = [
  {
    id: "unha-encravada",
    name: "Unha encravada (onicocriptose)",
    title: "Unha encravada (onicocriptose) e alívio imediato",
    description: "Tratamento cuidadoso da unha encravada para aliviar a dor e o desconforto.",
  },
  {
    id: "micoses",
    name: "Tratamento de micoses e fungos",
    title: "Tratamento de micoses e fungos",
    description: "Cuidado das unhas e da pele afetadas por fungos, com orientação para o dia a dia.",
  },
  {
    id: "calosidades",
    name: "Remoção de calosidades e fissuras",
    title: "Remoção de calosidades e fissuras",
    description: "Remoção de calos e tratamento de rachaduras para pés mais confortáveis.",
  },
  {
    id: "pe-diabetico",
    name: "Pé diabético",
    title: "Pé diabético (cuidado preventivo e especializado)",
    description: "Acompanhamento preventivo e atenção especializada para quem convive com diabetes.",
  },
  {
    id: "podologia-clinica",
    name: "Podologia clínica e profilaxia",
    title: "Podologia clínica e profilaxia",
    description: "Limpeza, corte técnico das unhas e cuidados de rotina para manter os pés saudáveis.",
  },
  {
    id: "avaliacao",
    name: "Avaliação e acompanhamento personalizado",
    title: "Avaliação e acompanhamento personalizado",
    description: "Avaliação completa dos pés e um plano de cuidado feito para você.",
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];
