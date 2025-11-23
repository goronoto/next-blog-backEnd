const express = require('express')
const router = express.Router()
const userController = require('../../controllers/userController')
const authMiddleware = require('../../middleware/authMiddleware')
const validationMiddleware = require('../../middleware/validateBody')
const userSchema = require('../../schema/userSchema')
const upload = require('../../middleware/upload')

console.log("--> userRouter.js file has been loaded and is being used!");


router.post('/register',validationMiddleware(userSchema),userController.register)
router.post('/login',userController.login)
router.get('/current',authMiddleware,userController.getCurrentUser)
router.post('/logout',authMiddleware,userController.logout)
router.patch('/avatars',authMiddleware,upload.single('avatar'),userController.updateAvatar)

module.exports = router