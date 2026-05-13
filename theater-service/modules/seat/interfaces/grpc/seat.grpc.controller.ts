import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	GetSeatRequest,
	GetSeatResponse,
	ListSeatsRequest,
	ListSeatsResponse
} from '@yrarami-teacinema/contracts/gen/ts/seat'
import { GetSeatUseCase } from 'modules/seat/application/queries/get-seat.usecase'
import { ListSeatsUseCase } from 'modules/seat/application/queries/list-seats.usecase'

@Controller()
export class SeatGrpcController {
	public constructor(
		private readonly listUC: ListSeatsUseCase,
		private readonly getUC: GetSeatUseCase
	) {}

	@GrpcMethod('SeatService', 'ListSeats')
	public async list(data: ListSeatsRequest): Promise<ListSeatsResponse> {
		const seats = await this.listUC.execute(data.hallId, data.screeningId)

		return { seats }
	}

	@GrpcMethod('SeatService', 'GetSeat')
	public async getById(data: GetSeatRequest): Promise<GetSeatResponse> {
		const seat = await this.getUC.execute(data.id)

		return { seat: { ...seat, status: 'available' } }
	}
}
