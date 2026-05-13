import { Module } from '@nestjs/common'

import { GetSeatUseCase } from '../application/queries/get-seat.usecase'
import { ListSeatsUseCase } from '../application/queries/list-seats.usecase'
import { SeatRepositoryPort } from '../domain/ports/seat.repository.port'
import { SeatGrpcController } from '../interfaces/grpc/seat.grpc.controller'
import { SeatPrismaRepository } from './prisma/seat.prisma.repository'

@Module({
	controllers: [SeatGrpcController],
	providers: [
		{
			provide: SeatRepositoryPort,
			useClass: SeatPrismaRepository
		},
		ListSeatsUseCase,
		GetSeatUseCase
	]
})
export class SeatModule {}
