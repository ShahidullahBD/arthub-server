const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const app = express()
const PORT = process.env.PORT || 5000;


dotenv.config()

app.use(cors());
app.use(cookieParser());
app.use(express.json())




app.get('/', (req, res) => {
  res.send('Hello World!')
})





app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})