import { Injectable } from '@nestjs/common'
import type {
	EmailChangedEvent,
	OtpRequestedEvent,
	PhoneChangedEvent
} from '@yrarami-teacinema/contracts'
import { MailService } from 'src/infrastructure/mail/mail.service'
import { SmsService } from 'src/infrastructure/sms/sms.service'

@Injectable()
export class NotificationsService {
	public constructor(
		private readonly mailService: MailService,
		private readonly smsService: SmsService
	) {}

	public async sendOtp(data: OtpRequestedEvent) {
		const { identifier, code, type } = data

		console.log(`OTP event received: `, data)

		if (type === 'email') await this.mailService.sendOtp(identifier, code)
		else await this.smsService.sendOtp(identifier, code)
	}

	public async sendPhoneChanged(data: PhoneChangedEvent) {
		const { code, phone } = data

		console.log(`Phone changed event received: `, data)

		await this.smsService.sendPhoneChanged(phone, code)
	}

	public async sendEmailChanged(data: EmailChangedEvent) {
		const { code, email } = data

		console.log(`Email changed event received: `, data)

		await this.mailService.sendEmailChanged(email, code)
	}
}
