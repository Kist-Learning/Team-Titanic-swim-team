import Users from '../models/Users.js';
import bcrypt from 'bcrypt';
const login =async(input) =>{
   const user =  await Users.findOne({email:input.email});
   if (!user) {
    throw { message: "Invalid Email" };
  }
   const isPasswordMatched = await bcrypt.compare(input.password,user.password)
   if(!isPasswordMatched){
    throw{
        message:"Invalid Credentials"
    }
   }
   return {
    _id:user._id,
    name:user.name,
     email:user.email,
    address:user.address,
    phone:user.phone,
   
    role:user.role,
   };
};

const register =async(input) =>{

const hashedPassword = await bcrypt.hash(input.password, 10);
return await Users.create({
    name:input.name,
    email:input.email,
    password:hashedPassword,
    address:input.address,
    phone:input.phone,
})
};

export default {login,register}