import { describe, expect, it } from 'vitest';
import { whatsappUrl, directionsUrl } from '../lib/contact';
describe('Contato da unidade de Itu', () => {
  it('direciona os interessados ao WhatsApp informado da unidade', () => {
    const url = new URL(whatsappUrl());
    expect(url.hostname).toBe('wa.me');
    expect(url.pathname).toBe('/551154110010');
    expect(url.searchParams.get('text')).toContain('Ótica Indaiá Conceito de Itu');
  });
  it('inclui a categoria escolhida na conversa', () => {
    expect(new URL(whatsappUrl('conhecer os óculos de sol')).searchParams.get('text')).toContain('conhecer os óculos de sol');
  });
  it('mostra direções para o endereço confirmado', () => {
    expect(new URL(directionsUrl).searchParams.get('query')).toBe('R. Floriano Peixoto, 934 - Centro, Itu - SP, 13300-055');
  });
});
