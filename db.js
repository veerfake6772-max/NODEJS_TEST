const mongoose = require('mongoose');

const connectDB = () => {
    mongoose.connect("mongodb://localhost:27017/K3").then(() => {

    }).catch((err) => {
        console.log(err);

    });
}

module.exports={connectDB};