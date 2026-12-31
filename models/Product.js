import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type:String,
        required:[true,"name is required"],
        minLength: 3,
    },
    brand: {type:String,},
    category: {
        type:String,
        required:[true,"category is required"],
    },
    price: {
        type:Number,
        required:[true,"Price is required"],
        min:[1,"Price Must Be Greater Than One"],
        max:1000000,
    },
    createdate:{
        type:Date,
        default: Date.now(),

    },
    stock:{
        type:Number,
        default: 1,
        min: 0,

    },
    description:String,
    imgurls:[String],
    createdBy:{
        type:mongoose.Schema.ObjectId,
        ref:"User",
        required:true
    },
    },



);
export default mongoose.model("Product", productSchema);

