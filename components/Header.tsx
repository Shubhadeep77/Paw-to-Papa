
import React from 'react';

interface HeaderProps {
  currentView: string;
  setView: (view: any) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const NavLink: React.FC<{ view: string; icon: string; children: React.ReactNode }> = ({ view, icon, children }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => setView(view)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isActive
            ? 'bg-orange-500 text-white'
            : 'text-gray-600 hover:bg-orange-100 hover:text-orange-800'
        }`}
      >
        <i className={`fa-solid ${icon}`}></i>
        <span>{children}</span>
      </button>
    );
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <i className="fa-solid fa-paw text-orange-500 text-2xl mr-2"></i>
            <h1 className="text-2xl font-bold text-gray-800">Paw to Papa</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
            <NavLink view="feed" icon="fa-list">Feed</NavLink>
            <NavLink view="map" icon="fa-map-location-dot">Map</NavLink>
            <NavLink view="pupdates" icon="fa-heart">Pupdates</NavLink>
            <NavLink view="guide" icon="fa-book-medical">First Aid</NavLink>
          </nav>
          <div className="flex items-center">
            <button
              onClick={() => setView('create')}
              className="ml-4 flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105"
            >
              <i className="fa-solid fa-plus mr-2"></i>
              Report
            </button>
          </div>
        </div>
      </div>
      {/* Mobile navigation */}
      <nav className="md:hidden bg-gray-100 p-2 flex justify-around">
            <NavLink view="feed" icon="fa-list">Feed</NavLink>
            <NavLink view="map" icon="fa-map-location-dot">Map</NavLink>
            <NavLink view="pupdates" icon="fa-heart">Pupdates</NavLink>
            <NavLink view="guide" icon="fa-book-medical">First Aid</NavLink>
      </nav>
    </header>
  );
};

export default Header;
