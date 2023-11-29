const mongoose = require('mongoose');

const connectToDB = async () => {
    try {
        const con = await mongoose.connect(
          "mongodb+srv://ahmadhasham:GDlnCl0XXaXQDj3e@cluster0.jdmu2aj.mongodb.net/",
          {
            useNewUrlParser: true,
            useUnifiedTopology: true,
          }
        );

        console.log(`Mongodb connected : ${con.connection.host}`);
    } catch (e) {
        console.log(e);
        process.exit()
    }
}

module.exports = connectToDB;