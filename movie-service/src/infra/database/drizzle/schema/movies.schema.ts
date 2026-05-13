import { relations } from 'drizzle-orm'
import { varchar } from 'drizzle-orm/pg-core'
import { pgTable } from 'drizzle-orm/pg-core'
import { text } from 'drizzle-orm/pg-core'
import { integer } from 'drizzle-orm/pg-core'
import { timestamp } from 'drizzle-orm/pg-core'
import { uuid } from 'drizzle-orm/pg-core'

import { categories } from './categories.schema'
import { baseColumns } from './common.schema'

export const movies = pgTable('movies', {
	...baseColumns,
	title: varchar('title', { length: 255 }).notNull(),
	slug: varchar('slug', { length: 255 }).unique(),
	description: text('description').notNull(),
	poster: text('poster').notNull(),
	banner: text('banner'),
	duration: integer('duration').default(0).notNull(),
	releaseYear: integer('release_year'),
	releaseDate: timestamp('release_date'),
	ratingAge: integer('rating_age').default(0),
	country: varchar('country', { length: 255 }),
	categoryId: uuid('category_id').references(() => categories.id, {
		onDelete: 'cascade'
	})
})

export const movieRelations = relations(movies, ({ one }) => ({
	category: one(categories, {
		fields: [movies.categoryId],
		references: [categories.id]
	})
}))
