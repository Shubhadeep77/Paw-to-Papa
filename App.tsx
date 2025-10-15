
import React, { useState, useEffect, useCallback } from 'react';
import type { DogPost, Pupdate } from './types.ts';
import { MOCK_DOG_POSTS, MOCK_PUPDATES } from './constants.ts';
import Header from './components/Header.tsx';
import DogCard from './components/DogCard.tsx';
import DogDetailModal from './components/DogDetailModal.tsx';
import CreatePostForm from './components/CreatePostForm.tsx';
import FirstAidGuide from './components/FirstAidGuide.tsx';
import PupdatesFeed from './components/PupdatesFeed.tsx';
import MapPlaceholder from './components/MapPlaceholder.tsx';

type View = 'feed' | 'map' | 'create' | 'guide' | 'pupdates' | 'ngo';

const App: React.FC = () => {
  const [view, setView] = useState<View>('feed');
  const [dogPosts, setDogPosts] = useState<DogPost[]>([]);
  const [pupdates, setPupdates] = useState<Pupdate[]>([]);
  const [selectedDog, setSelectedDog] = useState<DogPost | null>(null);

  useEffect(() => {
    // Simulate fetching data from Firestore
    setDogPosts(MOCK_DOG_POSTS);
    setPupdates(MOCK_PUPDATES);
  }, []);

  const handleCreatePost = useCallback((newPost: Omit<DogPost, 'id' | 'timestamp'>) => {
    const postWithId: DogPost = {
      ...newPost,
      id: new Date().toISOString(),
      timestamp: Date.now(),
    };
    setDogPosts(prevPosts => [postWithId, ...prevPosts]);
    setView('feed');
  }, []);

  const renderView = () => {
    switch (view) {
      case 'create':
        return <CreatePostForm onSubmit={handleCreatePost} onCancel={() => setView('feed')} />;
      case 'guide':
        return <FirstAidGuide />;
      case 'pupdates':
        return <PupdatesFeed pupdates={pupdates} />;
      case 'map':
        return <MapPlaceholder posts={dogPosts} onMarkerClick={setSelectedDog} />;
      case 'feed':
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dogPosts.sort((a,b) => b.timestamp - a.timestamp).map(post => (
              <DogCard key={post.id} post={post} onSelect={() => setSelectedDog(post)} />
            ))}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 font-sans">
      <Header currentView={view} setView={setView} />
      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        {renderView()}
      </main>
      {selectedDog && <DogDetailModal post={selectedDog} onClose={() => setSelectedDog(null)} />}
    </div>
  );
};

export default App;