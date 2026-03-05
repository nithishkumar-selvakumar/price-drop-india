import { bootstrap } from "./bootstrtap";

bootstrap().catch((err) => {
  console.error("Fatal startup error", err);
  process.exit(1); // exit with failure code
});
