import jwt from 'jsonwebtoken';
 
const isAuthenticated=async (req, res,next)=>{

    try {
        const token=req.cookies.token;
         if (!token){
            return res.status(401).json({
                message:"User Not Authenticated",
                success:false
            })
        }
        const decode= await jwt.verify(token, process.env.SECRET_KEY)
        // //   return(
        // //     res.status(401).json({
        // //         message:"Token Invalid",
        // //         success:false
        // //     })
        //   );
          req.id=decode.userId;
          next();
    } catch (error) {
        return res.status(401).json({
            message:"Token Invalid",
            success:false
        })
        
        
    }
}

export default isAuthenticated;