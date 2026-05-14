import { describe, it, expect, vi, afterEach } from 'vitest';
import { pickRandomVendor, buildWhatsappUrl, resolveRandomVendorUrl } from './whatsapp';

type SampleVendor = {
  nome: string;
  whatsapp: string;
};

const vendors: SampleVendor[] = [
  { nome: 'A', whatsapp: '5545999990001' },
  { nome: 'B', whatsapp: '5545999990002' },
  { nome: 'C', whatsapp: '5545999990003' },
];

describe('pickRandomVendor', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('retorna um elemento da lista', () => {
    const picked = pickRandomVendor(vendors);
    expect(vendors).toContain(picked);
  });

  it('lança erro se a lista estiver vazia', () => {
    expect(() => pickRandomVendor([])).toThrow();
  });

  it('usa Math.random para indexar — Math.random=0 retorna o primeiro item', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(pickRandomVendor(vendors)).toBe(vendors[0]);
  });

  it('usa Math.random para indexar — Math.random≈0.5 retorna o item do meio', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    expect(pickRandomVendor(vendors)).toBe(vendors[1]);
  });

  it('usa Math.random para indexar — Math.random≈0.99 retorna o último item', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99);
    expect(pickRandomVendor(vendors)).toBe(vendors[2]);
  });

  it('preserva o tipo do array genérico', () => {
    const picked = pickRandomVendor(vendors);
    expect(picked.nome).toBeTypeOf('string');
    expect(picked.whatsapp).toBeTypeOf('string');
  });
});

describe('buildWhatsappUrl', () => {
  it('gera URL wa.me com mensagem URL-encoded (acentos, vírgula, espaços)', () => {
    expect(
      buildWhatsappUrl({ phone: '5545999990001', message: 'Olá João, vim pelo site' })
    ).toBe('https://wa.me/5545999990001?text=Ol%C3%A1%20Jo%C3%A3o%2C%20vim%20pelo%20site');
  });

  it('omite ?text= quando message não é passado', () => {
    expect(buildWhatsappUrl({ phone: '5545999990001' })).toBe('https://wa.me/5545999990001');
  });

  it('omite ?text= quando message é string vazia', () => {
    expect(buildWhatsappUrl({ phone: '5545999990001', message: '' })).toBe(
      'https://wa.me/5545999990001'
    );
  });

  it('lança se phone contém caracteres não-numéricos', () => {
    expect(() => buildWhatsappUrl({ phone: '+55 (45) 99999-0001' })).toThrow();
  });

  it('lança se phone tem menos de 12 dígitos (DDI+DDD+número)', () => {
    expect(() => buildWhatsappUrl({ phone: '12345' })).toThrow();
  });

  it('aceita phone com exatos 12 dígitos (DDI 55 + DDD + 8 dígitos)', () => {
    expect(buildWhatsappUrl({ phone: '554599990001' })).toBe('https://wa.me/554599990001');
  });

  it('aceita phone com 13 dígitos (DDI 55 + DDD + 9 dígitos)', () => {
    expect(buildWhatsappUrl({ phone: '5545999990001' })).toBe('https://wa.me/5545999990001');
  });
});

describe('resolveRandomVendorUrl', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('retorna URL wa.me do vendor sorteado com mensagemPadrao encoded', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const list = [
      { whatsapp: '5545999990001', mensagemPadrao: 'Olá A' },
      { whatsapp: '5545999990002', mensagemPadrao: 'Olá B' },
    ];
    expect(resolveRandomVendorUrl(list)).toBe('https://wa.me/5545999990001?text=Ol%C3%A1%20A');
  });

  it('sorteia o segundo vendor quando Math.random ≈ 0.6', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.6);
    const list = [
      { whatsapp: '5545999990001', mensagemPadrao: 'A' },
      { whatsapp: '5545999990002', mensagemPadrao: 'B' },
    ];
    expect(resolveRandomVendorUrl(list)).toBe('https://wa.me/5545999990002?text=B');
  });

  it('lança se a lista de vendedores está vazia', () => {
    expect(() => resolveRandomVendorUrl([])).toThrow();
  });
});
