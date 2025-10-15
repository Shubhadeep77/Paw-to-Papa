
import React, { useState } from 'react';
import type { DogPost } from '../types.ts';
import { UrgencyLevel } from '../types.ts';
import { enhanceImage } from '../services/geminiService.ts';

interface CreatePostFormProps {
  onSubmit: (post: Omit<DogPost, 'id' | 'timestamp'>) => void;
  onCancel: () => void;
}

const CreatePostForm: React.FC<CreatePostFormProps> = ({ onSubmit, onCancel }) => {
  const [photos, setPhotos] = useState<{file: File, base64: string}[]>([]);
  const [description, setDescription] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [behavior, setBehavior] = useState('');
  const [medicalInfo, setMedicalInfo] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>(UrgencyLevel.None);
  const [location, setLocation] = useState({ lat: 0, lng: 0, address: '' });
  const [isLocating, setIsLocating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState<number | null>(null);

  const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const newPhotos = await Promise.all(files.map(async file => {
        const base64 = await toBase64(file);
        return { file, base64 };
      }));
      setPhotos(prev => [...prev, ...newPhotos].slice(0, 5)); // Limit to 5 photos
    }
  };

  const handleEnhance = async (index: number) => {
    setIsEnhancing(index);
    try {
      const originalPhoto = photos[index];
      const enhancedBase64 = await enhanceImage(originalPhoto.base64, originalPhoto.file.type);
      setPhotos(prev => {
        const updatedPhotos = [...prev];
        updatedPhotos[index] = { ...updatedPhotos[index], base64: enhancedBase64 };
        return updatedPhotos;
      });
    } catch (error) {
      alert("Failed to enhance image. Please try again.");
    } finally {
      setIsEnhancing(null);
    }
  };
  
  const handleGetLocation = () => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        // In a real app, you'd use a geocoding service to get the address
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          address: `Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`
        });
        setIsLocating(false);
      },
      (error) => {
        console.error("Error getting location", error);
        alert("Could not get location. Please enter it manually.");
        setIsLocating(false);
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (photos.length === 0 || !description || !age || !location.address) {
        alert("Please fill all required fields: Photos, Description, Age, and Location.");
        return;
    }
    onSubmit({
      reporterName: "Current User", // Mocked
      photos: photos.map(p => `data:${p.file.type};base64,${p.base64}`),
      description,
      age: Number(age),
      size,
      behavior,
      medicalInfo,
      urgency,
      location,
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Report a Dog in Need</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Photos (up to 5)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    <i className="fa-solid fa-camera text-4xl text-gray-400"></i>
                    <div className="flex text-sm text-gray-600">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-orange-600 hover:text-orange-500 focus-within:outline-none">
                            <span>Upload files</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/*" onChange={handlePhotoUpload} />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                    </div>
                </div>
            </div>
            <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 gap-4">
                {photos.map((photo, index) => (
                    <div key={index} className="relative group">
                        <img src={`data:${photo.file.type};base64,${photo.base64}`} alt={`preview ${index}`} className="h-24 w-24 object-cover rounded-md" />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                           <button type="button" onClick={() => handleEnhance(index)} className="text-white opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-orange-500 rounded-full text-xs disabled:bg-gray-400" disabled={isEnhancing === index}>
                             {isEnhancing === index ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
                           </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
          <textarea id="description" rows={4} value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" required />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700">Urgency</label>
            <select value={urgency} onChange={e => setUrgency(e.target.value as UrgencyLevel)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500">
                {Object.values(UrgencyLevel).map(level => <option key={level} value={level}>{level}</option>)}
            </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700">Approx. Age (months)</label>
                <input type="number" id="age" value={age} onChange={e => setAge(e.target.value === '' ? '' : parseInt(e.target.value))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" required />
            </div>
            <div>
                <label htmlFor="size" className="block text-sm font-medium text-gray-700">Size</label>
                <select id="size" value={size} onChange={e => setSize(e.target.value as any)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500">
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </select>
            </div>
        </div>
        
        <div>
          <label htmlFor="behavior" className="block text-sm font-medium text-gray-700">Behavior Notes (e.g., friendly, scared)</label>
          <input type="text" id="behavior" value={behavior} onChange={e => setBehavior(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
        </div>
        
        <div>
          <label htmlFor="medical" className="block text-sm font-medium text-gray-700">Medical Notes (e.g., injuries, signs of sickness)</label>
          <input type="text" id="medical" value={medicalInfo} onChange={e => setMedicalInfo(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <div className="mt-1 flex rounded-md shadow-sm">
                <input type="text" value={location.address} onChange={e => setLocation({...location, address: e.target.value})} className="block w-full flex-1 rounded-none rounded-l-md border-gray-300 focus:border-orange-500 focus:ring-orange-500" placeholder="Enter address or use GPS" required />
                <button type="button" onClick={handleGetLocation} disabled={isLocating} className="inline-flex items-center space-x-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:bg-gray-200">
                    {isLocating ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-location-crosshairs"></i>}
                    <span>GPS</span>
                </button>
            </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
          <button type="submit" className="bg-orange-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-orange-600 transition-colors">Submit Report</button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostForm;