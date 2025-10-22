// server.js
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors({ origin: 'http://127.0.0.1:5500', credentials: true }));
app.use(express.json()); // <-- necesario para req.body

// --- Rutas ---
app.use('/api', authRoutes);

// --- Conexión a MongoDB Atlas ---
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Conectado a MongoDB Atlas'))
.catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// --- Servidor ---
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
