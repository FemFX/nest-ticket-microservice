import { Module } from '@nestjs/common'
import { CreateTheaterUseCase } from 'modules/theater/application/commands/create-theater.usecase'
import { GetTheaterUseCase } from 'modules/theater/application/queries/get-theater.usecase'
import { ListTheatersUseCase } from 'modules/theater/application/queries/list-theaters.usecase'
import { TheaterRepositoryPort } from 'modules/theater/domain/ports/theater.repository.port'
import { TheaterGrpcController } from 'modules/theater/interfaces/grpc/theater.grpc.controller'

import { TheaterPrismaRepository } from './theater.prisma.repository'

@Module({
	controllers: [TheaterGrpcController],
	providers: [
		{
			provide: TheaterRepositoryPort,
			useClass: TheaterPrismaRepository
		},
		ListTheatersUseCase,
		GetTheaterUseCase,
		CreateTheaterUseCase
	]
})
export class TheaterModule {}
