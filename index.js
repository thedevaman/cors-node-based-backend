import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors());

app.get('/',(req,res)=>{
  res.send({
    name:'aman',
    age:29,
    email:"aman@gmail.com"
  })
})

app.listen(3200)