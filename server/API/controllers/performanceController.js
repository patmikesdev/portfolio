import Performance from '#Performance'

export function submitMeasurement(req, res) {
    Performance.addMeasurement(req.body).then(result => res.json(result))
}

export function getAverages(req, res) {
    req.query.dev = req.query.dev === 'true' ? true : false
    req.query.split = req.query.split === 'true' ? true : false
    Performance.getAverages(req.query)
        .then(result => {
            res.json(result)
        })
}