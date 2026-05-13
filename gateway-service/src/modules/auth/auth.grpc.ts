import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@yrarami-teacinema/common'
import type { AuthServiceClient } from '@yrarami-teacinema/contracts/gen/ts/auth'
import { AbstractGrpcClient } from 'src/shared/grpc'

@Injectable()
export class AuthClientGrpc extends AbstractGrpcClient<AuthServiceClient> {
	public constructor(
		@InjectGrpcClient('AUTH_PACKAGE') client: ClientGrpc
	) {
		super(client, 'AuthService')
	}
}
