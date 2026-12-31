const logger = (req,res,next)=>{
    const httpmethod = req.method;
    const url = req.originalUrl;
const currentTime = new Date(Date.now()).toISOString();
    console.log(`${httpmethod},${currentTime},${url}`);
    

    next();
};
export default logger;