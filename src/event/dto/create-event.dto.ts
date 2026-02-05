import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEventDto {
    @ApiProperty({
        example: 'Reunião de planejamento',
        description: 'Título do evento'
    })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({
        example: 'Discussão sobre a entrega do projeto',
        required: false
    })
    @IsString()
    description?: string;

    @ApiProperty({
        example: '2026-02-10T14:00:00.000Z',
        description: 'Data e hora de início do evento (ISO 8601)'
    })
    @Type(() => Date)
    @IsDate()
    startDateTime: Date;

    @ApiProperty({
        example: '2026-02-10T15:30:00.000Z',
        description: 'Data e hora de fim do evento (ISO 8601)'
    })
    @Type(() => Date)
    @IsDate()
    endDateTime: Date;
}

