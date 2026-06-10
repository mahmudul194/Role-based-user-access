const express = require('express');
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const { verifyToken, requireRole } = require('../middleware/auth');
const router = express.Router();

router.get('/post/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate('author', 'username role').sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/post/:postId', verifyToken, requireRole(['Regular User']), async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const comment = new Comment({ content: req.body.content, post: req.params.postId, author: req.user.id });
    await comment.save();
    const populatedComment = await comment.populate('author', 'username role');
    res.status(201).json(populatedComment);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate('post');
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    if (req.user.role === 'Super Admin' || req.user.role === 'Moderator' || comment.author.toString() === req.user.id || comment.post.author.toString() === req.user.id) {
      await Comment.findByIdAndDelete(req.params.id);
      return res.json({ message: 'Comment deleted successfully' });
    }
    
    return res.status(403).json({ message: 'Forbidden' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
