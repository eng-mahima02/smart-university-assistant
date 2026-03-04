const express=require("express");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());

app.post("/chat",(req,res)=>{

const msg=req.body.message.toLowerCase();

let reply="I am your Smart University Assistant.";

if(msg.includes("admission")){
reply="Admission details are available at the university admission office.";
}

else if(msg.includes("exam")){
reply="Exam schedule will be announced on the university website.";
}

else if(msg.includes("timetable")){
reply="You can check the timetable in the student portal.";
}

else if(msg.includes("fees")){
reply="Fee payment can be done through the university portal.";
}

res.json({reply:reply});

});

app.listen(3000,()=>{

console.log("Server running on http://localhost:3000");

});
//when paid api joined

//require("dotenv").config();

//const express = require("express");
//const cors = require("cors");
//const OpenAI = require("openai");

//const app = express();

//app.use(cors());
//app.use(express.json());

//const openai = new OpenAI({
//apiKey: process.env.OPENAI_API_KEY // here put api in strings
//});

//app.post("/chat", async (req,res)=>{

//const userMessage=req.body.message;

//const response=await openai.chat.completions.create({
//model:"gpt-4o-mini",
//messages:[
//{role:"user",content:userMessage}
//]
//});

//res.json({
//reply:response.choices[0].message.content
//});

//});

//app.listen(3000,()=>{
//console.log("Server running on http://localhost:3000");
//});