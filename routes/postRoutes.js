const express = require("express");

const router = express.Router();

const postRoutes = {

createPost,

getPost,

getUserPosts,

updatePost,

deletePost

}=require("../controllers/postController");

router.post("/",createPost);

router.get("/user/:userId",getUserPosts);

router.get("/:postId",getPost);

router.put("/:postId",updatePost);

// router.delete("/:postId",deletePost);

module.exports=router;