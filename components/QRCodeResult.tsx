import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ContactInfo } from '../types';
import { generateVCard } from '../utils/vcardHelper';
import { Download, ChevronLeft, Phone, Mail, MapPin, Globe, MessageSquare, Trash2, QrCode, X } from 'lucide-react';

interface QRCodeResultProps {
  data: ContactInfo;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const QRCodeResult: React.FC<QRCodeResultProps> = ({ data, onBack, onEdit, onDelete }) => {
  const [showQRModal, setShowQRModal] = useState(false);
  const vCardData = generateVCard(data);
  const fullName = `${data.firstName} ${data.lastName}`.trim() || "New Contact";

  // Helper to open phone/email/maps
  const handleAction = (type: 'tel' | 'mailto' | 'maps' | 'sms' | 'url', value: string) => {
    if (!value) return;
    let url = '';
    switch (type) {
      case 'tel': url = `tel:${value}`; break;
      case 'sms': url = `sms:${value}`; break;
      case 'mailto': url = `mailto:${value}`; break;
      case 'maps': url = `https://maps.google.com/?q=${encodeURIComponent(value)}`; break;
      case 'url': url = value.startsWith('http') ? value : `https://${value}`; break;
    }
    window.open(url, '_blank');
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col relative">
      
      {/* Header */}
      <div className="px-6 pt-8 pb-4 flex justify-between items-center bg-white z-10 sticky top-0">
        <button onClick={onBack} className="flex items-center text-gray-900 font-medium">
          <ChevronLeft size={24} className="-ml-2" />
          Back
        </button>
        <button onClick={onEdit} className="text-gray-900 font-semibold">
          Edit vCard
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-32">
        {/* Card Preview Container */}
        <div className="w-full aspect-[1.586/1] bg-[#E8D4B9] rounded-xl mb-8 flex items-center justify-center p-6 shadow-sm">
          {data.cardImage ? (
             <div className="relative w-full h-full shadow-xl rounded-sm overflow-hidden transform rotate-1 transition-transform">
                <img src={data.cardImage} alt="Business Card" className="w-full h-full object-cover" />
             </div>
          ) : (
            // Placeholder Card Design
            <div className="w-full h-full bg-white shadow-xl flex flex-col justify-center items-center p-6 text-center rounded-sm transform rotate-1">
                 <div className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center mb-4">
                    <span className="text-xl font-serif italic text-gray-400">
                        {data.firstName[0]}{data.lastName[0]}
                    </span>
                 </div>
                 <h2 className="text-gray-900 font-bold uppercase tracking-widest text-sm mb-1">CAPTURED</h2>
                 <p className="text-[10px] text-gray-400 max-w-[150px] leading-tight">
                    {data.company ? data.company.toUpperCase() : 'BUSINESS CARD'}
                 </p>
            </div>
          )}
        </div>

        {/* Main Info */}
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">{fullName}</h1>
            <p className="text-lg text-slate-500">{data.title}</p>
            <p className="text-lg text-slate-500">{data.company}</p>
        </div>

        {/* Details List */}
        <div className="space-y-6">
            {data.mobilePhone && (
                <div className="flex justify-between items-start pt-4 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Mobile</p>
                        <p className="text-lg text-gray-900">{data.mobilePhone}</p>
                    </div>
                    <div className="flex gap-2">
                         <button 
                           onClick={() => handleAction('tel', data.mobilePhone)}
                           className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200"
                         >
                            <Phone size={18} />
                         </button>
                         <button 
                           onClick={() => handleAction('sms', data.mobilePhone)}
                           className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200"
                         >
                            <MessageSquare size={18} />
                         </button>
                    </div>
                </div>
            )}

            {data.workPhone && (
                <div className="flex justify-between items-start pt-4 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Work</p>
                        <p className="text-lg text-gray-900">{data.workPhone}</p>
                    </div>
                    <button 
                       onClick={() => handleAction('tel', data.workPhone)}
                       className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200"
                    >
                        <Phone size={18} />
                    </button>
                </div>
            )}

            {data.email && (
                <div className="flex justify-between items-start pt-4 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Email</p>
                        <p className="text-lg text-gray-900 break-all">{data.email}</p>
                    </div>
                    <button 
                       onClick={() => handleAction('mailto', data.email)}
                       className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200"
                    >
                        <Mail size={18} />
                    </button>
                </div>
            )}

            {data.address && (
                <div className="flex justify-between items-start pt-4 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Address</p>
                        <p className="text-lg text-gray-900 max-w-[250px]">{data.address}</p>
                    </div>
                    <button 
                       onClick={() => handleAction('maps', data.address)}
                       className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200"
                    >
                        <MapPin size={18} />
                    </button>
                </div>
            )}

            {data.website && (
                <div className="flex justify-between items-start pt-4 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Website</p>
                        <p className="text-lg text-gray-900">{data.website}</p>
                    </div>
                    <button 
                       onClick={() => handleAction('url', data.website)}
                       className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200"
                    >
                        <Globe size={18} />
                    </button>
                </div>
            )}

            {data.notes && (
                <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-slate-500 mb-1">Notes</p>
                    <p className="text-lg text-gray-900">{data.notes}</p>
                </div>
            )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-6 flex flex-col gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setShowQRModal(true)}
          className="w-full bg-[#0F172A] text-white font-semibold py-4 rounded-xl flex items-center justify-center hover:bg-[#1E293B] transition-colors"
        >
            <QrCode size={20} className="mr-2" />
            Share vCard
        </button>
        <button 
          onClick={onDelete}
          className="w-full bg-white border border-red-100 text-red-500 font-semibold py-4 rounded-xl flex items-center justify-center hover:bg-red-50 transition-colors"
        >
            <Trash2 size={20} className="mr-2" />
            Delete vCard
        </button>
      </div>

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
             <div className="bg-white rounded-3xl p-8 w-full max-w-sm relative shadow-2xl">
                 <button 
                    onClick={() => setShowQRModal(false)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
                 >
                    <X size={24} />
                 </button>
                 
                 <div className="text-center">
                    <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <QrCode size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Share Contact</h3>
                    <p className="text-gray-500 mb-6 text-sm">Scan this QR code to add {data.firstName} to contacts.</p>
                    
                    <div className="bg-white p-4 rounded-xl border border-gray-200 inline-block mb-6 shadow-sm">
                        <QRCodeSVG 
                            value={vCardData} 
                            size={200} 
                            level="M" 
                            includeMargin={true}
                        />
                    </div>

                    <button
                        onClick={() => {
                            const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
                            const url = window.URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.setAttribute('download', `${fullName.replace(/\s+/g, '_')}.vcf`);
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}
                        className="w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all"
                    >
                        <Download size={18} className="mr-2" />
                        Download .vcf File
                    </button>
                 </div>
             </div>
        </div>
      )}

    </div>
  );
};

export default QRCodeResult;