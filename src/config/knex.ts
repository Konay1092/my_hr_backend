// db.js

import dotenv from "dotenv";
import knex from "knex";

dotenv.config();
const db = knex({
	client: "mysql2",
	connection: process.env.DATABASE_URL,
	pool: { min: 2, max: 10 },
});

export default db;
