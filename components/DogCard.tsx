
import React from 'react';
import type { DogPost } from '../types.ts';
import { URGENCY_COLORS } from '../constants.ts';

interface DogCardProps {
  post: DogPost;
  onSelect: () => void;
}

const DogCard: React.FC<DogCardProps> = ({ post, onSelect }) => {
  const urgencyStyle = URGENCY_COLORS[post.urgency];

  const timeAgo = (timestamp: number) => {
    const seconds = Math.floor((new Date().getTime() - timestamp) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl flex flex-col">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={post.photos[0]} alt="Stray Dog" />
        <div className={`absolute top-2 right-2 px-3 py-1 text-xs font-semibold rounded-full border-2 ${urgencyStyle}`}>
          {post.urgency}
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex items-center text-sm text-gray-500 mb-2">
            <i className="fa-solid fa-location-dot mr-2 text-orange-500"></i>
            <span>{post.location.address}</span>
        </div>
        <p className="text-gray-700 text-sm flex-grow">{post.description.substring(0, 100)}...</p>
        <div className="mt-4 text-xs text-gray-400">
          Reported {timeAgo(post.timestamp)} by {post.reporterName}
        </div>
      </div>
      <div className="p-4 bg-gray-50">
        <button
          onClick={onSelect}
          className="w-full bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default DogCard;