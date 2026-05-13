import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { UserEntity } from './entities/user.entity'

@Injectable()
export class UsersRepository {
	public constructor(
		@InjectRepository(UserEntity)
		private readonly repository: Repository<UserEntity>
	) {}

	public findById(id: string) {
		return this.repository.findOne({
			where: { id }
		})
	}

	public create(data: Partial<UserEntity>) {
		const user = this.repository.create(data)

		return this.repository.save(user)
	}

	public async update(id: string, data: Partial<UserEntity>) {
		await this.repository.update({ id }, data)

		return this.findById(id)
	}
}
