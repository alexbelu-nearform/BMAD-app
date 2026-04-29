import path from "node:path";

export interface AppConfig {
  databasePath: string;
  host: string;
  port: number;
  corsOrigin: string | string[];
}

export function getConfig(): AppConfig {
  const port = Number.parseInt(process.env.PORT ?? "3001", 10);

  return {
    databasePath: process.env.DATABASE_PATH ?? path.resolve(process.cwd(), "data", "todos.sqlite"),
    host: process.env.HOST ?? "0.0.0.0",
    port: Number.isNaN(port) ? 3001 : port,
    corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173"
  };
}
