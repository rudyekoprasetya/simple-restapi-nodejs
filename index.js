// insialisasi project express dan port 
const express = require('express')
const app = express()
const port = 3000
//import body parser
const bodyParser = require('body-parser')
app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json())
//import cors 
const cors = require('cors')
app.use(cors())

//import router
const tampilData = require('./routes/pengurus')

//tampil data
app.use('/api/pengurus', tampilData)

// default route
app.get('/', (req, res) => {
    res.send('Hello World')
})

// running message 
app.listen(port, ()=> {
    console.log(`app running at http://localhost:${port}`)
})
