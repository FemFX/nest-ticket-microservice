import { Injectable } from '@nestjs/common'
import { ScreeningRepositoryPort } from '../../domain/ports/screening.repository.port'
import {  HallPort } from '../../domain/ports/hall.port'
import { TheaterPort } from '../../domain/ports/theater.ports'
import { MoviePort } from '../../domain/ports/movie.port'
import { SeatPort } from '../../domain/ports/seat.port' 
import { RpcStatus } from '@yrarami-teacinema/common'
import { RpcException } from '@nestjs/microservices'

@Injectable()
export class GetScreeningUseCase {
    public constructor(private readonly repository: ScreeningRepositoryPort, private readonly theaterPort: TheaterPort, private readonly hallPort: HallPort, private readonly moviePort: MoviePort, private readonly seatPort: SeatPort) { }

    public async execute(id: string) {
        const screening = await this.repository.findById(id)
        if (!screening) throw new RpcException({
            code: RpcStatus.NOT_FOUND,
            details: 'Screening not found'
        })

        const [hall,movie] = await Promise.all([this.hallPort.findById(screening.hallId),this.moviePort.findById(screening.movieId)])

        if (!hall||!movie) return null

        const [theater,seatTypes] = await Promise.all([this.theaterPort.findById(hall.theaterId),this.seatPort.listSeatTypes(screening.hallId, screening.id)])

        if (!theater) return null

        return {
            ...screening,
            hall,
            movie,
            theater,
            seatTypes,
        }
    }
}