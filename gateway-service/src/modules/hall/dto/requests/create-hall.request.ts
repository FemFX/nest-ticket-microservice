import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import {
	IsArray,
	IsEnum,
	IsInt,
	IsString,
	ValidateNested
} from 'class-validator'

export enum SeatType {
	CHAIR = 'chair',
	SOFA2 = 'sofa2',
	SOFA3 = 'sofa3'
}

class RowConfig {
	@ApiProperty({
		example: 1
	})
	@IsInt()
	public row: number
	@IsInt()
	@ApiProperty({
		example: 15
	})
	public columns: number
	@ApiProperty({
		example: SeatType.CHAIR,
		enum: SeatType
	})
	@IsEnum(SeatType)
	public type: SeatType
	@IsInt()
	@ApiProperty({
		example: 150
	})
	public price: number
}

export class CreateHallRequest {
	@ApiProperty({
		example: 'example'
	})
	@IsString()
	public name: string
	@ApiProperty({
		example: 'ccMX2m_FN0Ggtp4ZdUO-m'
	})
	@IsString()
	public theaterId: string
	@ApiProperty({
		type: () => [RowConfig],
		example: [
			{
				row: 1,
				columns: 15,
				type: SeatType.CHAIR,
				price: 150
			},
			{
				row: 2,
				columns: 10,
				type: SeatType.SOFA2,
				price: 300
			}
		]
	})
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => RowConfig)
	public layout: RowConfig[]
}
