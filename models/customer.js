//ONE TO Many(lakhs) RELATIONSHIP

//1....MAKE CONNECTION

const mongoose = require("mongoose");
const { Schema } = mongoose;

main().then(() => { console.log("connection successful") }).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationdemo');

};



//2....MAKING ORDERSCHEMA
const orderSchema = new Schema({
    item: String,
    price: Number,
})

//3...MAKE ORDER MODEL
const Order = mongoose.model("Order", orderSchema);

//4...Insert data into ORDER model
// const addOrders = async () => {
//    let result= await Order.insertMany([
//         {item:"Smosa",price:12},
//         {item:"Pizza",price:300},
//         {item:"Chips",price:10},
//         {item:"Chocolate",price:100}]
//     );
//     console.log(result)
// }

// addOrders();


//....................................................................................................


//2....MAKING CustomerSCHEMA
const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,////stores another document’s ID 
            ref: 'Order'//tells which model that ID belongs to
            // ---u can read this from populate section of mongoose docs

        }
    ]
})

//Pre middleware functions are executed one after another.....to handling deletion of Order along with specific customer
customerSchema.pre("findOneAndDelete",async()=>{
    console.log("Pre middleware");
});
//post middleware are executed after the hooked method and all of its pre middleware have completed.
customerSchema.post("findOneAndDelete",async(data)=>{
    if (data.orders.length) {
       let res=await Order.deleteMany({_id:{$in:data.orders}});
       console.log(res);
    }
    console.log(data);
});


//3...MAKE Customer MODEL
const Customer = mongoose.model("Customer", customerSchema);




//-------------------------------------------------------------------------------------------------
//4...Insert customers into Customer model
const addCustomer = async () => {
    let cust1 = new Customer({ name: "Dilpreet Kaur" });

    let order1 = await Order.findOne({ item: "Pizza" });
    let order2 = await Order.findOne({ item: "Chips" });

    //here below we can push only ids also or whole document also 
    cust1.orders.push(order1);
    cust1.orders.push(order1);
    let result = await cust1.save();
    console.log(result);
}

//addCustomer();
//here is interesting thing that we have pushed the whole order document in customer document and moongoose shows us the same before saving but im mongodb when we check we find that only id field of order is showing in customer document

//---------------------------------------------------------------------------------------------------

//Funtions


//1...Find Customers(as shown in mongodb orignally) shpwing actual order detail using populate
//Population is the process of automatically replacing the specified paths in the document with document(s) from other collection(s). 
// Populated paths are no longer set to their original _id , their value is replaced with the mongoose document returned from the database by performing a separate query before returning the results.

const findCustomer = async () => {
    let res = await Customer.find({}).populate("orders");
    //orders is a field in customer collection   
    console.log(res);
    console.log(res[0]);
}

// findCustomer();

//2. to add new customer

// const addCustomer = async () => {
//     let newCust = new Customer({ name: "Dil" });
//     let newOrder = new Order({ item: "Pasta", price: 150 });

//     newCust.orders.push(newOrder);

//     let result = await newOrder.save();
//     let result2 = await newCust.save();

//     console.log("added new Customer");
//     console.log(result);
//     console.log(result2);

// };

//addCustomer();


//3. to delete customer
const delCust=async()=>{
    let data=await Customer.findByIdAndDelete("6a1250bd38eeff576196a0f2");
    console.log(data);
}
delCust();