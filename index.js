const express = require('express');
const app=express();
// const mongoose = require('mongoose');
const URL=  require('./models/url');
const {connectToMongoDB}=require("./conn")
const PORT =8001;
const urlRouter=require('./routes/url')
connectToMongoDB("mongodb://localhost:27017/short-url").then(()=>console.log("Mongo db connected"));
app.use(express.json());
app.use('/url',urlRouter);
app.get('/:shortId',async(req,res)=>{
    const shortId = req.params.shortId;
    const entry=await URL.findOneAndUpdate({
        shortId
    },{$push:{
        visitedHistory:{timestamp: Date.now()}
    }}
)
res.redirect(entry.redirectURL);
}
)
app.listen(PORT,()=>console.log(`Server started at port number : ${PORT}`));