import { MailerService } from '@nestjs-modules/mailer'
import { Injectable } from '@nestjs/common'

import { TemplateService } from './template.service'

@Injectable()
export class MailService {
	public constructor(
		private readonly transporter: MailerService,
		private readonly templateService: TemplateService
	) {}

	public async sendOtp(email: string, code: string) {
		const html = this.templateService.render('otp', { code })

		await this.transporter.sendMail({
			to: email,
			subject: 'Ваш код подтверждения',
			html
		})
	}

	public async sendEmailChanged(email: string, code: string) {
		const html = this.templateService.render('otp', { code })

		await this.transporter.sendMail({
			to: email,
			subject: 'Ваш код смены почты',
			html
		})
	}
}
