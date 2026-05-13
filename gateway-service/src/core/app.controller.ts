import { Controller, Get } from '@nestjs/common'
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger'

import { AppService } from './app.service'
import { HealthResponse } from './dto'

@Controller()
export class AppController {
	public constructor(private readonly appService: AppService) {}

	@ApiOperation({
		summary: 'Welcome endpoint',
		description: 'Returns a welcome message'
	})
	@Get()
	public getHello(): { message: string } {
		return this.appService.getHello()
	}

	@ApiOperation({
		summary: 'Health check endpoint',
		description: 'Returns the health of the application'
	})
	@ApiOkResponse({ type: HealthResponse })
	@Get('health')
	public healthCheck(): { status: string; timestamp: string } {
		return this.appService.healthCheck()
	}
}
