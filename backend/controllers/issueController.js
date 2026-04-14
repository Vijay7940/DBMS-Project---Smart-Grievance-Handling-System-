const db = require('../config/db');

// @route   POST /api/issues
// @desc    Register new issue
// @route   POST /api/issues
// @desc    Register new issue
const createIssue = async (req, res) => {
    const { title, description, area, category, severity } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO Issue (title, description, area, category, severity, citizen_id) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description, area, category || 'Others', severity, req.user.id]
        );
        res.status(201).json({ message: 'Issue created successfully', issue_id: result.insertId });
    } catch (error) {
        console.error('Create issue error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ... (existing getMyIssues, getAllIssues, etc stay similar)

// @route   GET /api/public/issues
// @desc    Get all issues with optional filtering (Public/Live Feed)
const getPublicIssues = async (req, res) => {
    const { category } = req.query;
    try {
        let query = 'SELECT issue_id, title, description, area, category, severity, status, report_date, priority_score FROM Issue';
        let params = [];
        
        if (category && category !== 'All') {
            query += ' WHERE category = ?';
            params.push(category);
        }
        
        query += ' ORDER BY report_date DESC LIMIT 50';
        
        const [issues] = await db.execute(query, params);
        res.json(issues);
    } catch (error) {
        console.error('Get public issues error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   GET /api/my-issues
// @desc    Get logged in citizen's issues
const getMyIssues = async (req, res) => {
    try {
        const [issues] = await db.execute(
            'SELECT Issue.*, Feedback.rating as user_rating FROM Issue LEFT JOIN Feedback ON Issue.issue_id = Feedback.issue_id WHERE Issue.citizen_id = ? ORDER BY Issue.report_date DESC',
            [req.user.id]
        );
        res.json(issues);
    } catch (error) {
        console.error('Get my issues error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   GET /api/issues
// @desc    Get all issues (Admin only)
const getAllIssues = async (req, res) => {
    try {
        const [issues] = await db.execute(`
            SELECT Issue.*, Citizen.name as citizen_name 
            FROM Issue 
            JOIN Citizen ON Issue.citizen_id = Citizen.citizen_id 
            ORDER BY Issue.priority_score DESC, Issue.report_date ASC
        `);
        res.json(issues);
    } catch (error) {
        console.error('Get all issues error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   PUT /api/issues/:id/status
// @desc    Update issue status (Admin only)
const updateIssueStatus = async (req, res) => {
    const { status } = req.body;
    try {
        await db.execute(
            'UPDATE Issue SET status = ?, resolution_date = CASE WHEN ? = "Resolved" THEN CURRENT_TIMESTAMP ELSE NULL END WHERE issue_id = ?',
            [status, status, req.params.id]
        );
        res.json({ message: 'Issue status updated successfully' });
    } catch (error) {
        console.error('Update issue error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   PUT /api/issues/:id/priority
// @desc    Update issue severity (Citizen only)
const updateIssuePriority = async (req, res) => {
    const { severity } = req.body;
    console.log(`DEBUG: Updating priority for issue ${req.params.id} to ${severity} (User: ${req.user.id})`);
    try {
        let query = 'UPDATE Issue SET severity = ? WHERE issue_id = ?';
        let params = [severity, parseInt(req.params.id)];
        
        if (req.user.role !== 'admin') {
            query += ' AND citizen_id = ?';
            params.push(req.user.id);
        }

        const [result] = await db.execute(query, params);
        
        console.log('DEBUG: Update Result:', result);
        
        if (result.affectedRows === 0) {
            console.log(`DEBUG: No rows affected. Possible mismatch of issue_id (${req.params.id}) or citizen_id/role.`);
            return res.status(404).json({ message: 'Issue not found or unauthorized' });
        }
        
        res.json({ message: 'Issue priority updated successfully' });
    } catch (error) {
        console.error('Update priority error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   POST /api/issues/:id/feedback
// @desc    Add feedback for a resolved issue
const addFeedback = async (req, res) => {
    const { rating, comment } = req.body;
    try {
        // Verify issue is resolved and belongs to user
        const [issue] = await db.execute(
            'SELECT * FROM Issue WHERE issue_id = ? AND citizen_id = ? AND status = "Resolved"',
            [req.params.id, req.user.id]
        );

        if (issue.length === 0) {
            return res.status(400).json({ message: 'Issue not found, not resolved, or not owned by you' });
        }

        await db.execute(
            'INSERT INTO Feedback (issue_id, citizen_id, rating, comment) VALUES (?, ?, ?, ?)',
            [req.params.id, req.user.id, rating, comment || '']
        );
        res.status(201).json({ message: 'Feedback submitted successfully' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'Feedback already submitted for this issue' });
        }
        console.error('Add feedback error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   GET /api/public/stats
// @desc    Get counts of resolved, active issues, and avg response time
const getPublicStats = async (req, res) => {
    try {
        const [resolvedCount] = await db.execute('SELECT COUNT(*) as count FROM Issue WHERE status = "Resolved"');
        const [activeCount] = await db.execute('SELECT COUNT(*) as count FROM Issue WHERE status != "Resolved"');
        
        const [avgTime] = await db.execute('SELECT AVG(TIMESTAMPDIFF(MINUTE, report_date, resolution_date)) as avgMinutes FROM Issue WHERE status = "Resolved" AND resolution_date IS NOT NULL');
        
        let avgResponseDisplay = '24 Hrs'; // Default placeholder
        const avgMin = avgTime[0].avgMinutes;
        
        if (avgMin !== null) {
            if (avgMin < 60) {
                avgResponseDisplay = Math.round(avgMin) + ' Mins';
            } else {
                avgResponseDisplay = Math.round(avgMin / 60) + ' Hrs';
            }
        }
        
        const [avgRating] = await db.execute('SELECT AVG(rating) as avgRating FROM Feedback');
        const finalRating = avgRating[0].avgRating ? parseFloat(avgRating[0].avgRating).toFixed(1) : '4.8';

        res.json({
            resolved: resolvedCount[0].count || 0,
            active: activeCount[0].count || 0,
            avgResponseTime: avgResponseDisplay,
            rating: `${finalRating}/5`
        });
    } catch (error) {
        console.error('Get public stats error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route   GET /api/public/recent
// @desc    Get recently resolved issues for landing page
const getRecentIssues = async (req, res) => {
    try {
        const [issues] = await db.execute('SELECT issue_id, title, area, category, report_date, status, resolution_date FROM Issue WHERE status = "Resolved" ORDER BY resolution_date DESC LIMIT 4');
        res.json(issues);
    } catch (error) {
        console.error('Get recent issues error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { createIssue, getMyIssues, getAllIssues, updateIssueStatus, getPublicStats, getRecentIssues, getPublicIssues, updateIssuePriority, addFeedback };
