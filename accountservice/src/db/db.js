import mongoose from 'mongoose'
let mongoUrl; 

const connect = async (url) => {
    mongoUrl = url
    try{
        await mongoose.connect(mongoUrl)
    } catch {
        setTimeout(8000, connect)
    }
}

const disconnect = () => {
    mongoose.connection.removeAllListeners()
    mongoose.disconnect()
}

export {
    connect,
    disconnect
}