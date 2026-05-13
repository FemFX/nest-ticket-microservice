import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@yrarami-teacinema/common'
import type { MediaServiceClient } from '@yrarami-teacinema/contracts/gen/ts/media'
import { AbstractGrpcClient } from 'src/shared/grpc'

@Injectable()
export class MediaClientGrpc extends AbstractGrpcClient<MediaServiceClient> {
	public constructor(@InjectGrpcClient('MEDIA_PACKAGE') client: ClientGrpc) {
		super(client, 'MediaService')
	}
}
