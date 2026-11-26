const express = require('express')
require('dotenv').config()


require('./database/database')

const PORT  = process.env.PORT || 2007  
const user = require('./router/userRouter')
const app = express()

app.use (express.json())
app.use(user)
app.listen(PORT, () =>{
    console.log(`server is running on PORT : ${PORT}`)
})