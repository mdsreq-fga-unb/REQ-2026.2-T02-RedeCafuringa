export const TERMS_VERSION = '1.0-minuta';

export interface TermsAcceptance {
  versao: string;
  aceitoEm: Date;
}

export function hasAcceptedTerms(acceptances?: TermsAcceptance[]): boolean {
  return acceptances?.some(({ versao }) => versao === TERMS_VERSION) ?? false;
}
