import React, { useState, useEffect } from 'react';
import { X, Bell, MessageSquare, Heart, Sparkles, CheckCheck } from 'lucide-react';
import { NotificationItem, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface NotificationDrawerProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
  onSelectNotification?: (item: NotificationItem) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  lang,
  onClose,
  onSelectNotification,
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchNotifications = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/notifications');
      const data = await res.json();
      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  const handleMarkAllRead = async () => {
    try {
      await fetch('/api/notifications/mark-read', { method: 'POST' });
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="relative w-full max-w-md bg-white border-l border-sky-100 h-full flex flex-col text-slate-800 shadow-2xl animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-4 bg-sky-50/80 border-b border-sky-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-sky-600" />
            <h3 className="font-bold text-sm text-slate-900 font-serif">
              {getTranslation(lang, 'notifications')}
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleMarkAllRead}
              className="text-[11px] text-sky-600 hover:text-sky-700 font-medium cursor-pointer"
            >
              Mark all read
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg bg-white hover:bg-sky-100 text-slate-500 transition-colors border border-sky-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications Feed List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/40">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No notifications yet.
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectNotification?.(item)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  item.isRead
                    ? 'bg-white border-slate-200 text-slate-600 shadow-xs'
                    : 'bg-sky-50/90 border-sky-300 text-slate-900 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-1.5">
                    {item.channel === 'SMS' ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold border border-emerald-200">
                        SMS (0300****567)
                      </span>
                    ) : item.type === 'RECURRING_REMINDER' ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold border border-amber-200">
                        Monthly Reminder
                      </span>
                    ) : (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-700 font-semibold border border-sky-200">
                        Push Notification
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] text-slate-400">
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-slate-800">{item.title}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{item.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Drawer Bottom Bar */}
        <div className="p-3 bg-white border-t border-sky-100 text-center text-[10px] text-slate-400">
          Integrated with Pakistan Telecom Gateway SMS (Jazz/Telenor/Zong) & FCM Push
        </div>

      </div>
    </div>
  );
};
