import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

import { CategoryClientGrpc } from './category.grpc'

@Controller('categories')
export class CategoryController {
	public constructor(private readonly category: CategoryClientGrpc) {}

	@ApiOperation({})
	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAll() {
		const { categories } = await this.category.call('getAllCategories', {})

		return categories
	}
}
