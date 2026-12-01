
const Post = require('../model/postModel');
const Comment = require('../model/commentModel');

exports.createComment = async(req,res) =>{
    try{
        const {post,user,body} = req.body;
        const comment = new Comment({
            post,user,body
        })
        const savedComment = await comment.save();

        //find the post by ID, add the new comment to it's comment array
        const updatePost =  await Post.findByIdAndUpdate(post ,{ $push: {comments:savedComment._id}},{new:true})
                            .populate("comments") //populate the comments array with comment documents
                            .exec();
        res.json({
            post:updatePost,
        })
    }
    catch(error){
        return res.status(500).json({
            error:"Error while comment",
        })
    }
}