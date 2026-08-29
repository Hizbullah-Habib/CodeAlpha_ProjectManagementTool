import React, { useState, useEffect } from 'react';
import API from '../services/api';

const CommentSection = ({ taskId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  const fetchComments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await API.get(`/comments/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComments(res.data);
    } catch (err) {
      console.error('Error fetching comments:', err);
    }
  };

  useEffect(() => {
    if (taskId) {
      fetchComments();
    }
  }, [taskId]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const token = localStorage.getItem('token');
      await API.post(
        `/comments/${taskId}`,
        { comment_text: text },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setText('');
      fetchComments();
    } catch (err) {
      console.error('Error posting comment:', err);
    }
  };

  return (
    <div className="mt-6 border-t pt-4">
      <h4 className="font-bold text-gray-800 mb-3">Discussion / Comments</h4>
      <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
        {comments.map((c) => (
          <div key={c.id} className="bg-gray-50 p-2 rounded text-sm border">
            <span className="font-semibold text-blue-600 mr-2">{c.username}:</span>
            <span className="text-gray-700">{c.comment_text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={handleAddComment} className="flex gap-2">
        <input
          type="text"
          className="flex-1 border px-3 py-1.5 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700">
          Post
        </button>
      </form>
    </div>
  );
};

export default CommentSection;