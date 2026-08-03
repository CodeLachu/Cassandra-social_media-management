const asyncHandler=require("../middleware/asyncHandler");

const postService=require("../services/postService");

const createPost=asyncHandler(

async(req,res)=>{

    const postId = await postService.createPost(req.body);
    res.status(201).json({
      success:true,
      message:"Post Created",
      data:{postId}
    });
  }
);

const getPost = asyncHandler(

async(req,res)=>{

  const post = await postService.getPost( req.params.postId);
  if(!post){

    return res.status(404).json({
      success:false,
      message:"Post not found"
    });
  }
  res.json({
    success:true,
    data:post
  });

}

);
const getUserPosts=asyncHandler(

  async(req,res)=>{

  const posts =  await postService.getUserPosts(req.params.userId);
  res.json({
    success:true,
    count:posts.length,
    data:posts
  });
});

const updatePost=asyncHandler(async(req,res)=>{
  const updated=await postService.updatePost(
    req.params.postId,
    req.body
  );
  if(!updated){
    return res.status(404).json({
      message:"Post not found"
    });
  }
  res.json({
    success:true,
    message:"Post Updated"
  });
});


const deletePost=asyncHandler(
async(req,res)=>{ const deleted = await postService.deletePost(req.params.postId);
if(!deleted){
  return res.status(404).json({
  message:"Post not found"
});
}
res.json({
  success:true,
  message:"Post Deleted"
});
});

module.exports={
    createPost,getPost,getUserPosts,updatePost,deletePost
};