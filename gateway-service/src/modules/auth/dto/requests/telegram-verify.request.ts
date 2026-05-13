import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class TelegramVerifyRequest {
	@ApiProperty({
		example:
			'eyJpZCI6Njk0NzExOTc5LCJmaXJzdF9uYW1lIjoieXJhcmFtaSIsInVzZXJuYW1lIjoieXJhcmFtaWlpIiwicGhvdG9fdXJsIjoiaHR0cHM6XC9cL3QubWVcL2lcL3VzZXJwaWNcLzMyMFwveHBDd2ViNkhCU2w3YndxWE1iNjdhb3hzdTJpaWVxbDFMRjVIdDEzVWVOWS5qcGciLCJhdXRoX2RhdGUiOjE3Njc5NjA0NzksImhhc2giOiI2Y2RlYWIzN2Q4ODNjMjM5MjhlNzkwZjc3YTUzN2M3MjRhMTk3NTkyMjU2NjY4NGQzNDZjYTQ2Mjk0NTE4N2E5In0'
	})
	@IsString()
	@IsNotEmpty()
	public tgAuthResult: string
}
