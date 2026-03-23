let posts = []

function getAllPosts() {
    return posts
}

function addPost(post) {
    posts.push(post)
}

function deletePost(id) {
    posts = posts.filter(p => p.id !== id)
}

module.exports = {
    getAllPosts,
    addPost,
    deletePost
}