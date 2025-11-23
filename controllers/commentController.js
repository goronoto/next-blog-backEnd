const ctrlWrapper = require("../utils/ctrlWrapper");
const Comment = require('../models/comment')

const createComment = ctrlWrapper(async(req,res,next) => {
    const postId = req.params.postId
    const userId = req.user._id
    const text = req.body.text

    const newComment = await Comment.create({text:text,owner:userId,post:postId})

    res.status(201).json(newComment)
})

const getAllCommentsForPost = ctrlWrapper(async(req,res,next) => {
    const postId = req.params.postId

    const AllComments = await Comment.find({post:postId}).populate('owner','userName email')

    res.status(200).json(AllComments)
})

const updateComment = ctrlWrapper(async(req,res,next) => {
    const commentId = req.params.commentId
    const userId = req.user._id
    const newContent = req.body

    const oneComment = await Comment.findById(commentId) 

    if(!oneComment){
        const error = new Error('Didnt update the comment')
        error.status(404)
        return next(error)
    }

    if(!oneComment.owner.equals(userId)){
        const error = new Error('Authorization error')
        error.status(403)
        return next(error)
    }

    const updatedComment = await Comment.findByIdAndUpdate(commentId,newContent,{new:true})

    res.status(200).json(updatedComment)
})


const deleteComment = ctrlWrapper(async(req,res,next) => {
    const commentId = req.params.commentId
    const userId = req.user._id

    const oneComment = await Comment.findById(commentId) 

    if(!oneComment){
        const error = new Error('Didnt delete the comment')
        error.status(404)
        return next(error)
    }

    if(!oneComment.owner.equals(userId)){
        const error = new Error('Authorization error')
        error.status(403)
        return next(error)
    }

    await Comment.findByIdAndDelete(commentId)

    res.status(204).send()
})

module.exports = {createComment,getAllCommentsForPost,updateComment,deleteComment}