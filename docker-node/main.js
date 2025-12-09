const express = require('express')

const app = express()
const PORT = process.env.PORT || 3000

app.get('/', (req,res) => {
    return res.json({ message: "Hey I am Node Js In Cotainer" })
})

app.listen(PORT, () => {
    console.log(`Server is Running on http://localhost:${PORT}`)
})