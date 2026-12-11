const multer = require('multer');
const path = require('path');
const fallo = require('../utils/error');
const tipos = { 'image/jpeg': '.jpg', 'image/png': '.png' };
module.exports = multer({
  storage: multer.diskStorage({
    destination: path.join(__dirname, '../../uploads'),
    filename: (req, file, cb) => cb(null, Date.now() + tipos[file.mimetype])
  }),
  limits: { fileSize: 1024 * 1024 },
  fileFilter: (req, file, cb) => tipos[file.mimetype] ? cb(null, true) : cb(fallo(400, 'Solo se permite JPG o PNG.'))
});
