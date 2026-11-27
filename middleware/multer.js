const multer =  require ('multer')

const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
       cb(null, 'uploads/')
    },

    filename:(req,file,cb)=>{
        const date = Date.now()
        const randomNumber = Math.floor(Math.random() * 1E8)
            const ext = file.originalname.split('.').pop()
            const fileName =` IMG_${date}_${randomNumber}.${ext}`

            cb(null,fileName)
    }
})

const fileFliter =( req, file,cb)=>{
    if(file.mimeType.startWith('image/')) {
        cb(null,true)
    }else{
        cb(new Error('Only Images and Videos are allowed'))
    }
}

const limits = {
    fileSize: 1024 * 1024 * 10
}
const uploads = multer({
    storage,
    fileFliter,
    limits
})

module.exports = uploads