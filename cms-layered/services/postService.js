const repo = require("../repositories/postRepository")

function getPosts() {
    return repo.getAllPosts()
}

function createPost(post) {
    repo.addPost(post)
}

function removePost(id) {
    repo.deletePost(id)
}

module.exports = {
    getPosts,
    createPost,
    removePost
}