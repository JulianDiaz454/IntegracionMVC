import express from 'express';
import pqrsRoutes from './routes/pqrsRoutes.js';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

// Registro de rutas del módulo PQRS
app.use('/pqrs', pqrsRoutes);

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});