import { model, Schema } from 'mongoose'


const performanceSchema = new Schema({
    name: { type: String },
    split: { type: Boolean },
    dev: { type: Boolean },
    inlinedAssets: {type: Boolean},
    count: { type: Number, default: 1 },
    averages: {
        resourceDuration: { type: Number },
        transferSize: { type: Number },
        paintStart: { type: Number },
        // domLoading: { type: Number },
        }
    },
    { timestamps: true}
)

performanceSchema.statics.addMeasurement = function (m) {
    const model = this; 
    return (
        model.findOne({ name: m.name, split: m.split, dev: m.dev, inlinedAssets: m.inlinedAssets })
            .then(agg => {
                if (!agg) {
                    return model.create(m)
                        .then((data) => {
                            return {
                                status: 'first measurement logged',
                                ...data.toObject()
                            }
                    }) 
                }
                else {
                    agg.averages.resourceDuration = ((agg.averages.resourceDuration * agg.count) + m.averages.resourceDuration)/ (agg.count + 1); 
                    agg.averages.transferSize = ((agg.averages.transferSize * agg.count) + m.averages.transferSize)/ (agg.count + 1); 
                    agg.averages.paintStart = ((agg.averages.paintStart * agg.count) + m.averages.paintStart)/ (agg.count + 1); 
                    agg.count++; 
                    return agg.save().then(() => {
                        return {
                            status: 'measurement added and averaged',
                            ...agg.toObject()
                        }
                    })
                }
            })
    )
}

performanceSchema.statics.getAverages= function(m) {
    const model = this; 
    return (
        model.findOne({ name: m.name, split: m.split, dev: m.dev })
            .lean()
            .then(average => average)
    )
}

export default model('Performance', performanceSchema); 

