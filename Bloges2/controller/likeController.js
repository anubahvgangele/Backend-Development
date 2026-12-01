const Post = require("../model/postModel");
const Like = require("../model/likeModel");

exports.createLike =  async(req,res) => {
   try{
        const {post,user} = req.body;
        const like = new Like({
            post,user,
        })
        const savedLikes = await like.save();

        //updated post
        const updatedPost = await Post.findByIdAndUpdate(post,{$push : {likes : savedLikes}},{new:true})
        .populate("likes").exec()
        res.json({
            post:updatedPost
        })
   }
   catch(err){
       return res.status(500).json({
        message:"Like intraction faild",
       })
   }
}

exports.unLike =  async(req,res) => {
   try{
        const {post,like} = req.body;
        //delete post
        const deleteLike = await Like.findOneAndDelete({post:post,_id:like});
        //update the post collection
        const updatePost = await Post.findByIdAndUpdate(post,{$pull:{likes:deleteLike._id}},{new : true})
        
        res.json({
            post:updatePost
        })
   }
   catch(err){
       return res.status(500).json({
        message:"UnLike intraction faild",
       })
   }
}