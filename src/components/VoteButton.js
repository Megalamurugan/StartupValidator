import React from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

function VoteButton({ votes, onVote }) {
  return (
    <div className="flex flex-col items-center gap-1 text-gray-200">
      <button
        onClick={() => onVote(1)}
        className="hover:text-indigo-400 transition"
      >
        <FaArrowUp />
      </button>
      <span>{votes}</span>
      <button
        onClick={() => onVote(-1)}
        className="hover:text-red-400 transition"
      >
        <FaArrowDown />
      </button>
    </div>
  );
}

export default VoteButton;
