const validationMiddleware = (joiSchema) => {
    console.log("A. Validation middleware is checking the body.");
    return (req,res,next) => {
        const {error} = joiSchema.validate(req.body)
        if(error){
            console.log(error);
            res.status(400).json({message: error.details[0].message})
            return 
        }
        next()
}}

module.exports = validationMiddleware