const mongoose=require('mongoose')

const schema=new mongoose.Schema({
    title:String,
    content:String,
})

module.exports=mongoose.model("posts",schema)//posts - collection name inside postDB database