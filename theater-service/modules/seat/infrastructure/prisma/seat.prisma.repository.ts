import { Injectable } from '@nestjs/common'
import { SeatEntity } from 'modules/seat/domain/entities/seat.entity'
import { SeatRepositoryPort } from 'modules/seat/domain/ports/seat.repository.port'
import { PrismaService } from 'src/infra/prisma/prisma.service'

@Injectable()
export class SeatPrismaRepository implements SeatRepositoryPort {
	public constructor(private readonly prismaService: PrismaService) {}

	public async findByHall(hallId: string): Promise<SeatEntity[]> {
		const items = await this.prismaService.seat.findMany({
			where: {
				hallId
			},
			orderBy: [
				{
					row: 'asc'
				},
				{
					number: 'asc'
				}
			]
		})

		return items.map(
			t =>
				new SeatEntity(
					t.id,
					t.row,
					t.number,
					t.price,
					t.type,
					t.hallId
				)
		)
	}

	public async findById(id: string): Promise<SeatEntity | null> {
		const item = await this.prismaService.seat.findUnique({
			where: { id }
		})

		if (!item) return null

		return new SeatEntity(
			item.id,
			item.row,
			item.number,
			item.price,
			item.type,
			item.hallId
		)
	}
}
