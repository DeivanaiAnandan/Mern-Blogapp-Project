import mongoose from 'mongoose';

export const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Mongoose connected in ${conn.connection.host}`.red.underline)
    } catch (error) {
        console.log(`Error: ${error.message}`.red)
        process.exit(1);
    }
}
