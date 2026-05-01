import express from 'express'

const app = express();

app.use(express.urlencoded('extnded:true'))
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Hey Kese ho.. ")
})

app.listen(3000,()=>{
    console.log(`server is running on ${3000}`)
})