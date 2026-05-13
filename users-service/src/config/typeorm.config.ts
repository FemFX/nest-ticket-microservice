import { ConfigService } from '@nestjs/config'
import { TypeOrmModuleOptions } from '@nestjs/typeorm'
import { UserEntity } from 'src/modules/users/entities/user.entity'

export const getTypeormConfig = (
	configService: ConfigService
): TypeOrmModuleOptions => {
	return {
		type: 'postgres',
		host: configService.getOrThrow<string>('DATABASE_HOST'),
		username: configService.getOrThrow<string>('DATABASE_USERNAME'),
		password: configService.getOrThrow<string>('DATABASE_PASSWORD'),
		port: configService.getOrThrow<number>('DATABASE_PORT'),
		database: configService.getOrThrow<string>('DATABASE_NAME'),
		entities: [UserEntity],
		synchronize:
			configService.getOrThrow<string>('DATABASE_SYNC') === 'true',
		logging: configService.getOrThrow<string>('DATABASE_LOGGING') === 'true'
	}
}
