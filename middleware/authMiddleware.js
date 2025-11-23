const ctrlWrapper = require('../utils/ctrlWrapper')
const jwt = require('jsonwebtoken')
const User = require('../models/user')


const authMiddleware = ctrlWrapper(async(req,res,next) => {
    const authHeader = req.headers.authorization

    if(!authHeader){
        const error = new Error('Authorization not confirm')
        error.status(401)
        return next(error)
    }

    if(authHeader.startsWith('Bearer ')){
        
        try {
            const token = authHeader.substring(7,authHeader.length)
            const payload = jwt.verify(token,process.env.SECRET_KEY)
            const user = await User.findOne({_id:payload.id})
            if(!user){
                const error = new Error('Authorization not confirm')
                error.status(401)
                return next(error)
            }

            req.user = user
            next()
        } catch (error) {
            const newError = new Error("Not authorized"); 
            newError.status = 401;
            return next(newError);
        }

    } else {
        const error = new Error('Token format is wrong')
        error.status(401)
        return next(error)
    }
})

module.exports = authMiddleware