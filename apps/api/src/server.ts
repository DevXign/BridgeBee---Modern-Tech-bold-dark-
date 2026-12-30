import { createApp } from './app';
import { connectDb } from './config/db';
import { env } from './config/env';
import { ensureUploadDir } from './services/upload';

async function bootstrap() {
  ensureUploadDir();
  await connectDb();
  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[api] BridgeBee API running on http://localhost:${env.port}`);
  });
}

void bootstrap();
