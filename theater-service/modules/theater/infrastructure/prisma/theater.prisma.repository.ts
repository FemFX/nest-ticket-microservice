import { Injectable } from '@nestjs/common'
import { TheaterEntity } from 'modules/theater/domain/entities/theater.entity'
import { TheaterRepositoryPort } from 'modules/theater/domain/ports/theater.repository.port'
import { PrismaService } from 'src/infra/prisma/prisma.service'

@Injectable()
export class TheaterPrismaRepository implements TheaterRepositoryPort {
	public constructor(private readonly prismaService: PrismaService) {}

	public async findAll(): Promise<TheaterEntity[]> {
		const items = await this.prismaService.theater.findMany({
			orderBy: {
				name: 'asc'
			}
		})

		return items.map(
			t =>
				new TheaterEntity(
					t.id,
					t.name,
					t.address,
					t.createdAt,
					t.updatedAt
				)
		)
	}

	public async findById(id: string): Promise<TheaterEntity | null> {
		const item = await this.prismaService.theater.findUnique({
			where: { id }
		})

		if (!item) return null

		return new TheaterEntity(
			item.id,
			item.name,
			item.address,
			item.createdAt,
			item.updatedAt
		)
	}

	public async create(data: {
		name: string
		address: string
	}): Promise<TheaterEntity> {
		const item = await this.prismaService.theater.create({ data })

		return new TheaterEntity(
			item.id,
			item.name,
			item.address,
			item.createdAt,
			item.updatedAt
		)
	}
}
