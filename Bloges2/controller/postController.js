const Post = require('../model/postModel');


exports.createPost = async(req,res) => {
    try{
        const {title,body} = req.body;
        const post  = new Post({title,body});
        const savedPost = await post.save();
        res.status(200).json({
            post:savedPost,
        })
    }
    catch(err){
        return res.status(400).json({
            err:"error while creating db",
        })
    }
}
exports.getAllPosts = async(req,res) => {
    try{
        const posts = await Post.find().populate("comments").populate("likes").exec();
        res.status(200).json({
            posts,
        })
    }                                          
    catch(err){
        return res.status(400).json({
            err:"error while creating db",
        })
    }
}