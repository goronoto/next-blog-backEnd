const multer = require('multer')
const path = require('path')


const tempDir = path.join(__dirname,'../','tmp')

const storage = multer.diskStorage({
    destination: tempDir,
    filename:(req,file,cb) => {
        const fileName = Date.now() + '_' + file.originalname
        cb(null,fileName)
    }
})

const upload = multer({storage:storage})

module.exports = upload