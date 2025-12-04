const express = require("express")
const cors = require('cors');  
const usersLogRouter = require('./routes/kursovaya.routes')
const app = express()
app.use(express.json())
app.use(cors())
app.use('/', usersLogRouter)

app.listen(3001,()=> console.log(`server started on port 3001`))