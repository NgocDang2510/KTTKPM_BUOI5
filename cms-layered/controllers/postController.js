const service = require("../services/postService")

exports.getPosts = (req, res) => {
    res.json(service.getPosts())
}

exports.createPost = (req, res) => {
    service.createPost(req.body)
    res.send("Post added")
}

exports.deletePost = (req, res) => {
    service.removePost(req.params.id)
    res.send("Post deleted")
}