import { Router } from 'express'
import { postMessage } from '#MessageController'

const messageRouter = Router()

messageRouter.route('/send')
    .post(postMessage)

export default messageRouter