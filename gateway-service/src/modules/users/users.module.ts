import { Module } from '@nestjs/common'
import { GrpcModule } from '@yrarami-teacinema/common'

import { MediaClientGrpc } from '../media/media.grpc'
import { UsersController } from './users.controller'
import { UsersClientGrpc } from './users.grpc'

@Module({
	imports: [GrpcModule.register(['USER_PACKAGE', 'MEDIA_PACKAGE'])],
	controllers: [UsersController],
	providers: [UsersClientGrpc, MediaClientGrpc],
	exports: [UsersClientGrpc]
})
export class UsersModule {}
