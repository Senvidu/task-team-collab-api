import http from 'http';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import apiRoutes from './routes/index.js';
import { initNotifications, registerSocket } from './services/notificationService.js';

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_, res) => res.json({ ok: true, ts: new Date() }));
app.use('/api', apiRoutes);

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});
initNotifications(io);
registerSocket(io);

const PORT = process.env.PORT || 4000;

(async () => {
  await connectDB(process.env.MONGODB_URI);
  server.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
})();

//testing nodemon
