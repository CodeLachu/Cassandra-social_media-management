const express = require("express");

const router = express.Router();

const {
    addComment,
    getComments,
    deleteComment
} = require("../controllers/commentController");

router.post("/", addComment);

router.get("/:postId", getComments);

router.delete("/:postId/:commentId", deleteComment);

module.exports = router;