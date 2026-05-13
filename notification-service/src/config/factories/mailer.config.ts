import type { MailerOptions } from '@nestjs-modules/mailer'
import { ConfigService } from '@nestjs/config'

export function getMailerConfig(configService: ConfigService): MailerOptions {
	return {
		transport: {
			host: configService.getOrThrow<string>('smtp.host'),
			port: configService.getOrThrow<string>('smtp.port'),
			auth: {
				user: configService.getOrThrow<string>('smtp.username'),
				pass: configService.getOrThrow<string>('smtp.password')
			},
			secure: configService.getOrThrow<string>('smtp.secure')
		},
		defaults: {
			from: `TeaCinema ${configService.getOrThrow<string>('smtp.fromAddress')}`
		}
	}
}
