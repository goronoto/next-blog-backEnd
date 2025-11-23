const joi = require('joi')

const userSchema = joi.object({
    email: joi.string().email().required('Email is required'),
    password: joi.string().min(5).required('Password is required'),
    userName: joi.string().min(2).max(30),
    avatarUrl: joi.string().uri()
})

module.exports = userSchema