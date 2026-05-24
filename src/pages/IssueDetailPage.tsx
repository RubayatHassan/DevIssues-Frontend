import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { issueService } from '@/services/issueService';
import { Issue, UpdateIssuePayload } from '@/types';
import './IssueDetailPage.css';

const IssueDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [issue, setIssue] = useState<Issue | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'open' | 'in-progress' | 'closed'>('open');

  useEffect(() => {
    loadIssue();
  }, [id]);

  const loadIssue = async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      const data = await issueService.getById(id);
      setIssue(data);
      setTitle(data.title);
      setDescription(data.description);
      setStatus(data.status);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load issue');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    try {
      const payload: UpdateIssuePayload = { title, description, status };
      await issueService.update(id, payload);
      setIsEditing(false);
      loadIssue();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update issue');
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    if (confirm('Are you sure you want to delete this issue?')) {
      try {
        await issueService.delete(id);
        navigate('/issues');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete issue');
      }
    }
  };

  if (isLoading) return <div className="detail-container"><p>Loading...</p></div>;
  if (!issue) return <div className="detail-container"><p>Issue not found</p></div>;

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/issues')} className="back-btn">
        ← Back to Issues
      </button>

      {error && <div className="error-message">{error}</div>}

      {isEditing ? (
        <div className="detail-card">
          <h1>Edit Issue</h1>
          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as any)}>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div className="button-group">
              <button type="submit" className="save-btn">
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="detail-card">
          <div className="detail-header">
            <div>
              <h1>{issue.title}</h1>
              <span className={`status-badge ${issue.status}`}>{issue.status}</span>
            </div>
            <div className="detail-actions">
              <button onClick={() => setIsEditing(true)} className="edit-btn">
                Edit
              </button>
              <button onClick={handleDelete} className="delete-btn">
                Delete
              </button>
            </div>
          </div>

          <div className="detail-content">
            <h2>Description</h2>
            <p>{issue.description}</p>

            <div className="detail-meta">
              <div className="meta-item">
                <span className="meta-label">Created:</span>
                <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Updated:</span>
                <span>{new Date(issue.updatedAt).toLocaleDateString()}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Issue ID:</span>
                <span>{issue.id}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueDetailPage;
