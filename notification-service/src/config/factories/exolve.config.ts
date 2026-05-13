import { ConfigService } from '@nestjs/config'
import { SmsOptions } from 'src/infrastructure/sms/interfaces'

export function getExolveConfig(configService: ConfigService): SmsOptions {
	return {
		apiKey: configService.get<string>('EXOLVE_API_KEY') ?? '',
		sender: configService.get<string>('EXOLEXOLVE_SENDERVE_API_KEY') ?? ''
	}
}
