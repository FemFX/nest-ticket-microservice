import {
	Body,
	Controller,
	Get,
	HttpCode,
	HttpStatus,
	Post
} from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

// import { Protected } from 'src/shared/decorators'
// import { Role } from 'src/shared/guards'

import { CreateTheaterRequest } from './dto'
import { TheaterClientGrpc } from './theater.grpc'

@Controller('theaters')
export class TheaterController {
	public constructor(private readonly theater: TheaterClientGrpc) {}

	@ApiOperation({})
	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAll() {
		const { theaters } = await this.theater.call('listTheaters', {})

		return theaters
	}

	@ApiOperation({})
	@Post()
	// @Protected(Role.ADMIN)
	@HttpCode(HttpStatus.OK)
	public async create(@Body() dto: CreateTheaterRequest) {
		return await this.theater.call('createTheater', dto)
	}
}
