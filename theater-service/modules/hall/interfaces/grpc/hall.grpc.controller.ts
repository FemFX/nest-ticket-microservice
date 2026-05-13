import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	CreateHallRequest,
	GetHallRequest,
	ListHallsRequest,
	ListHallsResponse
} from '@yrarami-teacinema/contracts/gen/ts/hall'
import { CreateHallUseCase } from 'modules/hall/application/commands/create-hall.usecase'
import { GetHallUseCase } from 'modules/hall/application/queries/get-hall.usecase'
import { ListHallsUseCase } from 'modules/hall/application/queries/list-halls.usecase'

@Controller()
export class HallGrpcController {
	public constructor(
		private readonly listUC: ListHallsUseCase,
		private readonly getUC: GetHallUseCase,
		private readonly createUC: CreateHallUseCase
	) {}

	@GrpcMethod('HallService', 'ListHalls')
	public async list(data: ListHallsRequest): Promise<ListHallsResponse> {
		const halls = await this.listUC.execute(data.theaterId as string)

		return { halls }
	}

	@GrpcMethod('HallService', 'GetHall')
	public async getById(data: GetHallRequest) {
		const hall = await this.getUC.execute(data.id)

		return { hall }
	}

	@GrpcMethod('HallService', 'CreateHall')
	public async create(data: CreateHallRequest) {
		const hall = await this.createUC.execute(data)

		return { hall }
	}
}
