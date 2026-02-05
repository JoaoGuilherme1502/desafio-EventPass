"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiEventTag = ApiEventTag;
exports.ApiCreateEvent = ApiCreateEvent;
exports.ApiGetEventsByUser = ApiGetEventsByUser;
exports.ApiCancelEvent = ApiCancelEvent;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_event_dto_1 = require("../dto/create-event.dto");
function ApiEventTag() {
    return (0, swagger_1.ApiTags)('events');
}
function ApiCreateEvent() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiOperation)({
        summary: 'Criar um evento para o usuário'
    }), (0, swagger_1.ApiParam)({
        name: 'userId',
        type: Number,
        description: 'ID do usuário'
    }), (0, swagger_1.ApiBody)({
        type: create_event_dto_1.CreateEventDto
    }), (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Evento criado com sucesso'
    }), (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Alguma regra de negócio violada (ex: conflito de horário)'
    }), (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Usuário não encontrado'
    }));
}
function ApiGetEventsByUser() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiOperation)({
        summary: 'Listar eventos de um usuário'
    }), (0, swagger_1.ApiParam)({
        name: 'userId',
        type: Number,
        description: 'ID do usuário'
    }), (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Lista de eventos retornada com sucesso'
    }), (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Usuário não encontrado'
    }));
}
function ApiCancelEvent() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiOperation)({
        summary: 'Cancelar um evento'
    }), (0, swagger_1.ApiParam)({
        name: 'id',
        type: Number,
        description: 'ID do evento'
    }), (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Evento cancelado com sucesso'
    }), (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Evento já está cancelado'
    }), (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Evento não encontrado'
    }));
}
//# sourceMappingURL=event.swagger.js.map