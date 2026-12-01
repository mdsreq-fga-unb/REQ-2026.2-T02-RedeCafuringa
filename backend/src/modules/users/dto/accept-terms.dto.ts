import { ApiProperty } from '@nestjs/swagger';
import { Equals } from 'class-validator';
import { TERMS_VERSION } from '../domain/terms.js';

export class AcceptTermsDto {
  @ApiProperty({ enum: [TERMS_VERSION], description: 'Versão lida e aceita' })
  @Equals(TERMS_VERSION, {
    message: 'Aceite a versão vigente dos termos de uso',
  })
  versaoTermos: string;
}
