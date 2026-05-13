import { IsString } from 'class-validator'

export class RmqValidator {
	@IsString()
	public RMQ_URL: string
}
