import { DataSource } from "typeorm";
import { Todo } from "../entities/todo.entity";
import { env } from "./env";

const common = {
  type: "postgres" as const,
  entities: [Todo],
  synchronize: env.typeOrmSync,
  logging: false,
};

export const AppDataSource = new DataSource(
  env.databaseUrl
    ? {
        ...common,
        url: env.databaseUrl,
        ssl: env.pgSsl ? { rejectUnauthorized: false } : false,
      }
    : {
        ...common,
        host: env.pgHost,
        port: env.pgPort,
        username: env.pgUser,
        password: env.pgPassword,
        database: env.pgDatabase,
        ssl: env.pgSsl ? { rejectUnauthorized: false } : false,
      },
);
