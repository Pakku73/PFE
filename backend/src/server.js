import 'dotenv/config';
import app from './app.js';
import { env } from './config/env.js';

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API running on port ${env.port}`);
});