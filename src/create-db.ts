import { Client } from "pg";

import "dotenv/config";
const main = async () => {
  const client = new Client({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD as string,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: "postgres",
  });

  await client.connect();
  await client.query(`CREATE DATABASE ${process.env.DB_NAME};`);
  console.log("Database created!");
  await client.end();
};

main();
