import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Heart, User, ShieldCheck, MessageCircle, Clock } from 'lucide-react';
import { Patient, ChatMessage, Language, UserRole } from '../types';
import { getTranslation } from '../utils/translations';

interface ChatModalProps {
  patient: Patient | null;
  lang: Language;
  userRole: UserRole;
  onClose: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  patient,
  lang,
  userRole,
  onClose,
}) => {
  if (!patient) return null;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isUrdu = lang === 'ur';

  const fetchMessages = async () => {
    try {
      const res = await fetch(`/api/messages/${patient.id}`);
      const data = await res.json();
      if (data.success) {
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 4000);
    return () => clearInterval(interval);
  }, [patient.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isSending) return;

    const text = inputText.trim();
    setInputText('');
    setIsSending(true);

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: patient.id,
          text,
          senderName: userRole === 'admin' ? 'Sr. Maryam (SKMCH Care Coordinator)' : 'Hamza Farooq',
          senderRole: userRole,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [...prev, data.message]);
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white border border-sky-100 rounded-3xl overflow-hidden shadow-2xl text-slate-800 my-auto flex flex-col h-[650px] max-h-[85vh]">
        
        {/* Chat Top Bar */}
        <div className="bg-sky-50/80 px-5 py-3.5 border-b border-sky-100 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={patient.photoUrl}
                alt={patient.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border-2 border-sky-500 shadow-xs"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
            </div>

            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="font-bold text-sm text-slate-900 font-serif">
                  {isUrdu ? patient.nameUrdu : patient.name}
                </h3>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-700 font-medium border border-sky-200">
                  Case #{patient.id}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                <span>Care Desk: {patient.hospital.split(',')[0]}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white hover:bg-sky-100 text-slate-500 transition-colors cursor-pointer border border-sky-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notice Banner */}
        <div className="bg-sky-50/60 px-4 py-2 text-[11px] text-sky-800 border-b border-sky-100 flex items-center justify-between font-medium">
          <span>Encouragement, prayers, and inquiries. Moderated by Hospital Care Desk.</span>
        </div>

        {/* Message Thread History */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <MessageCircle className="w-10 h-10 text-slate-300 mb-2" />
              <p className="text-xs text-slate-500">
                No messages yet. Send your prayers or words of hope to {patient.name}!
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMine = msg.senderRole === userRole;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center space-x-1.5 mb-1 px-1">
                    <span className="text-[10px] font-semibold text-slate-500">
                      {msg.senderName}
                    </span>
                    {msg.isCareCoordinator && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-700 font-semibold border border-sky-200">
                        Hospital Desk
                      </span>
                    )}
                  </div>

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      isMine
                        ? 'bg-sky-600 text-white rounded-br-none shadow-sm'
                        : 'bg-white text-slate-800 rounded-bl-none border border-slate-200 shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  <span className="text-[9px] text-slate-400 mt-0.5 px-1">
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Box */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 bg-white border-t border-sky-100 flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a prayer, question, or message of support..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isSending}
            className="p-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white shadow-xs transition-transform active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
