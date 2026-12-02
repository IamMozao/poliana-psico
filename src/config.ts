export const site = {
  name: 'Poliana Christina',
  title: 'Psicóloga Clínica',

  crp: '',

  headline: 'Psicoterapia e avaliação comportamental com escuta atenta e base científica.',

  specialty: {
    prefix: 'Especialista em',
    name: 'Testes Comportamentais',
    description:
      'Os testes comportamentais ajudam a entender como você pensa, sente e age em diferentes situações. ' +
      'Com instrumentos validados e uma devolutiva clara, você sai com um retrato mais nítido de si ' +
      'e com caminhos concretos para o que quer desenvolver.',
    uses: [
      'Autoconhecimento',
      'Escolha e transição de carreira',
      'Processos seletivos',
      'Desenvolvimento pessoal e profissional',
    ],
  },

  highlights: [
    {
      title: 'Testes comportamentais',
      text: 'Avaliação do seu perfil com instrumentos validados e uma devolutiva explicada com calma.',
    },
    {
      title: 'Psicoterapia individual',
      text: 'Sessões para trabalhar ansiedade, relações, escolhas e o que mais for importante para você.',
    },
    {
      title: 'Relatório por escrito',
      text: 'Ao final da avaliação, você recebe um documento com os resultados e as recomendações.',
    },
    {
      title: 'Atendimento online',
      text: 'Sessões por videochamada, de onde você estiver.',
    },
    {
      title: 'Sigilo profissional',
      text: 'O que é conversado fica entre nós, como determina o Código de Ética do Psicólogo.',
    },
  ],

  steps: [
    { title: 'Primeiro contato', text: 'Mande uma mensagem pelo WhatsApp ou e-mail contando o que você procura.' },
    { title: 'Conversa inicial', text: 'Conversamos sobre a sua necessidade e definimos o melhor caminho.' },
    { title: 'Sessões ou testes', text: 'Psicoterapia ou aplicação dos testes, no seu ritmo.' },
    { title: 'Devolutiva', text: 'Você recebe os resultados explicados e os próximos passos.' },
  ],

  whatsapp: {
    number: '5511913136797',
    display: '(11) 91313-6797',
    message: 'Olá, Poliana! Vim pelo site e gostaria de agendar uma conversa.',
  },
  email: 'atendimento@poliana-psico.com',

  gallery: {
    title: 'Conheça o espaço',
    captions: { '06-certificacoes.jpg': 'Certificações' } as Record<string, string>,
  },

  location: {
    place: 'Espaço Terapêutico Casa Azul',
    street: 'R. Barão de Jaceguaí, 650, Centro',
    city: 'Suzano, SP',
    zip: '08674-080',
    lat: -23.5395807,
    lng: -46.313801,
    placeId: 'ChIJUZdH9SN7zpQRgHYMhW6_xok',
    note: '',
  },

  adminEmails: ['EMAIL_DA_POLIANA@gmail.com'],

  googlePlaceId: '',
};

export const whatsappLink = () =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;

export const emailLink = () => `mailto:${site.email}`;

export const locationLinks = () => {
  const { place, street, city, lat, lng, placeId } = site.location;
  const destination = `${place}, ${street}, ${city}`;
  return {
    embed: `https://www.google.com/maps?q=${encodeURIComponent(destination)}&ll=${lat},${lng}&z=16&output=embed`,
    directions:
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}` +
      (placeId ? `&destination_place_id=${encodeURIComponent(placeId)}` : ''),
    waze: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`,
  };
};

export const googleLinks = (placeId: string) => ({
  writeReview: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
  maps: `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(placeId)}`,
});
