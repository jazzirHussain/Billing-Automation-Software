import mongoose from 'mongoose'

const connectDB = async () => {
    const mongo_url = process.env.MONGO_URL
    try {
        //database Name
        const con = await mongoose.connect(mongo_url, { 
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
        console.log(`Database connected : ${con.connection.host}`)
    } catch (error) {
        console.error(`Error: ${error.message}`)
        process.exit(1)
    }
}

export default connectDB