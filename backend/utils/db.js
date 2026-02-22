import mongoose from 'mongoose';
const connectdb =async ()=>{
  try {
    console.log("Connecting to database..."+process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully");
  }
  catch(error){
    console.log("Database connection failed", error);
  }  
}
export default connectdb;