import express from "express";
import cors from 'cors'
const user = {
  name: "Priyanshu Chaurasia",
  referralCode: "priyanshu2025",
  amountRaised: 6300,
};
const PORT = process.env.PORT||5000
const app = express();
app.use(cors());
app.get('/',(req,res)=>{
  res.json({
    msg:"API key is Working"
  })
})
app.get('/api/user',(req,res)=>{
  res.json(user)
})

app.listen(PORT,()=>{
  console.log(`Server running 🚀 at ${PORT}`);
})