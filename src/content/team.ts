export type Vendor = {
  nome: string;
  especialidade: string;
  whatsapp: string;
  mensagemPadrao: string;
  foto: string;
};

// TODO: substituir números, nomes (vendedores 4 e 5) e fotos pelos dados reais.
export const team: Vendor[] = [
  {
    nome: 'João Carlos',
    especialidade: 'Linha leve · 12 anos de casa',
    whatsapp: '5545999990001',
    mensagemPadrao: 'Olá João, vim pelo site da Mundial Peças',
    foto: '/team/joao.webp',
  },
  {
    nome: 'Ricardo Silva',
    especialidade: 'Linha pesada · diesel',
    whatsapp: '5545999990002',
    mensagemPadrao: 'Olá Ricardo, vim pelo site da Mundial Peças',
    foto: '/team/ricardo.webp',
  },
  {
    nome: 'Marcos Andrade',
    especialidade: 'Suspensão e freios',
    whatsapp: '5545999990003',
    mensagemPadrao: 'Olá Marcos, vim pelo site da Mundial Peças',
    foto: '/team/marcos.webp',
  },
  {
    nome: '(definir)',
    especialidade: '(definir)',
    whatsapp: '5545999990004',
    mensagemPadrao: 'Olá, vim pelo site da Mundial Peças',
    foto: '/team/vendor4.webp',
  },
  {
    nome: '(definir)',
    especialidade: '(definir)',
    whatsapp: '5545999990005',
    mensagemPadrao: 'Olá, vim pelo site da Mundial Peças',
    foto: '/team/vendor5.webp',
  },
];

// Vendedor exclusivo do Mercado Livre — usado apenas pelos CTAs da loja ML.
export const vendorMercadoLivre: Pick<Vendor, 'whatsapp' | 'mensagemPadrao'> = {
  whatsapp: '5545999990006',
  mensagemPadrao: 'Olá, vi a loja Mundial Peças no Mercado Livre',
};
