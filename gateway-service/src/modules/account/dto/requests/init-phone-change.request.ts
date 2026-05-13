import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, Matches } from 'class-validator'

export class InitPhoneChangeRequest {
	@ApiProperty({
		example: '+79261234567'
	})
	@IsNotEmpty()
	@Matches(/^\+?7?\d{10}$/)
	public phone: string
}
