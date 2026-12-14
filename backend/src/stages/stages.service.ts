
import {
    Injectable,
    NotFoundException,
    BadRequestException
} from '@nestjs/common'

import { PrismaService } from '../prisma/prisma.service'
import { CreateStageDto } from './dto/create-stage.dto'
import { UpdateStageDto } from './dto/update-stage.dto'

@Injectable()
export class StagesService {
    constructor(private prisma: PrismaService) { }

    findAll() {
        return this.prisma.stage.findMany({
            orderBy: { id: 'asc' }
        })
    }

    async findOne(id: number) {
        const stage = await this.prisma.stage.findUnique({
            where: { id }
        })

        if (!stage) {
            throw new NotFoundException('Stage introuvable')
        }

        return stage
    }

    findByVille(ville: string) {
        return this.prisma.stage.findMany({
            where: { ville }
        })
    }

    create(data: CreateStageDto) {
        return this.prisma.stage.create({
            data
        })
    }

    async update(id: number, data: UpdateStageDto) {
        if (Object.keys(data).length === 0) {
            throw new BadRequestException(
                'Aucune donnée à modifier'
            )
        }

        await this.findOne(id)

        return this.prisma.stage.update({
            where: { id },
            data
        })
    }

    async remove(id: number) {
        await this.findOne(id)

        return this.prisma.stage.delete({
            where: { id }
        })
    }
}
