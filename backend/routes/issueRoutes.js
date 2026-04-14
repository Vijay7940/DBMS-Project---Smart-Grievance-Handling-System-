const express = require('express');
const router = express.Router();
const { createIssue, getMyIssues, getAllIssues, updateIssueStatus, getPublicStats, getRecentIssues, getPublicIssues, updateIssuePriority, addFeedback } = require('../controllers/issueController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/public/stats', getPublicStats);
router.get('/public/recent', getRecentIssues);
router.get('/public/issues', getPublicIssues);

router.post('/issues', protect, createIssue);
router.get('/my-issues', protect, getMyIssues);
router.post('/issues/:id/feedback', protect, addFeedback);

router.get('/issues', protect, admin, getAllIssues);
router.put('/issues/:id/status', protect, admin, updateIssueStatus);
router.put('/issues/:id/priority', protect, updateIssuePriority);

module.exports = router;
