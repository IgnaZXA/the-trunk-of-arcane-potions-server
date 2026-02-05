const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const router = require('./routes/routes');
require('dotenv').config(); // 👈 aquí

const { MONGODB_ROUTE } = process.env;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/', router);

async function start() {
    try {
        await mongoose.connect(MONGODB_ROUTE);
        console.log('Conexión con MongoDB correcta');

        app.listen(PORT, () => {
            console.log(`API is listening on port ${PORT}`);
        });
    } catch (error) {
        console.error('Error occurred while connecting to the DB:', error.message);
        process.exit(1); // 👈 opcional pero recomendado
    }
}

start();




/*const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const router = require('./routes/routes');

process.loadEnvFile(); // TODO: Crear un .env y guardar ahí la ruta de conexión a la BD de MongoDB

console.log(process.env);
const { MONGODB_ROUTE } = process.env;
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/', router);

async function start() {
    console.log(MONGODB_ROUTE);
    try {
        await mongoose.connect(MONGODB_ROUTE);
        app.listen(PORT, () => {
            console.log(`API is listening on port ${PORT}`);
        });
        console.log('Conexión con mongoDB correcta');


    } catch (error) {
        console.error(`Error ocourred while conecting to the DB: ${error.message}`);
    }
}

start();

*/