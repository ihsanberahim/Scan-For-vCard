import React, { useState, useEffect } from 'react';
import { AppState, ContactInfo, AppSettings, ProcessingStage } from './types';
import { extractContactInfo, detectCardLayout } from './services/geminiService';
import { processImage } from './utils/imageHelper';
import ImageUploader from './components/ImageUploader';
import ContactForm from './components/ContactForm';
import QRCodeResult from './components/QRCodeResult';
import SavedCards from './components/SavedCards';
import SettingsModal from './components/SettingsModal';
import { AlertCircle } from 'lucide-react';

const initialContact: ContactInfo = {
  firstName: '',
  lastName: '',
  title: '',
  company: '',
  mobilePhone: '',
  workPhone: '',
  email: '',
  website: '',
  address: '',
  notes: '',
  cardImage: ''
};

const defaultSettings: AppSettings = {
  autoCrop: true
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [contactData, setContactData] = useState<ContactInfo>(initialContact);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedCards, setSavedCards] = useState<ContactInfo[]>([]);
  const [previousState, setPreviousState] = useState<AppState>(AppState.IDLE);
  
  // Settings State
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Processing Stage State
  const [processingStage, setProcessingStage] = useState<ProcessingStage>('CROP');

  // Load cards and settings from local storage
  useEffect(() => {
    const storedCards = localStorage.getItem('bizcard_saved');
    if (storedCards) {
      setSavedCards(JSON.parse(storedCards));
    }
    const storedSettings = localStorage.getItem('bizcard_settings');
    if (storedSettings) {
      setSettings(JSON.parse(storedSettings));
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('bizcard_saved', JSON.stringify(savedCards));
  }, [savedCards]);

  useEffect(() => {
    localStorage.setItem('bizcard_settings', JSON.stringify(settings));
  }, [settings]);

  const handleImageSelected = async (base64Image: string) => {
    setAppState(AppState.PROCESSING);
    setErrorMsg(null);
    let finalImage = base64Image;

    try {
      if (settings.autoCrop) {
        // Step 1: Crop & Rotate
        setProcessingStage('CROP');
        const layout = await detectCardLayout(base64Image);
        finalImage = await processImage(base64Image, layout);
      }

      // Step 2: Extract Info
      setProcessingStage('EXTRACT');
      const extractedData = await extractContactInfo(finalImage);
      
      // Merge extracted data with the processed image
      setContactData({ ...extractedData, cardImage: finalImage });
      setAppState(AppState.REVIEW);
    } catch (error) {
      console.error(error);
      setErrorMsg("Failed to extract information. Please try a clearer image.");
      setAppState(AppState.IDLE);
    }
  };

  const handleConfirmReview = () => {
    // Save or Update card
    if (contactData.firstName || contactData.company) {
       setSavedCards(prev => {
         const existingIndex = prev.findIndex(c => c.id === contactData.id);
         if (existingIndex >= 0 && contactData.id) {
           // Update existing
           const updated = [...prev];
           updated[existingIndex] = contactData;
           return updated;
         } else {
           // Create new
           const newCard = { ...contactData, id: Date.now().toString() };
           setContactData(newCard); // Update local state with ID
           return [newCard, ...prev];
         }
       });
    }
    setAppState(AppState.RESULT);
  };

  const handleRetake = () => {
    setAppState(AppState.IDLE);
    setErrorMsg(null);
  };

  const handleDeleteCard = (id: string) => {
    setSavedCards(prev => prev.filter(c => c.id !== id));
    if (previousState === AppState.SAVED_CARDS) {
        setAppState(AppState.SAVED_CARDS);
    } else {
        setAppState(AppState.IDLE);
    }
  };

  const handleSelectCard = (card: ContactInfo) => {
    setContactData(card);
    setPreviousState(AppState.SAVED_CARDS);
    setAppState(AppState.RESULT);
  }

  const handleBackFromDetail = () => {
    if (previousState === AppState.SAVED_CARDS) {
        setAppState(AppState.SAVED_CARDS);
    } else {
        setAppState(AppState.IDLE);
    }
  }

  const handleEditCard = () => {
      setAppState(AppState.REVIEW);
  }

  // View: Saved Cards
  if (appState === AppState.SAVED_CARDS) {
    return (
      <SavedCards 
        cards={savedCards} 
        onBack={() => setAppState(AppState.IDLE)} 
        onSelect={handleSelectCard}
        onDelete={handleDeleteCard}
      />
    );
  }

  // View: IDLE (Scanner)
  if (appState === AppState.IDLE) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        {errorMsg && (
          <div className="absolute top-24 left-4 right-4 z-50 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center text-red-700 shadow-sm animate-fade-in">
            <AlertCircle size={20} className="mr-2 flex-shrink-0" />
            <span className="text-sm font-medium">{errorMsg}</span>
          </div>
        )}
        <ImageUploader 
          onImageSelected={handleImageSelected} 
          onOpenSaved={() => setAppState(AppState.SAVED_CARDS)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
        <SettingsModal 
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          settings={settings}
          onUpdateSettings={setSettings}
        />
      </div>
    );
  }

  // View: Processing (Analyzing)
  if (appState === AppState.PROCESSING) {
    return (
      <div className="min-h-screen bg-white flex flex-col relative px-4">
        <div className="flex-1 flex flex-col items-center justify-center">
          {/* Spinner */}
          <div className="w-24 h-24 border-[6px] border-slate-50 border-t-slate-900 rounded-full animate-spin mb-10"></div>
          
          <h2 className="text-2xl font-bold text-slate-900 mb-3 text-center">
            {settings.autoCrop && processingStage === 'CROP' ? 'Cropping & Rotating...' : 'Analyzing Card...'}
          </h2>
          <p className="text-slate-500 text-center font-medium">
            {settings.autoCrop && processingStage === 'CROP' 
              ? 'Adjusting card alignment' 
              : 'Extracting contact details with AI'}
          </p>
        </div>
        
        {/* Footer Button */}
        <div className="p-4 w-full max-w-md mx-auto mb-6">
          <button 
            onClick={handleRetake}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-4 rounded-xl transition-colors"
          >
            Retake
          </button>
        </div>
      </div>
    );
  }

  // View: Workflow (Review, Result)
  const isFullWidthState = appState === AppState.RESULT || appState === AppState.REVIEW;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <main className={`flex-grow w-full flex flex-col items-center ${isFullWidthState ? 'justify-start' : 'justify-center'} ${!isFullWidthState ? 'px-4 sm:px-6' : ''}`}>
        
        {/* Error Message */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700 max-w-md w-full animate-fade-in">
            <AlertCircle size={20} className="mr-2 flex-shrink-0" />
            <span className="text-sm font-medium">{errorMsg}</span>
          </div>
        )}

        {appState === AppState.REVIEW && (
          <div className="w-full animate-fade-in">
            <ContactForm 
              data={contactData} 
              onChange={setContactData}
              onConfirm={handleConfirmReview}
              onRetake={handleRetake}
            />
          </div>
        )}

        {appState === AppState.RESULT && (
          <div className="w-full h-full animate-fade-in">
            <QRCodeResult 
              data={contactData} 
              onBack={handleBackFromDetail}
              onEdit={handleEditCard}
              onDelete={() => contactData.id && handleDeleteCard(contactData.id)}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
