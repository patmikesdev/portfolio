import { Article } from '#Article'

export function submitArticle(req, res) {
    const {permalink} = req.body
    Article.findOneAndUpdate({ permalink },
        { ...req.body },
        {
            upsert: true,
            new: true,
            lean: true,
            setDefaultsOnInsert: true
        })
    .then(article => res.json({...article}) )
}

export function getArticles(req, res) {
    // NOT FINISHED, NEED TO BEEF UP
    console.log(req.query)
    const { text, sort } = req.query
    if (text) {
        Article.find(
            { "$text": { "$search": text } }, 
            {"score" : {"$meta": "textScore"}, "analytics.records" : 0}
        )
            .sort({ "score": { "$meta": "textScore" } })
            .then(articles => {
                let list = []
                for (let article of articles) {
                    list.push({score: article.score, ...article.listEntry}) //using schema virtual prop
                    // list.push(article)
                }
                res.json({ list })
            })
    }
    else {
        res.json({msg: 'got it!'})
    }
}

export function viewArticle(req, res) {
    // less efficient approach, but allowed me to store more analytic info by IP, track unique views, ratings
        Article.aggregate([
            { $match: { permalink: req.params.permalink } },
            {
                $addFields: {
                    record: {
                        $arrayElemAt: [{
                            $filter: {
                                input: "$analytics.records",
                                as: "elem",
                                cond: { $eq: ["$$elem.ip", req.ip] } //if doesn't match, record is just not a field included in returned document
                            }
                        }, 0]
                    }
                }
            },
            {
                $addFields: {
                    //promote these to top level fields in returned doc, analytics and record {}'s  are removed in final projection
                    numViews : '$analytics.numViews',
                    numVisitors: '$analytics.numVisitors',
                    overallRating: '$analytics.overallRating',
                    hasVisited: { $ifNull: [{ $toBool: "$record._id" }, false] }, //uses record._id because $toBool operator converts objectId's, but not full objects? 
                    individualRating: { $ifNull: ["$record.rating", 0] }
                }
            },
            { $project: { bodyText: 0, analytics: 0, _id: 0, record: 0} }
        ])
        .then(articles => {
            if (!articles.length) throw new Error('404'); 
            let article = articles.pop(); 
            article.numViews++; //return updated data to client
            let update = {
                $inc : {"analytics.numViews": 1}
            }
            if (!article.hasVisited) {
                article.numVisitors++; //return updated data to client
                update['$inc']["analytics.numVisitors"] = 1
                update['$push']= {"analytics.records" : {ip: req.ip}}
            }
            Promise.all([ //wanted to send response in parallel to update, not waiting for update op to complete, 
                Article.updateOne({ permalink: article.permalink }, update),
                res.json({ ...article })
            ])
        })
            .catch(err => {
                if (err === '404' || err.message === '404') res.status(404).json({ msg: `Could not find article matching permalink: ${req.params.permalink}` })
                else res.status(500).json({ msg: `Error retrieving ${req.params.permalink}: ${err}` })
        })

}

export function rateArticle(req, res) {
    //not super efficient, brute force solution, takes three passes through records[]
    let { permalink, value } = req.params; 
    value = parseInt(value); 
    Article.aggregate([
        { $match: { permalink } },
        {
            $project: {
                ratings: {
                        $filter: {
                            input: "$analytics.records",
                            as: "elem",
                        cond: {
                            $and: [
                                "$$elem.rating", //$and evaluates a null field as false, so any record like {ip : '127.0.0.1'} w/0 a rating will be filtered out
                                {$ne : ["$$elem.ip", req.ip]}
                            ] } 
                        }
                    }
                }
        }, 
        {
            $project: {
                ratings: {
                    $map: {
                        input: "$ratings", 
                        as: "ratingDoc",
                        in : "$$ratingDoc.rating"
                    }
                }
            }
        },
        {
            $project: {
                numOtherRatings: { $size: "$ratings" },
                avgOthers: {
                    $cond: [ //have to account for possibility ratings[] is empty, avg would be null, need it to be 0
                        { $gt: [{ $size: "$ratings" }, 0] },
                        { $avg: "$ratings" },
                        0
                    ]
                }
            }
        }
    ])
    .then(metrics => {
        if (!metrics.length) throw new Error('404');
        let { numOtherRatings, avgOthers } = metrics.pop(); 
        let newOverallRating = (numOtherRatings * avgOthers + value) / (numOtherRatings + 1)
        let update = {
            $set: {
                "analytics.overallRating": newOverallRating,
                "analytics.records.$.rating" : value
            }
        }
        Article.updateOne({permalink, "analytics.records.ip" : req.ip}, update)
        .then(() => res.json({numOtherRatings, avgOthers, newOverallRating}) )
    })
    .catch(err => {
        if (err === '404') res.status(404).json({ msg: `Could not find article matching permalink: ${req.params.permalink}` })
        else res.status(500).json({ msg: `Error in trying to submit rating ${req.params.permalink}: ${err}` })
    })
}
