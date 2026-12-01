import { useEffect, useState } from 'react';
import AuthModal from './components/AuthModal';
import Navbar from './components/Navbar';
import { DISEASE_DATABASE, INITIAL_HISTORY } from './data/cropDiseases';
import CropCarePage from './pages/CropCarePage';
import DetectPage from './pages/DetectPage';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';

const PATH_TO_PAGE = {
  '/': 'home',
  '/detect': 'detect',
  '/crop-care': 'crop-care',
  '/history': 'history',
};

const PAGE_TO_PATH = {
  home: '/',
  detect: '/detect',
  'crop-care': '/crop-care',
  history: '/history',
};

function getInitialPage() {
  return PATH_TO_PAGE[window.location.pathname] || 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [selectedCrop, setSelectedCrop] = useState('Tomato');
  const [selectedModel, setSelectedModel] = useState('efficientnet-b4');
  const [result, setResult] = useState({
    ...DISEASE_DATABASE['late-blight'],
    modelName: 'EfficientNet-B4 (CNN)',
    latency: '142 ms',
    timestamp: 'Apr 28, 2025',
  });
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [user, setUser] = useState(null);
  const [authModalMode, setAuthModalMode] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (pageId) => {
    const targetPath = PAGE_TO_PATH[pageId] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePredictionComplete = (newResult) => {
    setResult(newResult);
    const newEntry = {
      id: `scan-${Date.now()}`,
      disease: newResult.disease,
      diseaseKey: newResult.id,
      crop: newResult.crop,
      date: newResult.timestamp,
      status: newResult.status,
      confidence: newResult.confidence,
      image: newResult.image,
    };
    setHistory((prev) => [newEntry, ...prev]);
  };

  const handleSelectHistoryItem = (item) => {
    const base = DISEASE_DATABASE[item.diseaseKey] || DISEASE_DATABASE['late-blight'];
    setSelectedCrop(item.crop);
    setResult({
      ...base,
      crop: item.crop,
      image: item.image,
      confidence: item.confidence,
      timestamp: item.date,
      modelName: 'EfficientNet-B4 (CNN)',
      latency: '142 ms',
    });
    handleNavigate('detect');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f5] text-slate-900">
      <Navbar
        activeSection={activePage}
        onNavigate={handleNavigate}
        user={user}
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onLogout={() => setUser(null)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={handleNavigate} historyCount={history.length} />
        )}
        {activePage === 'detect' && (
          <DetectPage
            selectedCrop={selectedCrop}
            onSelectCrop={setSelectedCrop}
            selectedModel={selectedModel}
            onSelectModel={setSelectedModel}
            result={result}
            onPredictionComplete={handlePredictionComplete}
          />
        )}
        {activePage === 'crop-care' && (
          <CropCarePage
            selectedCrop={selectedCrop}
            onSelectCrop={setSelectedCrop}
          />
        )}
        {activePage === 'history' && (
          <HistoryPage
            history={history}
            onSelectHistoryItem={handleSelectHistoryItem}
            user={user}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
            onLogout={() => setUser(null)}
          />
        )}
      </main>

      <footer className="border-t border-emerald-200/70 bg-[#125629] py-6 text-center text-xs text-emerald-100/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-semibold text-white">
            Smart Crop Doctor — AI-Powered Crop Disease Prediction
          </p>
          <p className="mt-1 text-emerald-200/80">
            Deep Learning Vision Pipeline (EfficientNet-B4 • ResNet-50 • MobileNetV3) • PlantVillage &amp; Custom Agritech Dataset
          </p>
        </div>
      </footer>

      <AuthModal
        key={authModalMode || 'closed'}
        mode={authModalMode}
        onClose={() => setAuthModalMode(null)}
        onSuccess={(loggedInUser) => setUser(loggedInUser)}
      />
    </div>
  );
}
