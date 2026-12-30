import mongoose from 'mongoose'
import dns from 'node:dns'

dns.setServers(['8.8.8.8', '8.8.4.4'])


export const connectDB = async () => {
    try {
        const dbURLI = process.env.MONGO_DB_URI.replace(
            '<db_username>', 
            process.env.MONGO_DB_USER
        )
         .replace('<db_password>', process.env.MONGO_DB_PASSWORD)
         .replace('<db_name>', process.env.MONGO_DB_NAME) 

        await mongoose.connect(dbURLI)
        console.log('Conectado a MongoDB')
    } catch (error) {
        console.log("Error al conectarce a MongoDB:", error)
    }
}

export const disconnectDB = async () => {
    try {
        await mongoose.disconnect()
        console.log('Base de datos MongoDB desconectada')
    } catch (error) {
        console.log('Error al desconectar desde MongoDB:', error)
    }
}