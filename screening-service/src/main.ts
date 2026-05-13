import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { type MicroserviceOptions, Transport } from '@nestjs/microservices'
import { PROTO_PATHS } from '@yrarami-teacinema/contracts'

import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const config = app.get(ConfigService)

  const host = config.getOrThrow<string>('GRPC_HOST')
  const port = config.getOrThrow<string>('GRPC_PORT')

  const url = `${host}:${port}`

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: ['screening.v1'],
      protoPath: [
        PROTO_PATHS.SCREENING,
      ],
      url,
      loader: {
        keepCase: false,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
      }
    }
  })
  await app.startAllMicroservices()
  await app.init()
}
bootstrap()
