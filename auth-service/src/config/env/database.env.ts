import { registerAs } from '@nestjs/config'

import { validateEnv } from '@/shared/utils'

import type { DatabaseConfig } from '../interfaces'
import { DatabaseValidator } from '../validators'

export const databaseEnv = registerAs<DatabaseConfig>('database', () => {
	validateEnv(process.env, DatabaseValidator)

	return {
		user: process.env.DATABASE_USER,
		password: process.env.DATABASE_PASSWORD,
		host: process.env.DATABASE_HOST,
		name: process.env.DATABASE_NAME,
		port: parseInt(process.env.DATABASE_PORT)
	}
})
