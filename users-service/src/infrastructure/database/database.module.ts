import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { getTypeormConfig } from 'src/config'

@Module({
	imports: [
		TypeOrmModule.forRootAsync({
			useFactory: getTypeormConfig,
			inject: [ConfigService]
		})
	]
})
export class DatabaseModule {}
