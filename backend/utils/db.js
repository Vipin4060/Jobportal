import mongoose from "mongoose";
const connectDB= async ()=>{
    console.log("URI:", process.env.MONGO_URI);
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB connected succesfully');
        
    }
    catch (error){
        console.log(error);
        

    }
}
export default connectDB;
