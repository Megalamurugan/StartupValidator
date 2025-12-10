import React, { useState } from "react";
import AddComment from "./AddComment";
import VoteButton from "./VoteButton";

function IdeaFeedback({ ideaId }) {
  const [comments, setComments] = useState([
    { id: 1, user: "Alice", text: "Great idea! Sustainable transport is the future.", votes: 5 },
    { id: 2, user: "Bob", text: "I like it, but you need more marketing plans.", votes: 3 },
  ]);

  const addComment = (comment) => {
    setComments([...comments, { id: comments.length + 1, ...comment, votes: 0 }]);
  };

  const handleVote = (id, delta) => {
    setComments(comments.map(c => c.id === id ? { ...c, votes: c.votes + delta } : c));
  };

  return (
    <div className="bg-gray-800 shadow-xl rounded-3xl p-6 mt-6 text-gray-100">
      <h3 className="text-xl font-bold text-indigo-400 mb-4">Community Feedback</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {comments.map(comment => (
          <div key={comment.id} className="flex justify-between items-center p-4 rounded-xl bg-gray-700 hover:bg-gray-600 transition">
            <div>
              <p className="font-semibold text-gray-100">{comment.user}</p>
              <p className="text-gray-200">{comment.text}</p>
            </div>
            <VoteButton votes={comment.votes} onVote={(delta) => handleVote(comment.id, delta)} />
          </div>
        ))}
      </div>
      <AddComment onAdd={addComment} />
    </div>
  );
}

export default IdeaFeedback;
