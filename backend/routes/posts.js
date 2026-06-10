const express = require('express');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const { verifyToken, requireRole } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'username role').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', verifyToken, requireRole(['Regular User']), async (req, res) => {
  try {
    const post = new Post({ title: req.body.title, content: req.body.content, author: req.user.id });
    await post.save();
    const populatedPost = await post.populate('author', 'username role');
    res.status(201).json(populatedPost);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (req.user.role === 'Super Admin' || req.user.role === 'Moderator' || post.author.toString() === req.user.id) {
      await Post.findByIdAndDelete(req.params.id);
      await Comment.deleteMany({ post: req.params.id });
      return res.json({ message: 'Post deleted successfully' });
    }
    
    return res.status(403).json({ message: 'Forbidden' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
