import mongoose from "mongoose"

async function conectaNaDataBase() {
    try {
        await mongoose.connect(process.env.DB_CONNECTION_STRING)
        console.log("Conexão com o MongoDB realizada")
    } catch (erro) {
        console.error("Erro ao conectar no MongoDB", erro)
    }
}

export default conectaNaDataBase
