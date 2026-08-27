import React, { useState } from 'react';
import { X, Star, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [rating, setRating] = useState<number>(5);
  const [category, setCategory] = useState<string>('APP_EXPERIENCE');
  const [comment, setComment] = useState<string>('');
  const [name, setName] = useState<string>('Hamza Farooq');
  const [email, setEmail] = useState<string>('hamza.donor@example.com');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, rating, category, comment }),
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-md bg-white border border-sky-100 rounded-3xl overflow-hidden shadow-2xl text-slate-800 my-auto">
        
        {/* Header */}
        <div className="bg-sky-50/80 px-5 py-4 border-b border-sky-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-sky-600" />
            <h3 className="font-bold text-sm text-slate-900 font-serif">
              {getTranslation(lang, 'feedback')}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white hover:bg-sky-100 text-slate-500 transition-colors border border-sky-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-slate-900 font-serif">Thank You for Your Feedback!</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Your review helps us maintain 100% transparency in patient medical fund disbursement.
              </p>
              <button
                onClick={onClose}
                className="mt-2 py-2.5 px-5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-600 block mb-1.5 font-semibold">How was your donation experience?</label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Feedback Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  <option value="APP_EXPERIENCE">Mobile App User Experience</option>
                  <option value="PAYMENT_ISSUE">JazzCash / Easypaisa Gateway Feedback</option>
                  <option value="PATIENT_VERIFICATION">Hospital & Medical Case Transparency</option>
                  <option value="GENERAL">General Suggestion</option>
                </select>
              </div>

              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Comments & Suggestions</label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us what you loved or how we can make giving easier..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Feedback'}</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
