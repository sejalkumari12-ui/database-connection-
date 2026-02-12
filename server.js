/* 
 --server run krna 
 --database ko connect krna 
*/

const app = require("./src/app")
const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect("mongodb+srv://sejal:Seya7NgynqK1km4j@cluster0.lgrgo69.mongodb.net/backend task")
    .then(()=>{
        console.log("connected to database")
    })
}

connectToDb()


app.listen(3000, ()=>{
    console.log("server is running here")
})
