const multer = require("multer")


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, callback) => {
        const hasPdfExtension = file.originalname.toLowerCase().endsWith(".pdf")
        const hasPdfMimeType = !file.mimetype
            || file.mimetype === "application/pdf"
            || file.mimetype === "application/octet-stream"
        const isPdf = hasPdfExtension && hasPdfMimeType

        if (!isPdf) {
            return callback(new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname))
        }

        callback(null, true)
    }
})


module.exports = upload