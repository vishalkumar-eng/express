const express=require("express");
const app=express();
const ExpressError=require("./ExpressError");
app.use((req,res,next)=>{
  let {query}=req.query;
  console.log(query); 

  console.log("hi,i am middleware");
  // res.send("hi middleware finished");
  return next();
})
app.use((req,res,next)=>{
  req.time=new Date(Date.now()).toString();
  console.log(req.method,req.path,req.time);
  next();
})
// app.use((err,req,res,next)=>{
//   // console.log("-----ERROR-------")
//   // next(err);
//   let{status=500,message="error"}=err;
//   res.status(status).send(message);
//   res.send(ExpressError)

// })
app.get("/",(req,res)=>{
  res.send("hii");
});
app.get("/random",(req,res)=>{
  res.send("hi,this is random page");
});
app.use((req,res)=>{
  res.send("page not found !");
})
app.listen(8080,()=>{
  console.log("server is listening to port 8080");
})