import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty } from 'class-validator'

export class InitEmailChangeRequest {
	@ApiProperty({
		example: 'test@teacinema.ru'
	})
	@IsNotEmpty()
	@IsEmail()
	public email: string
}
