import { Inject, Injectable } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import type { EmailChangedEvent, OtpRequestedEvent, PhoneChangedEvent } from '@yrarami-teacinema/contracts'

@Injectable()
export class MessagingService {
	public constructor(
		@Inject('NOTIFICATIONS_CLIENT') private readonly client: ClientProxy
	) {}

	public otpRequested(data: OtpRequestedEvent) {
		return this.client.emit('auth.otp.requested', data)
	}

	public phoneChanged(data: PhoneChangedEvent) {
		return this.client.emit('account.phone.changed', data)
	}

	public emailChanged(data: EmailChangedEvent) {
		return this.client.emit('account.email.changed', data)
	}
}
