import { ApiProperty } from '@nestjs/swagger'

export class HealthResponse {
	@ApiProperty({
		example: 'ok'
	})
	public status: string
	@ApiProperty({
		example: '2025-12-30T10:00:00.00Z'
	})
	public timestamp: string
}
