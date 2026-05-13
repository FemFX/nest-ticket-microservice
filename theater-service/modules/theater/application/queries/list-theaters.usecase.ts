import { Injectable } from '@nestjs/common'
import { TheaterRepositoryPort } from 'modules/theater/domain/ports/theater.repository.port'

@Injectable()
export class ListTheatersUseCase {
	public constructor(private readonly repository: TheaterRepositoryPort) {}

	public async execute() {
		return this.repository.findAll()
	}
}
