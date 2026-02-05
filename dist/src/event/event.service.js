"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let EventService = class EventService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        await this.ensureUserExists(userId);
        const { startDateTime, endDateTime } = dto;
        const now = new Date();
        if (endDateTime <= startDateTime) {
            throw new common_1.BadRequestException('A data de fim deve ser maior que a data de início.');
        }
        if (startDateTime < now) {
            throw new common_1.BadRequestException('Não é permitido criar eventos no passado.');
        }
        const conflict = await this.prisma.event.findFirst({
            where: {
                userId,
                status: client_1.EventStatus.SCHEDULED,
                AND: [
                    { startDateTime: { lt: endDateTime } },
                    { endDateTime: { gt: startDateTime } },
                ],
            },
        });
        if (conflict) {
            throw new common_1.BadRequestException('Já existe um evento agendado nesse intervalo');
        }
        return this.prisma.event.create({
            data: {
                title: dto.title,
                description: dto.description,
                startDateTime,
                endDateTime,
                status: client_1.EventStatus.SCHEDULED,
                userId,
            },
        });
    }
    async findAllByUser(userId) {
        await this.ensureUserExists(userId);
        return this.prisma.event.findMany({
            where: { userId },
            orderBy: {
                startDateTime: 'asc',
            },
        });
    }
    async cancel(eventId) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException('Evento não encontrado.');
        }
        if (event.status === client_1.EventStatus.COMPLETED) {
            throw new common_1.BadRequestException('Eventos finalizados não podem ser cancelados');
        }
        if (event.status === client_1.EventStatus.CANCELED) {
            throw new common_1.BadRequestException('Evento já cancelado');
        }
        return this.prisma.event.update({
            where: { id: eventId },
            data: {
                status: client_1.EventStatus.CANCELED
            }
        });
    }
    async ensureUserExists(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId }
        });
        if (!user) {
            throw new common_1.NotFoundException('Usuário não encontrado');
        }
    }
};
exports.EventService = EventService;
exports.EventService = EventService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EventService);
//# sourceMappingURL=event.service.js.map