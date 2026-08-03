const asyncHandler = require("../middleware/asyncHandler");
const commentService = require("../services/commentService");

const addComment = asyncHandler(async(req,res)=>{const commentId = await commentService.addComment(req.body);
res.status(201).json({
  success:true,
  message:"Comment Added",
  data:{commentId}});
});
const getComments = asyncHandler(
  async(req,res)=>{
  const comments = await commentService.getComments(req.params.postId);
  res.json({
    success:true,
    count:comments.length,
    data:comments
  });
});

const deleteComment = asyncHandler(async(req,res)=>{

const deleted = await commentService.deleteComment(req.params.postId,
req.params.commentId);
if(!deleted){
  return res.status(404).json({
    success:false,
    message:"Comment not found"
  });
}res.json({
  success:true,
  message:"Comment Deleted"
});
});

module.exports = {
    addComment,getComments,deleteComment
};