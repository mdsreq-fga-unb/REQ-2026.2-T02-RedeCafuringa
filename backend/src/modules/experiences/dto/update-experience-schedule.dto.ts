import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsDefined,
  IsInt,
  Matches,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { CLOCK_PATTERN } from '../domain/schedule.js';

const CLOCK_MESSAGE = 'Informe o horário no formato HH:MM, de 00:00 a 23:59';

export class ExperienceScheduleDto {
  @ApiProperty({
    type: [Number],
    example: [1, 2],
    description: 'Dias de funcionamento: 0 (domingo) a 6 (sábado)',
  })
  @IsArray({ message: 'Informe os dias de funcionamento' })
  @ArrayMinSize(1, { message: 'Informe ao menos um dia de funcionamento' })
  @ArrayMaxSize(7, { message: 'Informe no máximo sete dias de funcionamento' })
  @IsInt({ each: true, message: 'Os dias devem ser números de 0 a 6' })
  @Min(0, { each: true, message: 'Os dias devem ser números de 0 a 6' })
  @Max(6, { each: true, message: 'Os dias devem ser números de 0 a 6' })
  dias: number[];

  @ApiProperty({
    example: '08:00',
    description: 'Início do atendimento (HH:MM)',
  })
  @Matches(CLOCK_PATTERN, { message: CLOCK_MESSAGE })
  inicio: string;

  @ApiProperty({ example: '12:00', description: 'Fim do atendimento (HH:MM)' })
  @Matches(CLOCK_PATTERN, { message: CLOCK_MESSAGE })
  fim: string;
}

export class UpdateExperienceScheduleDto {
  @ApiProperty({ type: ExperienceScheduleDto })
  @IsDefined({ message: 'Informe os dias e o período de atendimento' })
  @ValidateNested()
  @Type(() => ExperienceScheduleDto)
  agenda: ExperienceScheduleDto;
}
