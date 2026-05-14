export type Testimonial = {
  nome: string;
  contexto: string;
  texto: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

// Reviews públicas do Google Maps. Texto preservado literal (incluindo eventuais
// typos do autor — boa prática de citação). Atribuição clara na UI.
export const testimonials: Testimonial[] = [
  {
    nome: 'José Felix',
    contexto: 'Local Guide · há 1 ano',
    texto:
      'Vendedores super preparados, muito atenciosos, e o mais importante de tudo, honestos. Fui só fazer um orçamento, me atenderam muito bem, o vendedor foi super educado e honesto. Não fez como muitos por aí que só querem vender suas peças. Recomendo, se seu carro precisa de peças novas vai na Mundial Peças. Lá irão te atender bem, com educação e respeito e você sai com a certeza de que comprou a peça certa pro seu carro.',
    rating: 5,
  },
  {
    nome: 'Victor Henrique Dalla Corte',
    contexto: 'Local Guide · há 2 anos',
    texto:
      'Serviço fantástico, galera desenrola muito pra poder prestar um bom atendimento e fornecer produtos de qualidade',
    rating: 5,
  },
  {
    nome: 'Luiz Carlos de Lacerda',
    contexto: 'Local Guide · há 1 ano',
    texto: 'Ótimo atendimento peças orinais com ótimos preços.',
    rating: 5,
  },
];

export const googleReviewsUrl =
  'https://www.google.com/maps/place/Mundial+Pe%C3%A7as/@-25.5127052,-54.5883751,17z';
