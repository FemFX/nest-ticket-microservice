import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportModule } from '@yrarami-teacinema/passport'

import { type AllConfigs, getPassportConfig } from '@/config'

import { TokenService } from './token.service'

@Module({
	imports: [
		PassportModule.registerAsync({
			useFactory: (configService: ConfigService<AllConfigs>) =>
				getPassportConfig(configService),
			inject: [ConfigService]
		})
	],
	providers: [TokenService],
	exports: [TokenService]
})
export class TokenModule {}
