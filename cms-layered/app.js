const express = require("express")
const postRoutes = require("./routes/postRoutes")

const app = express()
app.use(express.json())

app.use("/api", postRoutes)

app.listen(3000, () => {
    console.log("CMS running on port 3000")
})