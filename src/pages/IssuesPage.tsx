import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { issueService } from '@/services/issueService';
import { Issue } from '@/types';
import './IssuesPage.css';

const IssuesPage: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadIssues();
  }, []);

  const loadIssues = async () => {
    try {
      setIsLoading(true);
      const data = await issueService.getAll();
      setIssues(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load issues');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await issueService.create({ title, description });
      setTitle('');
      setDescription('');
      loadIssues();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create issue');
    }
  };

  const handleDeleteIssue = async (id: string) => {
    try {
      await issueService.delete(id);
      loadIssues();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete issue');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="issues-container">
      <div className="issues-header">
        <div>
          <h1>DevIssues</h1>
          {user && <p>Welcome, {user.name}!</p>}
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="issues-content">
        <div className="create-issue-form">
          <h2>Create New Issue</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleCreateIssue}>
            <input
              type="text"
              placeholder="Issue Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <button type="submit">Create Issue</button>
          </form>
        </div>

        <div className="issues-list">
          <h2>Issues</h2>
          {isLoading ? (
            <p>Loading issues...</p>
          ) : issues.length === 0 ? (
            <p>No issues found. Create one to get started!</p>
          ) : (
            <ul>
              {issues.map((issue) => (
                <li key={issue.id} className={`issue-item status-${issue.status}`}>
                  <div className="issue-header">
                    <h3>{issue.title}</h3>
                    <span className={`status-badge ${issue.status}`}>{issue.status}</span>
                  </div>
                  <p>{issue.description}</p>
                  <div className="issue-footer">
                    <small>{new Date(issue.createdAt).toLocaleDateString()}</small>
                    <button
                      onClick={() => navigate(`/issues/${issue.id}`)}
                      className="view-btn"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDeleteIssue(issue.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default IssuesPage;
