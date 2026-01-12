const mongoose = require("mongoose");

const Connection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            // useNewParser:true,
            // useUnifiedTopology:true
        })
        console.log(`Database Connected Succesfully`);

    } catch (error) {

    }
}
export default Connection;