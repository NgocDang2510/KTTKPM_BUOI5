const express = require("express")
const router = express.Router()
const controller = require("../controllers/postController")

router.get("/posts", controller.getPosts)
router.post("/posts", controller.createPost)
router.delete("/posts/:id", controller.deletePost)

module.exports = router