import {
	Body,
	Controller,
	Get,
	HttpCode,
	HttpStatus,
	Param
} from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

// import { Protected } from 'src/shared/decorators'
// import { Role } from 'src/shared/guards'

import { SeatClientGrpc } from './seat.grpc'

@Controller('seats')
export class SeatController {
	public constructor(private readonly seat: SeatClientGrpc) {}

	// @ApiOperation({})
	// @Get()
	// @HttpCode(HttpStatus.OK)
	// public async getAll(@Query('theaterId') theaterId: string) {
	// 	const { halls } = await this.seat.call('listHalls', { theaterId })

	// 	return halls
	// }

	@ApiOperation({})
	@Get(':hall_id/:screening_id')
	@HttpCode(HttpStatus.OK)
	public async listSeatsByHall(
		@Param('hall_id') hall_id: string,
		@Param('screening_id') screening_id: string
	) {
		const { seats } = await this.seat.call('listSeats', {
			hallId: hall_id,
			screeningId: screening_id
		})

		return seats
	}
}
