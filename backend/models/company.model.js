import mongoose  from "mongoose";

const companySchema =new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    website:{
        type:String,
    },
    Location:{
        type:String,
    },
    logo:{
        type:String, // URL of the company logo
    },
    userId:{
        type : mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
},{timestamps:true});