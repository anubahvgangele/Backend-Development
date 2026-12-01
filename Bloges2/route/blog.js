const express = require('express');
const router = express.Router()

const {createPost,getAllPosts} = require("../controller/postController");
const {createComment} = require("../controller/commentController");
const {createLike,unLike} = require("../controller/likeController");



router.post("/comments/create",createComment);
router.post("/comments/createpost",createPost);
router.get("/posts",getAllPosts);
router.post("/likes/like",createLike);
router.post("/likes/unlike",unLike);

module.exports = router;