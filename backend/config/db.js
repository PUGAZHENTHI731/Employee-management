import mongoose from 'mongoose';

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL); 
        console.log("Database Connected Successfully");
    }catch(err){
        console.log("Error in connecting to database", err.message );
    }
} 

export default connectDB;