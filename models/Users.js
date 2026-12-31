import mongoose from "mongoose";
import { emailRegex } from "../constants/regex.js";
import {  ROLE_CUSTOMER, ROLE_MERCHANT,ROLE_ADMIN, ROLE_SUPERADMIN } from "../constants/roles.js";

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:2,
        maxlength: 20,
        required:[true,"Name Is required"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        maxlength:100,
        minlength:5,
        unique:[true,"Email Already"],
        lowercase:true,
          validate:{
            validator:(value)=>{
                return emailRegex.test(value);

            },
            messege:"Invalid Email Address"
        },
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minlength:6,
    },
    role:{
        type:[String],
        default:[ROLE_CUSTOMER],
        enum:[ROLE_CUSTOMER,ROLE_MERCHANT,ROLE_ADMIN,ROLE_SUPERADMIN]
    },
    phone:{
        type:String,
        required:[true,"Enter your number"],
        maxlength:15,
        minlength:6,
        unique:[true,"Phone Number already exists"],
    },
    createdat:{
        type:Date,
        default:Date.now(),
    },
    address:{
        city:{
            type:String,
            required:true
        },
        province:{
            type:String,
        },
        

    },
IsActive:{
    type:Boolean,
    default:true,
}

})

export default mongoose.model("Users", UserSchema);