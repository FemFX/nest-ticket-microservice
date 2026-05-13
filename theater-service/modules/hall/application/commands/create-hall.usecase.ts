import { Injectable } from '@nestjs/common'
import {
	HallRepositoryPort,
	RowLayout
} from 'modules/hall/domain/ports/hall.repository.port'
import { PrismaService } from 'src/infra/prisma/prisma.service'

@Injectable()
export class CreateHallUseCase {
	public constructor(
		private readonly repository: HallRepositoryPort,
		private readonly prismaService: PrismaService
	) {}

	public async execute(data: {
		name: string
		theaterId: string
		layout: RowLayout[]
	}) {
		return this.prismaService.$transaction(async () => {
			const hall = await this.repository.create(data)

			await this.repository.createSeats({
				hallId: hall.id,
				layout: data.layout
			})

			return hall
		})
	}
}
