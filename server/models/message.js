import { model, Schema } from 'mongoose'

//useful mongo shell query to examine messages excluding printing raw buffers
//db.messages.find({}, {"files.file": 0}).pretty()

const attachmentSchema = new Schema({
    file: { type: Buffer },
    filename: { type: String },
    contentType: { type: String },
    size: { type: Number},
})

const messageSchema = new Schema({
    timestamp: { type: Date, default: Date.now() },
    files: [attachmentSchema],
    name: { type: String },
    email: { type: String, required: true },
    text: { type: String },
})

export default model('Message', messageSchema); 