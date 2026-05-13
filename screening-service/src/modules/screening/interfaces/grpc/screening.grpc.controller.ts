import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	CreateScreeningRequest,
	CreateScreeningResponse,
	GetScreeningRequest,
	GetScreeningResponse,
	GetScreeningsByMovieRequest,
	GetScreeningsRequest
} from '@yrarami-teacinema/contracts/gen/ts/screenings'
import { GetScreeningUseCase } from '../../application/queries/get-screening-usecase'
import { GetScreeningsByMovieUseCase } from '../../application/queries/get-screenings-by-movie-usecase'
import { CreateScreeningUseCase } from '../../application/commands/create-screening-usecase'
import { GetScreeningsUseCase } from '../../application/queries/get-screenings.usecase'

@Controller()
export class ScreeningGrpcController {
	public constructor(
		private readonly createUC: CreateScreeningUseCase,
		private readonly getUC: GetScreeningUseCase,
		private readonly listUC: GetScreeningsUseCase,
		private readonly listByMovieUC: GetScreeningsByMovieUseCase,
	) {}

	@GrpcMethod('ScreeningService', 'CreateScreening')
	public async create(data: CreateScreeningRequest): Promise<CreateScreeningResponse> {
		 await this.createUC.execute(data)
		 return { ok: true }
 
	}

	@GrpcMethod('ScreeningService', 'GetScreening')
	public async getById(data: GetScreeningRequest) {
		const screening = await this.getUC.execute(data.id)
		return { screening }
	}
	@GrpcMethod('ScreeningService', 'GetScreenings')
	public async getScreenings(data: GetScreeningsRequest){
		return await this.listUC.execute(data)
	}

	@GrpcMethod('ScreeningService', 'GetScreeningsByMovie')
	public async getScreeningsByMovie(data: GetScreeningsByMovieRequest){
		return await this.listByMovieUC.execute(data)
	}
 
}
