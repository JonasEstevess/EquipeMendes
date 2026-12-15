// Dados da Barbearia Equipe Mendes.

export const shop = {
  name: "Barbearia Equipe Mendes",
  since: 2020,
  tagline: 'Cabeleireiro masculino e feminino',
  address: 'R. Juan Gil, 40 — Vila Maracanã, São Paulo/SP',
  cep: '05849-400',
  phone: '(11) 97266-1739',
  whatsapp: '5511972661739',
  instagram: 'equipe_mendes',
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=R.+Juan+Gil%2C+40%2C+S%C3%A3o+Paulo',
  rating: 4.8,
  reviews: 19, // avaliações no Google
  timezone: 'America/Sao_Paulo',
};

// Expediente por dia da semana (0 = domingo). Intervalos em "HH:MM".
export const openingHours = {
  0: [['08:00', '12:00']],
  1: [['08:00', '19:00']],
  2: [['08:00', '19:00']],
  3: [['08:00', '19:00']],
  4: [['08:00', '19:00']],
  5: [['08:00', '19:00']],
  6: [['08:00', '19:00']],
};

// photo: caminho em public/img (ex.: '/img/equipe/antonio.jpg'). Sem foto, mostra as iniciais.
// O dono pode trocar nomes, fotos e horários pelo painel.
export const barbers = [
  { id: 'antonio', name: 'Antônio', role: 'Dono', specialty: 'Cabeleireiro', photo: null },
  { id: 'douglas', name: 'Douglas', role: 'Barbeiro', specialty: 'Degradê e desenhos', photo: null },
  { id: 'vitor', name: 'Vitor', role: 'Barbeiro', specialty: 'Barbeiro', photo: null },
];

export const categories = [
  { id: 'cabelo', name: 'Cabelo' },
  { id: 'barba', name: 'Barba' },
  { id: 'combos', name: 'Combos' },
  { id: 'feminino', name: 'Feminino' },
  { id: 'quimica', name: 'Química' },
  { id: 'extras', name: 'Extras' },
];

// price em centavos, duration em minutos.
// Combos de R$ 49,90 e R$ 59,90 vêm das promoções do Instagram; os demais são estimativas — ajuste no painel.
export const services = [
  { id: 'corte', cat: 'cabelo', name: 'Corte masculino', desc: 'Máquina e tesoura, com acabamento na navalha.', price: 3500, duration: 30, popular: true },
  { id: 'degrade', cat: 'cabelo', name: 'Degradê', desc: 'Degradê na régua, do jeito que você pedir.', price: 4000, duration: 40, popular: true },
  { id: 'corte-infantil', cat: 'cabelo', name: 'Corte infantil', desc: 'Até 12 anos.', price: 3000, duration: 30 },
  { id: 'desenho', cat: 'cabelo', name: 'Desenho / risco', desc: 'Risco ou desenho na navalha.', price: 1000, duration: 10 },
  { id: 'pezinho', cat: 'cabelo', name: 'Pezinho', desc: 'Acabamento do contorno.', price: 1000, duration: 10 },

  { id: 'barba', cat: 'barba', name: 'Barba', desc: 'Barba alinhada na navalha, com toalha quente.', price: 3000, duration: 25 },

  { id: 'corte-sobrancelha', includes: ['corte', 'sobrancelha'], cat: 'combos', name: 'Corte + sobrancelha', desc: 'Atendimento premium: corte e sobrancelha na navalha.', price: 4990, duration: 40, popular: true },
  { id: 'corte-barba', includes: ['corte', 'barba'], cat: 'combos', name: 'Corte + barba', desc: 'Atendimento premium: corte e barba completa.', price: 5990, duration: 55, popular: true },
  { id: 'corte-barba-sobrancelha', includes: ['corte', 'barba', 'sobrancelha'], cat: 'combos', name: 'Corte + barba + sobrancelha', desc: 'O combo completo.', price: 6990, duration: 65 },

  { id: 'corte-feminino', cat: 'feminino', name: 'Corte feminino', desc: 'Corte com lavagem e finalização.', price: 5000, duration: 45 },
  { id: 'escova', cat: 'feminino', name: 'Escova', desc: 'Escova modelada.', price: 4000, duration: 40 },
  { id: 'hidratacao', cat: 'feminino', name: 'Hidratação', desc: 'Tratamento para fios macios e com brilho.', price: 5000, duration: 40 },
  { id: 'luzes', cat: 'feminino', name: 'Luzes / mechas', desc: 'Valor final depende do comprimento.', price: 15000, duration: 150 },

  { id: 'reconstrucao', cat: 'quimica', name: 'Reconstrução', desc: 'Repõe a massa dos fios danificados.', price: 8000, duration: 60 },
  { id: 'selagem', cat: 'quimica', name: 'Selagem', desc: 'Reduz volume e frizz, com brilho.', price: 8000, duration: 90 },
  { id: 'botox', cat: 'quimica', name: 'Botox capilar', desc: 'Alinha e trata os fios.', price: 8000, duration: 90 },
  { id: 'progressiva', cat: 'quimica', name: 'Progressiva', desc: 'Alisamento duradouro.', price: 12000, duration: 120 },
  { id: 'platinado', cat: 'quimica', name: 'Platinado / nevou', desc: 'Descoloração masculina.', price: 8000, duration: 90 },

  { id: 'sobrancelha', cat: 'extras', name: 'Sobrancelha', desc: 'Sobrancelha feita na navalha.', price: 1500, duration: 10 },
];

export const SLOT_STEP_MIN = 15;
export const BOOKING_WINDOW_DAYS = 30;
export const CANCEL_MIN_HOURS = 2;
export const MAX_UPCOMING_PER_CLIENT = 3; // horários futuros por cliente (evita abuso)
