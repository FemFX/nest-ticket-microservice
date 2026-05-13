import { ApiProperty } from '@nestjs/swagger'

export class GetMeResponse {
	@ApiProperty({
		example: '1q2314325fdgdfas'
	})
	public id: string

	@ApiProperty({
		example: 'User'
	})
	public name: string

	@ApiProperty({
		example: 'user@mail.ru'
	})
	public email: string

	@ApiProperty({
		example: '+799999999'
	})
	public phone: string

	@ApiProperty({
		example: 'https://cdn.teacinema.ru/users/1q2314325fdgdfas'
	})
	public avatar: string
}
