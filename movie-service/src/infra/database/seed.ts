import * as dotenv from 'dotenv'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { Pool } from 'pg'

import { categories } from './drizzle/schema/categories.schema'
import { movies } from './drizzle/schema/movies.schema'

dotenv.config()

const CATEGORIES = [
	{
		title: 'Классика',
		slug: 'classic'
	}
]

const MOVIES = [
	{
		title: '1',
		slug: '1',
		description: '1',
		poster: '/posters/1.webp',
		banner: '/banners/1.webp',
		duration: 175,
		releaseDate: null,
		releaseYear: 1972,
		ratingAge: 16,
		country: 'USA',
		category: 'classic'
	}
]

const pool = new Pool({
	host: process.env.DATABASE_HOST,
	port: Number(process.env.DATABASE_PORT),
	user: process.env.DATABASE_USERNAME,
	password: process.env.DATABASE_PASSWORD,
	database: process.env.DATABASE_NAME
})

async function main() {
	const client = await pool.connect()

	const db = drizzle(client)

	console.log('Seeding categories...')

	await db
		.insert(categories)
		.values([...CATEGORIES])
		.onConflictDoNothing()

	const dbCategories = await db.select().from(categories)

	const categoryMap = new Map(dbCategories.map(c => [c.slug, c.id]))

	console.log('Seeding movies...')

	await db
		.insert(movies)
		.values(
			MOVIES.map(movie => ({
				...movie,
				categoryId: movie.category
					? (categoryMap.get(movie.category) ?? null)
					: null
			}))
		)
		.onConflictDoNothing()

	console.log('Seeding completed')

	client.release()
	process.exit(0)
}
main()
