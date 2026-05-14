export type Category = {
  nome: string;
  precoAPartirDe: string;
  imageUrl: string;
  url: string;
};

export const featuredCategories: Category[] = [
  {
    nome: 'Freios',
    precoAPartirDe: 'R$ 56',
    imageUrl: '/categorias/Freios.png',
    url: 'https://lista.mercadolivre.com.br/pagina/mundialpecasfoz/lista/acessorios-veiculos/pecas-carros-caminhonetes/freios/',
  },
  {
    nome: 'Lubrificantes e Fluidos',
    precoAPartirDe: 'R$ 27',
    imageUrl: '/categorias/Oleo.png',
    url: 'https://lista.mercadolivre.com.br/pagina/mundialpecasfoz/lista/acessorios-veiculos/lubrificantes-fluidos/',
  },
  {
    nome: 'Suspensão e Direção',
    precoAPartirDe: 'R$ 21',
    imageUrl: '/categorias/Suspensao.png',
    url: 'https://lista.mercadolivre.com.br/pagina/mundialpecasfoz/lista/acessorios-veiculos/pecas-carros-caminhonetes/suspensao-direcao/suspensao-direcao/',
  },
  {
    nome: 'Coxins de Motor',
    precoAPartirDe: 'R$ 49',
    imageUrl: '/categorias/Coxins.png',
    url: 'https://lista.mercadolivre.com.br/pagina/mundialpecasfoz/lista/acessorios-veiculos/pecas-carros-caminhonetes/motor/coxins-motor/',
  },
];

export const storeUrl: string = 'https://www.mercadolivre.com.br/pagina/mundialpecasfoz';
