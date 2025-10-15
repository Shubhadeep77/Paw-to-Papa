
import React from 'react';
import type { Pupdate } from '../types.ts';

interface PupdatesFeedProps {
  pupdates: Pupdate[];
}

const PupdatesFeed: React.FC<PupdatesFeedProps> = ({ pupdates }) => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <i className="fa-solid fa-heart-circle-check text-orange-500 text-5xl mb-3"></i>
        <h2 className="text-4xl font-extrabold text-gray-800">Pupdates: Happy Tails</h2>
        <p className="text-gray-500 mt-2">See the amazing transformations of our rescued friends!</p>
      </div>
      <div className="space-y-8">
        {pupdates.map(pupdate => (
          <div key={pupdate.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 grid grid-cols-2">
              <div className="relative">
                <img src={pupdate.beforePhoto} alt={`Before ${pupdate.dogName}`} className="w-full h-full object-cover"/>
                <div className="absolute bottom-0 left-0 bg-black bg-opacity-60 text-white text-xs font-bold uppercase p-2">Before</div>
              </div>
              <div className="relative">
                <img src={pupdate.afterPhoto} alt={`After ${pupdate.dogName}`} className="w-full h-full object-cover"/>
                 <div className="absolute bottom-0 left-0 bg-green-600 bg-opacity-80 text-white text-xs font-bold uppercase p-2">After</div>
              </div>
            </div>
            <div className="p-6 md:w-1/2 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-orange-600">{pupdate.dogName}'s Story</h3>
              <p className="mt-2 text-gray-600">{pupdate.story}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PupdatesFeed;