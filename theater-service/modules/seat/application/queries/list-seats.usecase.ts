import { Injectable } from '@nestjs/common'
import { SeatRepositoryPort } from 'modules/seat/domain/ports/seat.repository.port'

@Injectable()
export class ListSeatsUseCase {
	public constructor(private readonly repository: SeatRepositoryPort) {}

	public async execute(hallId: string, screeningId: string) {
		const seats = await this.repository.findByHall(hallId)

		return seats.map(seat => ({
			...seat,
			status: 'available'
		}))
	}
}
