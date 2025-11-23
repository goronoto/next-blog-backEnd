const express = require('express')
const authMiddleware = require('../../middleware/authMiddleware')
const postController = require('../../controllers/postController')
const commentRouter = require('./commentRoutes')
const router = express.Router()

router.post('/',authMiddleware,postController.createPost)
router.get('/', authMiddleware,postController.getPosts)
router.get('/:id',authMiddleware,postController.getPostById)
router.patch('/:id',authMiddleware,postController.updatePost)
router.delete('/:id',authMiddleware,postController.deletePost)
router.use('/:postId/comments',commentRouter)

module.exports = router