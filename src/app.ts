import express from 'express';
import 'dotenv/config';
import colors from 'colors';
import serviceRoutes from './services/service.routes';
import authRoutes from './auth/auth.routes';
import seedRoutes from './seed/seed.routes';
import appointmensRoutes from './appointments/appointment.routes';
import cors from 'cors'
import { options } from './config/cors';

const app = express();


const port = process.env.PORT || 4000;

// cors
app.use(cors(options))


// middlewares

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/services', serviceRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmensRoutes);
app.use('/seed', seedRoutes);

app.listen(port, () => {
    console.log(colors.bold.italic.cyan(`Servidor corriendo en el puerto ${port}`));
})