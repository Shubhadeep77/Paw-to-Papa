
import React, { useState } from 'react';
import type { DogPost } from '../types.ts';
import { URGENCY_COLORS } from '../constants.ts';

interface DogDetailModalProps {
  post: DogPost;
  onClose: () => void;
}

const DogDetailModal: React.FC<DogDetailModalProps> = ({ post, onClose }) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % post.photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + post.photos.length) % post.photos.length);
  };

  const urgencyStyle = URGENCY_COLORS[post.urgency];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
           {post.photos.length > 0 && (
            <img src={post.photos[currentPhotoIndex]} alt="Dog" className="w-full h-80 object-cover rounded-t-lg" />
           )}
           {post.photos.length > 1 && (
            <>
              <button onClick={prevPhoto} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"><i className="fa-solid fa-chevron-left"></i></button>
              <button onClick={nextPhoto} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"><i className="fa-solid fa-chevron-right"></i></button>
            </>
           )}
           <button onClick={onClose} className="absolute top-4 right-4 bg-black bg-opacity-50 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg">&times;</button>
        </div>

        <div className="p-6">
          <div className={`inline-block px-4 py-1 text-sm font-semibold rounded-full border-2 mb-4 ${urgencyStyle}`}>
            {post.urgency}
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Details</h2>
          <div className="flex items-center text-gray-500 text-md mb-4">
              <i className="fa-solid fa-location-dot mr-2 text-orange-500"></i>
              <span>{post.location.address}</span>
          </div>
          
          <p className="text-gray-600 mb-6">{post.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-bold text-orange-800 mb-2">Info</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                    <li><strong>Age:</strong> ~{post.age} months</li>
                    <li><strong>Size:</strong> {post.size.charAt(0).toUpperCase() + post.size.slice(1)}</li>
                    <li><strong>Behavior:</strong> {post.behavior}</li>
                </ul>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-bold text-red-800 mb-2">Medical</h3>
                <p className="text-sm text-gray-700">{post.medicalInfo}</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <button className="flex-1 bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center text-lg">
                <i className="fa-solid fa-house-heart mr-3"></i>
                Adopt
            </button>
            <button className="flex-1 bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-lg">
                <i className="fa-solid fa-phone mr-3"></i>
                Contact Rescuer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DogDetailModal;