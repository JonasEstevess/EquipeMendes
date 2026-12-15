// Dados da barbearia usados no front (contatos e links).
// Para revender para outra barbearia, troque aqui e em server/catalog.js
// (o README tem a lista completa do que mudar).
export const BRAND = {
  name: "Barbearia Equipe Mendes",
  shortName: "Equipe Mendes",
  whatsapp: '5511972661739', // DDI + DDD + número, só dígitos
  phone: '(11) 97266-1739',
  instagram: 'equipe_mendes',
  address: 'R. Juan Gil, 40, São Paulo',
};

// Rota no Google Maps até a barbearia.
export const directionsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.address)}`;
