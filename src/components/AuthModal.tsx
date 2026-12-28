import { useState } from 'react';
import { BookOpen, CheckCircle2, FileDown, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  open: boolean;
  reasonText?: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AuthModal({ open, reasonText, onClose, onSuccess }: AuthModalProps) {
  const { signInWithGoogle, authError, clearAuthError } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    clearAuthError();
    const ok = await signInWithGoogle();
    setSubmitting(false);
    if (ok) {
      onSuccess?.();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-lg p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>

        <h2
          id="auth-modal-title"
          className="font-display text-2xl font-bold text-slate-900 pr-8"
        >
          İzzet Hoca’ya Katıl
        </h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {reasonText ||
            '2. sınıftan 12. sınıfa tüm interaktif ünite derslerini çözmek ve ilerlemeni kaydetmek için Google hesabınla giriş yap.'}
        </p>

        <ul className="mt-5 space-y-2.5 text-sm text-slate-700 border-t border-slate-100 pt-5">
          <li className="flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#0B5D6B] mt-0.5 shrink-0" />
            <span>Görsel, dinleme, okuma, yazma ve diyalog aşamaları</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#047857] mt-0.5 shrink-0" />
            <span>Tamamlanan ünitelerin ve puanların otomatik kaydı</span>
          </li>
          <li className="flex items-start gap-2.5">
            <FileDown className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
            <span>Çalışma kağıtları ve yazılı PDF’leri üyeliksiz açıktır</span>
          </li>
        </ul>

        {authError && (
          <div className="mt-4 p-3 rounded-lg bg-[#FEF2F2] text-[#B91C1C] text-xs font-medium">
            {authError}
          </div>
        )}

        <button
          type="button"
          disabled={submitting}
          onClick={handleGoogleLogin}
          className="mt-6 w-full py-3 px-4 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting ? 'Giriş yapılıyor…' : 'Google ile Ücretsiz Devam Et'}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="mt-3 w-full py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          Şimdilik üyeliksiz materyallere bak
        </button>
      </div>
    </div>
  );
}
