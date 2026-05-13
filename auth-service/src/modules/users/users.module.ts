import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { PROTO_PATHS } from '@yrarami-teacinema/contracts'

import type { AllConfigs } from '@/config'

import { UsersClientGrpc } from './users.grpc'

@Module({
	imports: [
		ClientsModule.registerAsync([
			{
				name: 'USERS_PACKAGE',
				useFactory: (configService: ConfigService<AllConfigs>) => ({
					transport: Transport.GRPC,
					options: {
						package: 'user.v1',
						protoPath: PROTO_PATHS.USER,
						url: configService.get('grpc.clients.users', {
							infer: true
						})
					}
				}),
				inject: [ConfigService]
			}
		])
	],
	controllers: [],
	providers: [UsersClientGrpc],
	exports: [UsersClientGrpc]
})
export class UsersModule {}
