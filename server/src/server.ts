import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/users';       
import groupRoutes from './routes/groups';     

dotenv.config();

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/users', userRoutes); 
app.use('/api/groups', groupRoutes);

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001');
});