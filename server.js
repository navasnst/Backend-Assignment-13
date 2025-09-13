const express = require("express")
const mongoose = require("mongoose")
const productRoutes = require("./routes/products")
const cors = require("cors")
require("dotenv").config()

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 6000
mongoose.connect(process.env.MONGO_URI, {

})

    .then(() => console.log("Mongodb connected successfully"))
    .catch(err => {
        console.log("Mongodb connection error", err.message)
        process.exit(1)
    })

app.use("/api/products", productRoutes)
app.get("/", (req, res) => res.send("products API is up"))

app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`))