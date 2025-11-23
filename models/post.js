const mongoose = require('mongoose')

const Schema = mongoose.Schema

const postSchema = new Schema({
    title:{
        type:String,
        required: [true,'Title is required']
    },
    content:{
        type:String,
        required: [true,'Content is required']
    },
    imageUrl:{
        type:String,
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:'User',
        required:[true,'Owner is required']
    }
})

const Post = mongoose.model('Post',postSchema)

module.exports = Post