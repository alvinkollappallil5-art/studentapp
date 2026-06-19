const mongoose = require('mongoose')

mongoose.connect("mongodb://alvin:alvin@ac-fdpj1re-shard-00-00.ulp5ihn.mongodb.net:27017,ac-fdpj1re-shard-00-01.ulp5ihn.mongodb.net:27017,ac-fdpj1re-shard-00-02.ulp5ihn.mongodb.net:27017/?ssl=true&replicaSet=atlas-obnw53-shard-0&authSource=admin&appName=Cluster0")
.then(()=>{
    console.log("db connected")
})
.catch((err)=>{
    console.log(err)
})