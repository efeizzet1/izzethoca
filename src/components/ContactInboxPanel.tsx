import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Inbox,
  Mail,
  MailOpen,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  deleteContactMessage,
  listContactMessages,
  setContactMessageStatus,
} from '../lib/contactMessagesApi';
import type { ContactMessage } from '../types';

interface ContactInboxPanelProps {
  refreshKey?: number;
  title?: string;
  subtitle?: string;
}

type InboxFilter = 'all' | 'unread' | 'read';

function formatMessageDate(iso?: string): string {
  if (!iso) return 'Yeni';
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function ContactInboxPanel({
  refreshKey = 0,
  title = 'Gelen Mesajlar',
  subtitle = 'İletişim formundan gönderilen mesajları yalnızca yönetici hesabınızla görüntüleyebilirsiniz.',
}: ContactInboxPanelProps) {
  const { isAdmin } = useAuth();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<InboxFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const items = await listContactMessages(50);
      setMessages(items);
    } catch (err) {
      const raw = err instanceof Error ? err.message : '';
      if (raw.toLowerCase().includes('permission') || raw.toLowerCase().includes('insufficient')) {
        setError('Mesajlar yüklenemedi. Yetki kurallarının güncel olduğundan ve doğrulanmış yönetici hesabıyla giriş yaptığınızdan emin olun.');
      } else {
        setError('Mesajlar şu anda yüklenemedi. Lütfen tekrar deneyin.');
      }
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void fetchMessages();
    }
  }, [isAdmin, refreshKey, fetchMessages]);

  const unreadCount = useMemo(
    () => messages.filter((m) => m.status === 'unread').length,
    [messages]
  );

  const filteredMessages = useMemo(() => {
    if (filter === 'unread') return messages.filter((m) => m.status === 'unread');
    if (filter === 'read') return messages.filter((m) => m.status === 'read');
    return messages;
  }, [messages, filter]);

  const handleToggleStatus = async (msg: ContactMessage) => {
    const nextStatus = msg.status === 'unread' ? 'read' : 'unread';
    setBusyId(msg.id);
    setError(null);
    try {
      await setContactMessageStatus(msg.id, nextStatus);
      setMessages((prev) =>
        prev.map((item) =>
          item.id === msg.id ? { ...item, status: nextStatus } : item
        )
      );
    } catch {
      setError('Mesaj durumu güncellenemedi.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await deleteContactMessage(id);
      setMessages((prev) => prev.filter((item) => item.id !== id));
      if (expandedId === id) setExpandedId(null);
      setConfirmDeleteId(null);
    } catch {
      setError('Mesaj silinemedi.');
    } finally {
      setBusyId(null);
    }
  };

  if (!isAdmin) return null;

  return (
    <div className="rounded-2xl border border-[#BDCFD3] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[#2E5D68]">
            <Inbox className="w-5 h-5" />
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#1C3B42]">
              {title}
            </h3>
            {unreadCount > 0 && (
              <span className="text-xs font-bold text-white bg-[#2E5D68] rounded-md px-2 py-0.5 tabular-nums">
                {unreadCount} yeni
              </span>
            )}
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => void fetchMessages()}
          disabled={loading}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#2E5D68] hover:text-[#2E5D68] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Yenile
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-b border-slate-100 pb-3">
        {(
          [
            { id: 'all', label: `Tümü (${messages.length})` },
            { id: 'unread', label: `Okunmamış (${unreadCount})` },
            { id: 'read', label: `Okunmuş (${messages.length - unreadCount})` },
          ] as { id: InboxFilter; label: string }[]
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#2E5D68] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-700"
        >
          {error}
        </div>
      )}

      {loading && messages.length === 0 ? (
        <div className="mt-5 py-8 text-center text-sm text-slate-500">
          Mesajlar yükleniyor...
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-[#FAFDFE] px-4 py-8 text-center text-sm text-slate-500">
          {filter === 'all'
            ? 'Henüz gönderilmiş bir mesaj bulunmuyor.'
            : filter === 'unread'
            ? 'Okunmamış mesaj yok.'
            : 'Okunmuş mesaj yok.'}
        </div>
      ) : (
        <div className="mt-4 space-y-2.5">
          {filteredMessages.map((msg) => {
            const isExpanded = expandedId === msg.id;
            const isUnread = msg.status === 'unread';
            const isBusy = busyId === msg.id;
            const isConfirmingDelete = confirmDeleteId === msg.id;

            return (
              <div
                key={msg.id}
                className={`rounded-xl border transition-colors ${
                  isUnread
                    ? 'border-[#89B0B9] bg-[#F3F8F9]'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : msg.id)}
                  className="w-full px-4 py-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-0.5 shrink-0 text-[#2E5D68]">
                      {isUnread ? (
                        <Mail className="w-4 h-4" />
                      ) : (
                        <MailOpen className="w-4 h-4 text-slate-400" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm truncate ${
                            isUnread
                              ? 'font-bold text-[#1C3B42]'
                              : 'font-semibold text-slate-700'
                          }`}
                        >
                          {msg.fullName}
                        </span>
                        {isUnread && (
                          <span className="text-[11px] font-bold text-[#2E5D68]">
                            Okunmadı
                          </span>
                        )}
                      </div>
                      {!isExpanded && (
                        <p className="mt-0.5 text-xs sm:text-sm text-slate-600 line-clamp-1">
                          {msg.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] sm:text-xs text-slate-400 tabular-nums">
                    {formatMessageDate(msg.createdAt)}
                  </span>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-200/70 space-y-3">
                    <p className="text-sm text-slate-800 whitespace-pre-wrap break-words leading-relaxed">
                      {msg.message}
                    </p>

                    <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleStatus(msg)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#2E5D68] hover:text-[#2E5D68] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        {isUnread ? 'Okundu İşaretle' : 'Okunmadı Yap'}
                      </button>

                      {isConfirmingDelete ? (
                        <div className="inline-flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-rose-700">
                            Silinsin mi?
                          </span>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleDelete(msg.id)}
                            className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
                          >
                            Sil
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            Vazgeç
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(msg.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Sil
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
