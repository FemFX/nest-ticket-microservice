import { ApiPropertyOptional } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import {
	IsBoolean,
	IsInt,
	IsOptional,
	IsString,
	Max,
	Min
} from 'class-validator'

export class GetMoviesRequest {
	@ApiPropertyOptional({
		example: 'classic'
	})
	@IsString()
	@IsOptional()
	@Transform(({ value }) => value.toString().trim())
	public category: string

	@ApiPropertyOptional({
		example: true
	})
	@IsOptional()
	@IsBoolean()
	@Transform(({ value }) => (value === 'true' ? true : false))
	public random: boolean

	@ApiPropertyOptional({
		example: 10
	})
	@IsInt()
	@Min(1)
	@Max(100)
	@Transform(({ value }) => (value !== undefined ? Number(value) : undefined))
	public limit: number
}
