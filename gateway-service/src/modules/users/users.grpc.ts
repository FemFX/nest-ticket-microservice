import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@yrarami-teacinema/common'
import type { UsersServiceClient } from '@yrarami-teacinema/contracts/gen/ts/user'
import { AbstractGrpcClient } from 'src/shared/grpc'

@Injectable()
export class UsersClientGrpc extends AbstractGrpcClient<UsersServiceClient> {
	public constructor(@InjectGrpcClient('USER_PACKAGE') client: ClientGrpc) {
		super(client, 'UsersService')
	}
}
