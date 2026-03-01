import { Router } from 'express'
import { submitArticle, getArticles, viewArticle, rateArticle } from '#ArticleController'

const articleRouter = Router()

articleRouter.route('/submit')
    .post(submitArticle)

articleRouter.route('/list')
    .get(getArticles)

articleRouter.route('/:permalink')
    .get(viewArticle)

articleRouter.route('/rate/:permalink/:value')
    .get(rateArticle)



export default articleRouter