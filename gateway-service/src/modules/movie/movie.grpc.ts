import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@yrarami-teacinema/common'
import type { MovieServiceClient } from '@yrarami-teacinema/contracts/gen/ts/movie'
import { AbstractGrpcClient } from 'src/shared/grpc'

@Injectable()
export class MovieClientGrpc extends AbstractGrpcClient<MovieServiceClient> {
	public constructor(@InjectGrpcClient('MOVIE_PACKAGE') client: ClientGrpc) {
		super(client, 'MovieService')
	}
}
