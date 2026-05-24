//ONE TO FEW RELATIONSHIP

//1....MAKE CONNECTION

// you can copy this quick start code from mongoose docs
const mongoose = require("mongoose");
const { Schema } = mongoose;
//takes the Schema property from the mongoose object and stores it in a variable named Schema....const Schema = mongoose.Schema;...Both mean the same thing.

main().then(() => { console.log("connection successful") }).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationdemo');

}
;
//2....MAKE USER SCHEMA
const userSchema = new Schema({
    username: String,
    address: [
        { _id:false,
            //mongodb generate the id for address fields separately automatically along with user so we are setting it false
            location: String,
             city: String }
            ]
})

//3...MAKE MODEL
const User = mongoose.model("User", userSchema);

//4...Insert data into model
const addUser = async () => {
    let User1 = new User(
        {
        username: "Dilpreet Kaur",
        address: [{
            location: "221D Baker Street",
            city: "London"
        }]
    });
    User1.address.push(
        { location: "ward345", city: "London" }
    );
   let result= await User1.save();
   console.log(result);
}

addUser();