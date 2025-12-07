import React from 'react';
import { X, Crop } from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ 
  isOpen, 
  onClose, 
  settings, 
  onUpdateSettings 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="text-lg font-bold text-gray-900">Settings</h2>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <Crop size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Auto Crop & Rotate</h3>
                <p className="text-xs text-gray-500">Automatically fix card alignment</p>
              </div>
            </div>
            
            {/* Toggle Switch */}
            <button
              onClick={() => onUpdateSettings({ ...settings, autoCrop: !settings.autoCrop })}
              className={`
                relative w-12 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none
                ${settings.autoCrop ? 'bg-indigo-600' : 'bg-gray-200'}
              `}
            >
              <span
                className={`
                  absolute left-0.5 top-0.5 inline-block w-5 h-5 bg-white rounded-full shadow transform ring-0 transition-transform duration-200 ease-in-out
                  ${settings.autoCrop ? 'translate-x-6' : 'translate-x-0'}
                `}
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="text-sm font-medium text-gray-900 hover:text-gray-700"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
