import "reflect-metadata";
import "dotenv/config";
import { createApp } from "./app";
import { AppDataSource } from "./config/data-source";
import { env } from "./config/env";

async function main(): Promise<void> {
  await AppDataSource.initialize();

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`API v2 (TypeORM + PostgreSQL) http://localhost:${env.port}`);
  });
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
