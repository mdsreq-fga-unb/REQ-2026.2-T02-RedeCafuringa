import { SetMetadata } from '@nestjs/common';

export const ALLOW_WITHOUT_TERMS = 'allowWithoutTerms';
export const AllowWithoutTerms = () => SetMetadata(ALLOW_WITHOUT_TERMS, true);
