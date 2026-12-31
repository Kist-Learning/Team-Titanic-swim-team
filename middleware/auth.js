import jwt from '../utils/jwt.js'
const auth = (req,res,next)=>{

    const cookie = req.headers.cookie
    const token = cookie?.split("=")[1];
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
    try {
        const data = jwt.verifyToken(token);
        req.user = data;
        console.log(data)
        next();
    } catch (error) {
        console.log(error)
        res.status(401).json({message:"Invalid Token"});
    }


    
};
export default auth;