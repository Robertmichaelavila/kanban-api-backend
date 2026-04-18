import express from 'express';
import cookieParser from 'cookie-parser';
import routes from './routes/routes';
import { errorMiddleware } from '@/shared/middleware/error';
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import swaggerUi from 'swagger-ui-express';
import { specs } from './swagger';
import { env } from '@/shared/config/env';

const app = express();

app.set('trust proxy', 1)
app.use(helmet())
app.use(cors({ 
  origin: env.CORS_ORIGIN,
  methods: ['GET','POST','PATCH','DELETE','OPTIONS'],
  credentials: true
}))

app.use(rateLimit({ windowMs: env.RATE_LIMIT_WINDOW_MS, max: env.RATE_LIMIT_MAX, standardHeaders: true, legacyHeaders: false }));

app.use(cookieParser());
app.use(express.json({ limit: '10kb' }));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
app.use(routes);
app.use(errorMiddleware);

export { app };