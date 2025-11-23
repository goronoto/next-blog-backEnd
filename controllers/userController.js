const User = require("../models/user")
const bcrypt = require('bcryptjs')
const ctrlWrapper = require('../utils/ctrlWrapper')
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const fs = require('fs/promises')
const path = require('path')

const register = ctrlWrapper(async(req,res,next) => {
    console.log("1. Request received by REGISTER controller.");
    const {password,email,userName,avatarUrl} = req.body
    console.log("2. Request body:", req.body);

    const user = await User.findOne({email:email})
    if(user){
        const error = new Error('User already exist')
        error.status = 409
        return next(error)
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const userData = {
        password:hashedPassword,
        email:email,
        userName:userName || `user${new mongoose.Types.ObjectId().toString().slice(-6)}`,
        avatarUrl:avatarUrl || 'https://w7.pngwing.com/pngs/919/467/png-transparent-avatar-male-man-people-person-profile-user-mobile-basic-icon.png'
    }

    const newUser = await User.create(userData)

    const returnData = {
        email:newUser.email,
        avatarUrl:newUser.avatarUrl,
        userName:newUser.userName
    }

    res.status(201).json(returnData)
})

const login = ctrlWrapper(async(req,res,next) => {
    const {password,email} = req.body
    const user = await User.findOne({email:email})
    if(!user){
        const error = new Error('Password or email is wrong')
        error.status = 401
        return next(error)
    }

    const isPasswordTheSame = await bcrypt.compare(password,user.password)

    if(!isPasswordTheSame){
        const error = new Error('Password is not the same')
        error.status = 401
        return next(error)
    }

    const Token = jwt.sign({id:user._id},process.env.SECRET_KEY,{expiresIn:'24h'})

    const dataToReturn = {
        "token": Token,
        "user":{
            "email":user.email,
            "avatarUrl": user.avatarUrl,
            "userName": user.userName
        }
    }

    res.status(200).json(dataToReturn)
})

const getCurrentUser = ctrlWrapper(async(req,res,next) => {
    const user = req.user

    const dataToSend = {
        id:user._id,
        email:user.email,
        avatarUrl:user.avatarUrl,
        userName:user.userName
    } 

    res.status(200).json(dataToSend)
})

const logout = ctrlWrapper(async(req,res,next) => {
    res.status(204).end()
})

const updateAvatar = ctrlWrapper(async(req,res,next) => {
    const user = req.user
    const avatarsTempDir = req.file.path
    const avatarsName = req.file.filename
    const newPath = path.join(__dirname,'../','public','avatars',avatarsName)

    await fs.rename(avatarsTempDir,newPath)

    await User.findByIdAndUpdate(user._id,{avatarUrl:'/avatars/'+avatarsName})

    res.status(200).json({avatarUrl:'/avatars/'+avatarsName})
})

module.exports = {register,login,getCurrentUser,logout,updateAvatar}