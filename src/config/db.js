import mongoose from "mongoose";
export async function connectDB(uri){
    try{
        await mongoose.connect(uri)
        console.log("Conectado a MOngoDB")
    }catch(err){
        console.error("Error en la conexion Mongo:",err.message)
        process.exit(1)
    }
}