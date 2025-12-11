import express from "express"
import mongoose from "mongoose"
import conectaNaDataBase from "./config/dbconnect.js"
import routes from "./routes/index.js"

await conectaNaDataBase()

mongoose.connection.on("error", erro => {
    console.error("Erro de conexão:", erro)
})

mongoose.connection.once("open", () => {
    console.log("Conexão com o Banco feita com sucesso")
})

const app = express()

routes(app)

export default app
