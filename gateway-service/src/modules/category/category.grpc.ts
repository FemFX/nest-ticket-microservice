import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@yrarami-teacinema/common'
import type { CategoryServiceClient } from '@yrarami-teacinema/contracts/gen/ts/category'
import { AbstractGrpcClient } from 'src/shared/grpc'

@Injectable()
export class CategoryClientGrpc extends AbstractGrpcClient<CategoryServiceClient> {
	public constructor(
		@InjectGrpcClient('CATEGORY_PACKAGE') client: ClientGrpc
	) {
		super(client, 'CategoryService')
	}
}
