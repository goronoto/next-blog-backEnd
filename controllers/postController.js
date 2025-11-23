const ctrlWrapper = require('../utils/ctrlWrapper')
const Post = require('../models/post')

const createPost = ctrlWrapper(async (req,res,next) => {
    const {title,content} = req.body
    const user = req.user

    const newPost = await Post.create({title:title,content:content,owner:user._id})

    res.status(201).json(newPost)
})

const getPosts = ctrlWrapper(async(req,res,next) => {
    const {page = 1,limit = 10} = req.query
    const pageNun = parseInt(page)
    const limitNum = parseInt(limit)

    if(isNaN(pageNun) || isNaN(limitNum) || pageNun <= 0 || limitNum <= 0){
        const error = new Error('Page and limit must be numbers')
        error.status = 400
        return next(error)
    }

    const skip = (pageNun - 1) * limitNum

    const allPosts = await Post.find().populate('owner','userName email').skip(skip).limit(limitNum)

    const totalPosts = await Post.countDocuments()

    const totalPages = Math.ceil(totalPosts / limitNum)

    res.status(200).json({allPosts:allPosts,totalPages:totalPages})
})

const getPostById = ctrlWrapper(async(req,res,next) => {
    const postId = req.params.id

    const onePost = await Post.findById(postId).populate('owner','userName email')

    if(!onePost){
        const error = new Error('Didnt find a post')
        error.status = 404
        return next(error)
    }

    res.status(200).json(onePost)
})

const updatePost = ctrlWrapper(async(req,res,next) => {
    const postId = req.params.id
    const userId = req.user._id
    const data = req.body

    const onePost = await Post.findById(postId)

    if(!onePost){
        const error = new Error('Didnt find a post')
        error.status = 404
        return next(error)
    }

    if(!onePost.owner.equals(userId)){
        const error = new Error('Authorization is ')
        error.status = 403
        return next(error)
    }

    const updatedPost = await Post.findByIdAndUpdate(postId,data,{new:true})

    res.status(200).json(updatedPost)
})

const deletePost = ctrlWrapper(async(req,res,next) => {
    const postId = req.params.id
    const userId = req.user._id

    const onePost = await Post.findById(postId)

    if(!onePost){
        const error = new Error('Didnt find a post')
        error.status = 404
        return next(error)
    }

    if(!onePost.owner.equals(userId)){
        const error = new Error('Authorization is ')
        error.status = 403
        return next(error)
    }

    await Post.findByIdAndDelete(postId)

    res.status(204).send()
})

module.exports = {createPost,getPosts,getPostById,updatePost,deletePost}