import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <div className="flex justify-center w-full mb-2 shrink-0">
        <button
          id="btn-pwa-install"
          type="button"
          onClick={install}
          className="w-full h-[34px] bg-orange-50 hover:bg-orange-100 border border-[#FF6B00]/40 text-[#CC5200] font-bold text-[12px] rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>Instalar App no Celular</span>
        </button>
      </div>
    );
  }

  if (isIOS) {
    return (
      <>
        <div className="flex justify-center w-full mb-2 shrink-0">
          <button
            id="btn-pwa-install-ios"
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="w-full h-[34px] bg-orange-50 hover:bg-orange-100 border border-[#FF6B00]/40 text-[#CC5200] font-bold text-[12px] rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 shrink-0" />
            <span>Instalar no iPhone / iPad</span>
          </button>
        </div>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl border-t-4 border-[#FF6B00]">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[16px] font-bold text-gray-900">
                  Instalar no iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-400 cursor-pointer"
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[13px] text-gray-700 leading-relaxed">
                1. Toque no botão <strong>Compartilhar</strong> na barra do Safari.
                <br />
                2. Role para baixo e toque em{' '}
                <strong>Adicionar à Tela de Início</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-lg bg-[#FF6B00] hover:bg-orange-600 py-2.5 text-[13px] font-bold text-white cursor-pointer transition-colors"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
