import { ApiProperty } from '@nestjs/swagger'
import { IsString } from 'class-validator'

export class CreateTheaterRequest {
	@ApiProperty({
		example: 'example'
	})
	@IsString()
	public name: string
	@ApiProperty({
		example: 'example'
	})
	@IsString()
	public address: string
}
