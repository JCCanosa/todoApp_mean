const mongoose = require("mongoose");
require("dotenv").config();

const connect = async() => {
    try {
        const uri = process.env.MONGO_URI;

        if(!uri) {
            throw new Error("MONGO_URI no está definida en las variables de entorno");
        }

        await mongoose.connect(uri);
        console.log("Conectado corretamente!");

    } catch (error) {
        console.log(error);
        throw new Error("No se ha podido conectar a la base de datos");
    }
}

module.exports = connect