import { Module } from '@nestjs/common'
import { CreateHallUseCase } from 'modules/hall/application/commands/create-hall.usecase'
import { GetHallUseCase } from 'modules/hall/application/queries/get-hall.usecase'
import { ListHallsUseCase } from 'modules/hall/application/queries/list-halls.usecase'
import { HallRepositoryPort } from 'modules/hall/domain/ports/hall.repository.port'
import { HallGrpcController } from 'modules/hall/interfaces/grpc/hall.grpc.controller'

import { HallPrismaRepository } from './prisma/hall.prisma.repository'

@Module({
	controllers: [HallGrpcController],
	providers: [
		{
			provide: HallRepositoryPort,
			useClass: HallPrismaRepository
		},
		ListHallsUseCase,
		GetHallUseCase,
		CreateHallUseCase
	]
})
export class HallModule {}
