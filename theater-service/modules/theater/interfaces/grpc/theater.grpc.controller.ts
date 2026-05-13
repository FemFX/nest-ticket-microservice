import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	CreateTheaterRequest,
	CreateTheaterResponse,
	GetTheaterRequest,
	GetTheaterResponse,
	ListTheatersResponse
} from '@yrarami-teacinema/contracts/gen/ts/theater'
import { CreateTheaterUseCase } from 'modules/theater/application/commands/create-theater.usecase'
import { GetTheaterUseCase } from 'modules/theater/application/queries/get-theater.usecase'
import { ListTheatersUseCase } from 'modules/theater/application/queries/list-theaters.usecase'

@Controller()
export class TheaterGrpcController {
	public constructor(
		private readonly listUC: ListTheatersUseCase,
		private readonly getUC: GetTheaterUseCase,
		private readonly createUC: CreateTheaterUseCase
	) {}

	@GrpcMethod('TheaterService', 'ListTheaters')
	public async getAll(): Promise<ListTheatersResponse> {
		const theaters = await this.listUC.execute()

		return { theaters }
	}

	@GrpcMethod('TheaterService', 'GetTheater')
	public async getById(data: GetTheaterRequest): Promise<GetTheaterResponse> {
		const theater = await this.getUC.execute(data.id)

		return { theater }
	}

	@GrpcMethod('TheaterService', 'CreateTheater')
	public async create(
		data: CreateTheaterRequest
	): Promise<CreateTheaterResponse> {
		await this.createUC.execute(data)

		return { ok: true }
	}
}
