import { buildApp } from "./app.js";
import { getConfig } from "./config.js";
import { TodoRepository } from "./todoRepository.js";

const config = getConfig();
const repository = new TodoRepository(config.databasePath);
await repository.init();

const app = await buildApp(repository, config.corsOrigin);

try {
  await app.listen({ host: config.host, port: config.port });
  console.log(`Todo API listening on http://${config.host}:${config.port}`);
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
