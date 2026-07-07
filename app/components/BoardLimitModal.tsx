import { Info } from 'lucide-react'; // Ikonkani import qilamiz

interface BoardLimitModalProps {
  open: boolean;
  onClose: () => void;
}

export default function BoardLimitModal({ open, onClose }: BoardLimitModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
      {/* Orqa fon bosilganda modal yopilishi uchun */}
      <div className="absolute inset-0" onClick={onClose} />
      
      {/* Modal Kontenti */}
      <div className="relative z-10 w-full max-w-[340px] rounded-[24px] bg-white p-6 shadow-xl flex flex-col items-center text-center">
        
        {/* Lucide Info Ikonkasi */}
        <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
          <Info className="w-6 h-6 text-indigo-600" strokeWidth={2} />
        </div>

        {/* Sarlavha */}
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
          Limit Reached
        </h3>

        {/* Tavsif matni */}
        <p className="mt-2 text-[14px] leading-relaxed text-slate-500 font-normal px-2">
          You've reached the maximum of 2 boards allowed on the free plan. Upgrade to create more or manage your existing boards.
        </p>

        {/* "Got it" Tugmasi */}
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-3 px-4 rounded-xl bg-indigo-600 text-white font-medium text-sm transition hover:bg-indigo-700 active:scale-[0.98]"
        >
          Got it
        </button>
        
      </div>
    </div>
  );
}