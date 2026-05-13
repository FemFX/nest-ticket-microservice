import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@yrarami-teacinema/common'
import type { SeatServiceClient } from '@yrarami-teacinema/contracts/gen/ts/seat'
import { AbstractGrpcClient } from 'src/shared/grpc'

@Injectable()
export class SeatClientGrpc extends AbstractGrpcClient<SeatServiceClient> {
	public constructor(@InjectGrpcClient('SEAT_PACKAGE') client: ClientGrpc) {
		super(client, 'SeatService')
	}
}
