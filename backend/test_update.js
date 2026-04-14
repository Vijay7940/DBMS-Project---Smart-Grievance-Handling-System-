const mysql = require('mysql2/promise');
require('dotenv').config();

const testUpdate = async () => {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'prachi$1112',
        database: 'civic_issues_db'
    });

    try {
        // Find an issue to update
        const [issues] = await connection.execute('SELECT issue_id, citizen_id, severity FROM Issue LIMIT 1');
        if (issues.length === 0) {
            console.log('No issues found to test.');
            return;
        }

        const { issue_id, citizen_id, severity } = issues[0];
        const newSeverity = severity === 'High' ? 'Low' : 'High';

        console.log(`Testing update for Issue ID: ${issue_id}, Citizen ID: ${citizen_id}, Severity: ${severity} -> ${newSeverity}`);

        const [result] = await connection.execute(
            'UPDATE Issue SET severity = ? WHERE issue_id = ? AND citizen_id = ?',
            [newSeverity, issue_id, citizen_id]
        );

        console.log('Update Result:', result);
        
        if (result.affectedRows === 0) {
            console.log('Update failed: No rows affected.');
        } else {
            console.log('Update successful!');
        }

    } catch (err) {
        console.error('Update ERROR:', err);
    } finally {
        await connection.end();
    }
};

testUpdate();
