import jwt from "jsonwebtoken"

export const isAuthenticated = async (req,res,next) => {
    try {
        const token = await req.cookies.token;
        if(!token){
            return res.status(401).json({
                success : false,
                message : "Unauthorised access"
            })
        }
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        if (!decode){
            return res.status(401).json({
                success : false,
                message : "Invalid Token"
            })
        }
        req.id = decode.id
        next()
    } catch (error) {
        console.log(error)
    }
}