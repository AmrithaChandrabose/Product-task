//mongodb connection

//import mongoose
const mongoose = require('mongoose')

//connection establishment
mongoose.connect(process.env.connectionString).then(() => {
    console.log("MongoDB connected to the server");
}).catch(err => {
    console.log("MongoDB connection error", err);

})
