import { Injectable } from '@nestjs/common'
import { HallEntity } from 'modules/hall/domain/entities/hall.entity'
import {
	HallRepositoryPort,
	RowLayout
} from 'modules/hall/domain/ports/hall.repository.port'
import { SeatCreateManyInput } from 'prisma/generated/models'
import { PrismaService } from 'src/infra/prisma/prisma.service'

@Injectable()
export class HallPrismaRepository implements HallRepositoryPort {
	public constructor(private readonly prismaService: PrismaService) {}

	public async listByTheater(theaterId: string): Promise<HallEntity[]> {
		const items = await this.prismaService.hall.findMany({
			where: {
				theaterId
			},
			orderBy: {
				name: 'asc'
			}
		})

		return items.map(
			t =>
				new HallEntity(
					t.id,
					t.name,
					t.theaterId,
					t.createdAt,
					t.updatedAt
				)
		)
	}

	public async findById(id: string): Promise<HallEntity | null> {
		const item = await this.prismaService.hall.findUnique({
			where: { id }
		})

		if (!item) return null

		return new HallEntity(
			item.id,
			item.name,
			item.theaterId,
			item.createdAt,
			item.updatedAt
		)
	}

	public async create(data: {
		name: string
		theaterId: string
		layout: RowLayout[]
	}): Promise<HallEntity> {
		const item = await this.prismaService.hall.create({
			data: {
				name: data.name,
				theater: {
					connect: { id: data.theaterId }
				}
			}
		})

		return new HallEntity(
			item.id,
			item.name,
			item.theaterId,
			item.createdAt,
			item.updatedAt
		)
	}

	public async createSeats(data: {
		hallId: string
		layout: RowLayout[]
	}): Promise<void> {
		const seats: SeatCreateManyInput[] = []

		for (const rowConfig of data.layout) {
			for (let num = 1; num <= rowConfig.columns; num++) {
				seats.push({
					row: rowConfig.row,
					number: num,
					hallId: data.hallId,
					type: rowConfig.type,
					price: rowConfig.price,
					x: num,
					y: rowConfig.row
				})
			}
		}

		await this.prismaService.seat.createMany({ data: seats })
	}
}
