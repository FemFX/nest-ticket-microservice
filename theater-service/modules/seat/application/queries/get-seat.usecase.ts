import { Injectable } from '@nestjs/common'
import { RpcException } from '@nestjs/microservices'
import { RpcStatus } from '@yrarami-teacinema/common'
import { SeatRepositoryPort } from 'modules/seat/domain/ports/seat.repository.port'

@Injectable()
export class GetSeatUseCase {
	public constructor(private readonly repository: SeatRepositoryPort) {}

	public async execute(id: string) {
		const seat = await this.repository.findById(id)

		if (!seat)
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Seat not found'
			})

		return seat
	}
}
