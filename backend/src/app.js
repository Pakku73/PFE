import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { corsOptions } from './config/cors.js';
import { globalLimiter } from './middlewares/rateLimit.middleware.js';


import routes from './routes/v1/index.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

/* SECURITE */

app.use(helmet({
    contentSecurityPolicy: false, 
    crossOriginResourcePolicy: { policy: 'same-site' },
  }));

/* PARSERS*/
app.use(express.json());
/* LOGGING  */
app.use(morgan('dev'));

app.use('/api', routes);
/* RATE LIMIT */
// app.use(cors(corsOptions));

/* RATE LIMIT */
app.use(globalLimiter);

/* ROUTES */
app.use('/api', routes);

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);



export default app;