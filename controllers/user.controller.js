import userServices from "../services/user.services.js";

const createUser = async(req,res)=>{
    try {
const createdUsers = await userServices.createUser(req.body);
res.json(createdUsers)

    } catch (error) {
        res.status(400).json({message:error.message})

    }
};
export default {createUser};