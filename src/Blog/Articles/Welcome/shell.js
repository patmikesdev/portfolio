db.articles.aggregate([
    { $match: { permalink: 'welcome' } },
    {
        $addFields: {
            visited: {
                $anyElementTrue: [
                    {
                        $filter: {
                            input: "$views",
                            as: 'visitor',
                            cond: { $eq: ['$$visitor', '127.0.0.1'] }
                        }
                    }
                ]
            },
            rating: {
                $arrayElemAt: [{
                    $filter: {
                        input: "$ratings",
                        as: "elem",
                        cond: { $eq: ["$$elem.ip", "127.0.0.1"] } //if doesn't match, rating is just not a field in returned document
                    }
                }, 0]
            }
        }
    },
    {
        $project: {
            bodyText: 0, ratings: 0
        }
    }
]).pretty()

db.articles.aggregate([
    { $match: { permalink: 'welcome' } },
    {
        $addFields: {
            views: {
                $size: "$analytics"
            },
            record: {
                $arrayElemAt: [{
                    $filter: {
                        input: "$analytics",
                        as: "elem",
                        cond: { $eq: ["$$elem.ip", "127.0.0.1"] } //if doesn't match, rating is just not a field in returned document
                    }
                }, 0]
            }
        }
    },
    { $project: { bodyText: 0, analytics: 0 } }
]).pretty()
