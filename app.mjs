import express from 'express';
import {connectDB} from './src/config/dbConfig.mjs'
import superHeroRoutes from './src/routes/superHeroRoutes.mjs';

const app = express();
const PORT = process.env.PORT || 3000;

//middleware para parsear JSON
app.use(express.json());

//conexion a MongoDB
connectDB();

//Configuracion de rutas
app.use('/upi',superHeroRoutes);

//Manejo de arrores para rutas no encontradas
app.use((req,res)=>{
    res.status(404).send({mensaje: 'Ruta no encontrada'});
});

//Iniciar el servidor
app.listen(PORT,() => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});