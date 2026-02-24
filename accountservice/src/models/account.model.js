import mongoose from "mongoose"

const accountSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    number: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['root', 'sub'],
        required: true,
    },
    status: {
        type: String,
        required: true,
        enum: ['new', 'active', 'inactive', 'blocked'],
        default: 'new'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date
    }
}, {
    optimisticConcurrency: true,   
    toJSON: {
        transform: function (doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
        }
    }
}) 

const accountModel = mongoose.model('account',accountSchema)

export default accountModel;