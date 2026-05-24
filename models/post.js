//ONE TO Many(squillions) RELATIONSHIP

//1 MAKE CONNECTION

const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
    .then(() => { console.log("connection successful") })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationdemo');
};

//2 CREATE SCHEMA
const userSchema = new Schema({
    username: String,
    email: String,
});
const postSchema = new Schema({
    content: String,
    likes: Number,
    user: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
})


//3 CREATE MODEL
const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

//4. INSERTING VALUES
const addData = async () => {
    let user1 = new User(
        {
            username: "DK",
            email: "abc@gmail.com"
        });
    let post1 = new Post(
        {
            content: "hello world!",
            likes: 568,
        });
    let user=await User.findOne({username:"DK"});
     let post2 = new Post(
        {
            content: "Hello Hi Bye Bye!",
            likes: 567,
        });

    post2.user = user;
    // let res1 = await user1.save();
    let res2 = await post2.save();
    // console.log(res1);
    console.log(res2);

};

// addData();

const getData=async()=>{
let result1=await Post.findOne({}).populate("user","username");
//populate("user","username")---only user's id and username field visible in moongoose
console.log(result1);
}


getData();