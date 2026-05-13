import {
	BadGatewayException,
	Body,
	Controller,
	FileTypeValidator,
	Get,
	HttpCode,
	HttpStatus,
	MaxFileSizeValidator,
	ParseFilePipe,
	Patch,
	UploadedFile,
	UseInterceptors
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import {
	ApiBearerAuth,
	ApiBody,
	ApiConsumes,
	ApiOkResponse,
	ApiOperation
} from '@nestjs/swagger'
import { randomBytes } from 'crypto'
import { CurrentUser, Protected } from 'src/shared/decorators'

import { MediaClientGrpc } from '../media/media.grpc'
import { GetMeResponse } from './dto'
import { PatchUserRequest } from './dto/requests/patch-user.request'
import { UsersClientGrpc } from './users.grpc'

@Controller('users')
export class UsersController {
	public constructor(
		private readonly users: UsersClientGrpc,
		private readonly media: MediaClientGrpc
	) {}

	@ApiOperation({
		summary: 'Get current user profile',
		description: 'Get current user profile'
	})
	@ApiBearerAuth()
	@ApiOkResponse({
		type: GetMeResponse
	})
	@Protected()
	@Get('@me')
	@HttpCode(HttpStatus.OK)
	public async getMe(@CurrentUser() userId: string) {
		const { user } = await this.users.call('getMe', { id: userId })

		return user
	}

	@ApiBearerAuth()
	@Protected()
	@Patch('@me')
	@HttpCode(HttpStatus.OK)
	public async patchUser(
		@CurrentUser() userId: string,
		@Body() dto: PatchUserRequest
	) {
		return await this.users.call('patchUser', { userId, ...dto })
	}

	@ApiOperation({
		summary: 'Change user avatar',
		description: 'Change user avatar'
	})
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				file: {
					type: 'string',
					format: 'binary'
				}
			}
		}
	})
	@ApiConsumes('multipart/form-data')
	@ApiBearerAuth()
	@UseInterceptors(FileInterceptor('file'))
	@Protected()
	@Patch('@me/avatar')
	@HttpCode(HttpStatus.OK)
	public async changeAvatar(
		@CurrentUser() userId: string,
		@UploadedFile(
			new ParseFilePipe({
				validators: [
					new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }),
					// new FileTypeValidator({
					// 	fileType: /^image\/(jpeg|png|webp|gif)$/
					// })
				],
				exceptionFactory(error) {
					console.log(error)
					if (error.includes('File is too large')) {
						throw new BadGatewayException(
							'Размер файла не должен превышать 10MB'
						)
					}
					if (error.includes('Invalid file type')) {
						throw new BadGatewayException(
							'Разрешены только изображения форматов: JPG, PNG, WEBP, GIF'
						)
					}
					throw new BadGatewayException('Некорректный файл')
				}
			})
		)
		file: Express.Multer.File
	) {
		const response = await this.media.call('upload', {
			fileName: randomBytes(16).toString('hex'),
			folder: 'users',
			contentType: file.mimetype,
			data: new Uint8Array(file.buffer),
			resizeWidth: 512,
			resizeHeight: 512
		})

		return this.users.call('patchUser', {
			userId,
			avatar: response.key
		})
	}
}
