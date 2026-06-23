import jwt from "jsonwebtoken";

export function authmiddleware(req,res,next){
    const token = req.headers.token;

    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        });
    }

    const decode=jwt.verify(token,process.env.JWT_SECRET);
    if(decode.userid){
        req.userid=decode.userid;
        next();
    }
    else{
        res.status(403).json({
            message:"token not found"
        })
    }
}
