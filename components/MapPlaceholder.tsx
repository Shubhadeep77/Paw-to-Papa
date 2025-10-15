
import React from 'react';
import type { DogPost } from '../types.ts';
import { UrgencyLevel } from '../types.ts';

interface MapPlaceholderProps {
  posts: DogPost[];
  onMarkerClick: (post: DogPost) => void;
}

const URGENCY_MARKER_COLORS: { [key in UrgencyLevel]: string } = {
    [UrgencyLevel.None]: 'bg-green-500',
    [UrgencyLevel.UrgentInjury]: 'bg-red-500 animate-pulse',
    [UrgencyLevel.SickDistressed]: 'bg-yellow-500',
    [UrgencyLevel.Abandoned]: 'bg-purple-500',
};

// Simple hash function to get a deterministic "random" position
const simpleHash = (s: string) => {
    let hash = 0;
    for (let i = 0; i < s.length; i++) {
        const char = s.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0; // Convert to 32bit integer
    }
    return hash;
}

const MapPlaceholder: React.FC<MapPlaceholderProps> = ({ posts, onMarkerClick }) => {
  return (
    <div className="w-full h-[75vh] bg-gray-300 rounded-lg shadow-lg relative overflow-hidden">
        <img 
            src="https://www.mapsofindia.com/maps/india/india-political-map.jpg" 
            alt="Map of India"
            className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0">
            {posts.map(post => {
                // Use hash to generate stable pseudo-random positions
                const top = Math.abs(simpleHash(post.id)) % 85 + 5; // % range + offset
                const left = Math.abs(simpleHash(post.location.address)) % 90 + 5;

                return (
                    <div
                        key={post.id}
                        className="absolute group cursor-pointer"
                        style={{ top: `${top}%`, left: `${left}%` }}
                        onClick={() => onMarkerClick(post)}
                    >
                        <div className={`w-4 h-4 rounded-full ${URGENCY_MARKER_COLORS[post.urgency]} border-2 border-white shadow-md transform -translate-x-1/2 -translate-y-1/2`}></div>
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {post.location.address}
                             <div className="w-2 h-2 bg-gray-800 transform rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></div>
                        </div>
                    </div>
                )
            })}
        </div>
        <div className="absolute top-4 left-4 bg-white bg-opacity-80 p-4 rounded-lg shadow-md">
            <h3 className="font-bold mb-2">Legend</h3>
            <div className="space-y-2 text-sm">
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>Urgent Injury</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>Sick/Distressed</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-purple-500 mr-2"></div>Abandoned</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>Observation</div>
            </div>
        </div>
    </div>
  );
};

export default MapPlaceholder;