export interface StoreConfig {
  name: string;
  tagline: string;
  category: string; // e.g., 'confectionery', 'fashion', 'cosmetics'
  whatsappNumber: string; // Formato internacional sem caracteres especiais (ex: 5511999999999)
  instagramUser: string;
  phoneFormatted: string;
  email: string;
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    cep: string;
    mapsUrl: string; // URL para redirecionamento do Google Maps
    mapsIframeUrl: string; // URL embed para o iframe do Google Maps
  };
  workingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
    imageUrl: string;
  };
  about: {
    title: string;
    story: string;
    mission: string;
    values: string[];
    ownerName: string;
    ownerRole: string;
    ownerImageUrl: string;
  };
  categories: { id: string; label: string }[];
  whatsappMessageTemplate: string; // Template de mensagem
}

export const storeConfig: StoreConfig = {
  name: 'Meiry Cakes',
  tagline: 'Bolos artesanais feitos com carinho',
  category: 'confectionery',
  whatsappNumber: '5571986636468',
  instagramUser: 'meirecakes77',
  phoneFormatted: '(71) 8663-6468',
  email: 'contato@meirycakes.com.br',
  address: {
    street: '1º Travessa 3 de Maio',
    number: '11',
    neighborhood: 'São Cristóvão',
    city: 'Salvador',
    state: 'Bahia',
    cep: '41510-520',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1%C2%BA+Travessa+3+de+Maio+11+S%C3%A3o+Crist%C3%B3v%C3%A3o+Salvador+BA+41510-520',
    mapsIframeUrl: 'https://www.google.com/maps?q=1%C2%BA+Travessa+3+de+Maio+11+S%C3%A3o+Crist%C3%B3v%C3%A3o+Salvador+BA+41510-520&output=embed'
  },
  workingHours: {
    weekdays: 'Terça a Sexta: 09h às 18h',
    saturday: 'Sábado: 09h às 17h',
    sunday: 'Domingo: 09h às 13h (Apenas retiradas)'
  },
  hero: {
    title: 'Bolos artesanais feitos com carinho',
    subtitle: 'Encomendas personalizadas para aniversários, casamentos e eventos especiais. Surpreenda seus convidados com sabores inesquecíveis.',
    ctaText: 'Ver Cardápio',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=1080' // Imagem linda de bolo de chocolate gourmet
  },
  about: {
    title: 'Nossa História',
    story: 'A Meiry Cakes nasceu de uma paixão antiga por transformar ingredientes simples em doces memórias. Fundada pela chef confeiteira Meire, começamos de forma caseira, conquistando cada cliente pelo paladar e pelo carinho colocado em cada detalhe. Hoje, somos referência em bolos artesanais e doces finos, mantendo o mesmo rigor e afeto do início. Acreditamos que um bolo não é apenas uma sobremesa, mas o centro de grandes celebrações e momentos felizes.',
    mission: 'Adoçar a vida das pessoas com bolos e doces artesanais de altíssima qualidade, produzidos de forma única, afetuosa e personalizada para cada celebração.',
    values: [
      'Ingredientes selecionados e frescos',
      'Atendimento humanizado e personalizado',
      'Amor e dedicação em cada detalhe',
      'Higiene e padrões rigorosos de produção',
      'Inovação constante em sabores e técnicas'
    ],
    ownerName: 'Meire Souza',
    ownerRole: 'Chef Confeiteira & Fundadora',
    ownerImageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600' // Foto elegante e profissional de chef confeiteira sorridente na cozinha
  },
  categories: [
    { id: 'todos', label: 'Todos os Bolos' },
    { id: 'bolos-festa', label: 'Bolos de Festa' },
    { id: 'bolos-caseiros', label: 'Bolos Caseiros' },
    { id: 'docinhos', label: 'Doces & Tortas' },
    { id: 'sazonais', label: 'Especiais de Época' }
  ],
  whatsappMessageTemplate: 'Olá Meiry Cakes! Gostaria de fazer um pedido:\n\n*Itens do Pedido:*\n{items}\n\n*Subtotal:* {subtotal}\n\n*Dados de Entrega/Retirada:*\nA combinar pelo WhatsApp.'
};
