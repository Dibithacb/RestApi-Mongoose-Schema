const express=require('express')
const postRouter=express.Router()
const {getPosts,addPosts,getPostById,updatePost,deletePost}=require('../controllers/postController')

postRouter.get('/getPosts',getPosts)
postRouter.get('/getPosts/:id',getPostById)
postRouter.post('/addPosts',addPosts)
postRouter.patch('/post/:id',updatePost)
postRouter.delete('/delPosts/:id',deletePost)
module.exports=postRouter