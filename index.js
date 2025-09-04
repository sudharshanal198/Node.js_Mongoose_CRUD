const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017/testdbs")

.then(async() => {
    const Student = mongoose.model("Student", {name: String,age: Number,city: String}, "students");
    await Student.deleteMany({});
    await Student.create({name:"Hari",age:20,city:"Chennai"})
    await Student.create({name:"Raghul",age:22,city:"Coimbatore"})
    await Student.create({name:"Preethi",age:25,city:"Chennai"})
    await Student.create({name:"Arun",age:29,city:"Coimbatore"})
    await Student.create({name:"Karthick",age:32,city:"Tanjore"})
    await Student.create({name:"Mohan",age:35,city:"Trichy"})
    await Student.create({name:"Varun",age:38,city:"Vallam"})
    await Student.create({name:"Madhan",age:41,city:"Erode"})

     const lesser=await Student.find({$or : [{city:{$eq:"Chennai"}},{age:{$lt:21}}]});
     console.log("Output:",lesser);

     const greater=await Student.find({$and : [{city:{$eq:"Coimbatore"}},{age:{$gte:22}}]});
     console.log("Output:",greater);

     const orders=await Student.find({},{name:1,_id:0}).sort({age:-1});
     console.log("Ordered in descending:",orders);

    const sorted = await Student.find().sort({age: 1}).limit(2);
    console.log("Youngest:",sorted);

     await Student.updateMany({city:"Chennai"},{city:"Chennai(Tamil Nadu)"});

     await Student.updateMany({city:"Coimbatore"},{$inc:{age:2}});

     await Student.deleteMany({age:{$gt:26}});

     const final = await Student.find({},{name:1,city:1,_id:0})
     console.log("Final :",final);

    mongoose.connection.close();

})