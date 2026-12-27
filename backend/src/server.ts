import { app } from "./app.js";
import { environment } from "./config/env.js";
import { database } from "./config/database.js";

const server = app.listen(environment.PORT, () => {
  console.log(`MedBridge demo API listening on http://localhost:${environment.PORT}`);
});

function shutdown(signal: string): void {
  console.log(`${signal} received; closing MedBridge API.`);
  server.close(async (error) => {
    await database.end();
    if (error) {
      console.error("Failed to close API server cleanly:", error);
      process.exitCode = 1;
    }
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
