import { hasAcceptedTerms, TERMS_VERSION } from './terms.js';

describe('hasAcceptedTerms', () => {
  const old = { versao: 'anterior', aceitoEm: new Date('2026-01-01') };
  const current = { versao: TERMS_VERSION, aceitoEm: new Date('2026-11-28') };

  it('exige a versão vigente e admite histórico de versões anteriores', () => {
    expect(hasAcceptedTerms()).toBe(false);
    expect(hasAcceptedTerms([])).toBe(false);
    expect(hasAcceptedTerms([old])).toBe(false);
    expect(hasAcceptedTerms([old, current])).toBe(true);
  });
});
