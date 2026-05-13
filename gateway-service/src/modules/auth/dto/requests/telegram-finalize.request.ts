import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class TelegramFinalizeRequest {
	@ApiProperty({
		example: '123545654232341'
	})
	@IsString()
	@IsNotEmpty()
	public sessionId: string
}
