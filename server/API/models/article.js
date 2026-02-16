import { model, Schema } from 'mongoose'

const articleSchema = new Schema({
    permalink: String, //used as readable sort of id for url paths and fileNames
    mainTitle: String,
    shortTitle: String,
    blurb: String,
    bodyText: [String],
    keywords: [String],
    postNumber: Number,
    analytics: {
        numViews: {type: Number, default: 0},
        numVisitors: { type: Number, default: 0},
        overallRating: {type: Number, default: 0},
        records: [
            {
                ip: { type: String, index: true }, //index makes querying for a specific ip faster
                rating: Number //don't need to store a bunch of default zeros
            }
        ]
}
},
    { timestamps: true, strict: false }
)
// from mongodb docs
// MongoDB automatically creates a multikey index if any indexed field is an array; 
// you do not need to explicitly specify the multikey type (eg for Article.keywords [])
// BUT
// A compound text index cannot include any other special index types, such as multi-key index fields.
// From my understanding, this index is NOT a compound text index, 
// since it does not contain other non-text fields as part of index
// but if it were, I could get around multi - key issue by converting
// keywords[] and bodyText[] into single strings

articleSchema.index({
    mainTitle: "text",
    keywords: "text",
    bodyText: "text"
}, {
    name: 'ArticleContentIndex',
    weights: {
        keywords: 5,
        mainTitle: 5,
        // all other fields (ie bodyText) will be weighted 1
    }
    })

articleSchema.virtual('listEntry').get(function () {
    return {
        title: this.mainTitle,
        blurb: this.blurb,
        overallRating: this.analytics.overallRating,
        numViews: this.analytics.numViews,
        postNumber: this.postNumber,
        date: this.createdAt,
        permalink: this.permalink
        }
    })

articleSchema.virtual('display').get(function () {
    const dateOptions = {
        weekday: "short",
        year: "numeric",
        month: "long",
        day: "numeric",
    };
    return {
        title: this.mainTitle,
        blurb: this.blurb,
        // rating: this.rating,
        // views: this.views.length,
        postNumber: this.postNumber,
        date: (new Date(this.createdAt)).toLocaleDateString('en-us', dateOptions),
        permalink: this.permalink
        }
})
    
// articleSchema.statics.addRating = function (permalink, value) {
//     const model = this;
//     return (
//         model.findOne({ permalink })
//             .then(article => {
//                 // if !article, need to implement error handling
//                 const { rating, countOfRatings } = article
//                 article.rating = (rating * countOfRatings + value)/(countOfRatings + 1)
//                 article.countOfRatings++; 
//                 return article.save().then(() => article)
//                 })
//     )
// }

export const Article = model('Article', articleSchema)