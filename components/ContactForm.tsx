import React from 'react';
import { ContactInfo } from '../types';
import { User, Briefcase, Phone, Mail, Globe, MapPin, ChevronLeft, FileText, Building2 } from 'lucide-react';

interface ContactFormProps {
  data: ContactInfo;
  onChange: (data: ContactInfo) => void;
  onConfirm: () => void;
  onRetake: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ data, onChange, onConfirm, onRetake }) => {
  
  const handleChange = (field: keyof ContactInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const InputRow = ({ 
    icon: Icon, 
    value, 
    field, 
    placeholder, 
    isTextArea = false 
  }: { 
    icon: any, 
    value: string, 
    field: keyof ContactInfo, 
    placeholder: string,
    isTextArea?: boolean
  }) => (
    <div className="relative group bg-white">
      <div className="absolute top-3 left-4 text-slate-400">
        <Icon size={20} />
      </div>
      {isTextArea ? (
        <textarea
          value={value}
          onChange={(e) => handleChange(field, e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 bg-transparent outline-none resize-none h-20 align-top"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => handleChange(field, e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 bg-transparent outline-none"
        />
      )}
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <header className="px-4 py-3 flex justify-between items-center bg-white sticky top-0 z-10 border-b border-gray-100">
        <button 
          onClick={onRetake}
          className="flex items-center text-gray-900 font-medium"
        >
          <ChevronLeft size={24} className="-ml-1" />
          <span className="hidden sm:inline">Back</span>
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Review Details</h1>
        <button 
          onClick={onConfirm}
          className="text-gray-900 font-medium px-2"
        >
          Save
        </button>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 pb-32 max-w-2xl mx-auto w-full">
          {/* Card Preview */}
          <div className="w-full aspect-[1.586/1] bg-white rounded-lg shadow-sm mb-6 flex items-center justify-center p-4 border border-gray-100">
             {data.cardImage ? (
                <img 
                  src={data.cardImage} 
                  alt="Scanned Card" 
                  className="w-full h-full object-contain rounded" 
                />
             ) : (
                <div className="text-center text-gray-400">
                  <p className="text-xs uppercase tracking-wider">No Image</p>
                </div>
             )}
          </div>

          <p className="text-center text-slate-500 text-sm mb-8">
            Verify the information extracted from the card.
          </p>

          <div className="space-y-8">
            {/* Identity Section */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3 ml-1">Identity</h3>
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-100 shadow-sm">
                <InputRow icon={User} value={data.firstName} field="firstName" placeholder="First Name" />
                <InputRow icon={User} value={data.lastName} field="lastName" placeholder="Last Name" />
              </div>
            </div>

            {/* Professional Section */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3 ml-1">Professional</h3>
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-100 shadow-sm">
                <InputRow icon={Briefcase} value={data.title} field="title" placeholder="Job Title" />
                <InputRow icon={Building2} value={data.company} field="company" placeholder="Company Name" />
              </div>
            </div>

            {/* Contact Details Section */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3 ml-1">Contact Details</h3>
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-100 shadow-sm">
                <InputRow icon={Phone} value={data.mobilePhone} field="mobilePhone" placeholder="Mobile Phone" />
                <InputRow icon={Phone} value={data.workPhone} field="workPhone" placeholder="Work Phone" />
                <InputRow icon={Mail} value={data.email} field="email" placeholder="Email Address" />
                <InputRow icon={Globe} value={data.website} field="website" placeholder="Website" />
                <InputRow icon={MapPin} value={data.address} field="address" placeholder="Address" isTextArea />
                <InputRow icon={FileText} value={data.notes || ''} field="notes" placeholder="Notes" isTextArea />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-2xl mx-auto flex gap-3">
          <button
            onClick={onRetake}
            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3.5 rounded-xl transition-colors text-center"
          >
            Retake
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold py-3.5 rounded-xl transition-colors text-center"
          >
            Save Card
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;