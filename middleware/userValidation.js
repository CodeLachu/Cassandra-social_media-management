const validateUser=(req,res,next)=>{

  const{name,email,age}=req.body;

  if(!name){
    return res.status(400).json({message:"Name required"});
  }

  if(!email){
    return res.status(400).json({message:"Email required"});
  }

  if(age<0){
    return res.status(400).json({message:"Invalid age"});
  }
  next();

}

module.exports=validateUser;