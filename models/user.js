const mongoose = require('mongoose')

const Schema = mongoose.Schema

const userSchema = new Schema({
    email: {    
        type:String,
        required: [true,'Email is required'],
        unique:true
    },
    userName:{
        type:String,
        unique:true
    },
    password: {    
        type:String,
        required: [true,'Password is required'],
    },
    avatarUrl: {    
        type:String,
    },
},{timestamps:true})

const User = mongoose.model('User',userSchema)

module.exports = User