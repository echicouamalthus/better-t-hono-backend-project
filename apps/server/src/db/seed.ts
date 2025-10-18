import { seed } from 'drizzle-seed';
import { todo } from './schema';
import { db } from '.'; // chemin vers ton instance drizzle

const seedDb = async () => {
	await seed(db, { todo }, { count: 3 }).refine(funcs => ({
		todo: {
			columns: {
				text: funcs.valuesFromArray({
					values: [
						'Buy groceries',
						'Finish TypeScript project',
						'Read a book',
						'Call Alice',
						'Clean the house',
					],
				}),
				completed: funcs.valuesFromArray({
					values: [false, true, false, true, false],
				}),
			},
		},
	}));
};

seedDb()
	.then(() => {
		console.log('✅ Seeded database successfully');
		process.exit(0);
	})
	.catch(err => {
		console.error('❌ Error seeding database:', err);
		process.exit(1);
	});
