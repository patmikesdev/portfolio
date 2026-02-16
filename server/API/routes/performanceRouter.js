import { Router } from 'express'
import { submitMeasurement, getAverages } from '#PerformanceController'

const performanceRouter = Router()

performanceRouter.route('/submit')
    .post(submitMeasurement)

performanceRouter.route('/averages')
    .get(getAverages)

export default performanceRouter