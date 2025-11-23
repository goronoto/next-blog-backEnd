const express = require('express')
const authMiddleware = require('../../middleware/authMiddleware')
const router = express.Router({mergeParams:true})
const commentController = require('../../controllers/commentController')

router.post('/',authMiddleware,commentController.createComment)
router.get('/',authMiddleware,commentController.getAllCommentsForPost)
router.patch('/:commentId',authMiddleware,commentController.updateComment)
router.delete('/:commentId',authMiddleware,commentController.deleteComment)

module.exports = router