import { applyDecorators } from "@nestjs/common"; 
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { CreateEventDto } from "../dto/create-event.dto";

export function ApiEventTag() {
  return ApiTags('events');
}

/*
  POST
*/
export function ApiCreateEvent() {
  return applyDecorators(
    ApiOperation({
      summary: 'Criar um evento para o usuário'
    }),
    ApiParam({
      name: 'userId',
      type: Number,
      description: 'ID do usuário'
    }),
    ApiBody({
      type: CreateEventDto
    }),
    ApiResponse({
      status: 201,
      description: 'Evento criado com sucesso'
    }),
    ApiResponse({
      status: 400,
      description: 'Alguma regra de negócio violada (ex: conflito de horário)'
    }),
    ApiResponse({
      status: 404,
      description: 'Usuário não encontrado'
    })
  );
}

/*
  GET
*/
export function ApiGetEventsByUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Listar eventos de um usuário'
    }),
    ApiParam({
      name: 'userId', 
      type: Number,
      description: 'ID do usuário'
    }),
    ApiResponse({
      status: 200,
      description: 'Lista de eventos retornada com sucesso'
    }),
    ApiResponse({
      status: 404,
      description: 'Usuário não encontrado'
    })
  );
}

/*
  PATCH
*/
export function ApiCancelEvent() {
  return applyDecorators(
    ApiOperation({
      summary: 'Cancelar um evento'
    }),
    ApiParam({
      name:  'id',
      type: Number,
      description: 'ID do evento'
    }),
    ApiResponse({
      status: 200,
      description: 'Evento cancelado com sucesso'
    }),
    ApiResponse({
      status: 400,
      description: 'Evento já está cancelado'
    }),
    ApiResponse({
      status: 404,
      description: 'Evento não encontrado'
    })
  );
}