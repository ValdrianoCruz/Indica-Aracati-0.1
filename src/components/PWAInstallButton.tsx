import React, { useState } from 'react';
import { Download, ExternalLink, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <div className="flex justify-center w-full mb-2 shrink-0">
        <button
          id={isIOS ? 'btn-pwa-install-ios' : 'btn-pwa-install'}
          type="button"
          onClick={handleClick}
          className="w-full h-[34px] bg-orange-50 hover:bg-orange-100 border border-[#FF6B00]/40 text-[#CC5200] font-bold text-[12px] rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {isIOS ? (
            <Smartphone className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <Download className="w-3.5 h-3.5 shrink-0" />
          )}
          <span>
            {isIOS ? 'Instalar no iPhone / iPad' : 'Instalar App no Celular'}
          </span>
        </button>
      </div>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl border-t-4 border-[#FF6B00]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[16px] font-bold text-gray-900">
                {isIOS
                  ? 'Instalar no iPhone / iPad'
                  : 'Instalar INDICA ARACATI'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400 cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <p className="text-[13px] text-gray-700 leading-relaxed">
                1. Toque no botão <strong>Compartilhar</strong> na barra do
                Safari.
                <br />
                2. Role para baixo e toque em{' '}
                <strong>Adicionar à Tela de Início</strong>.
              </p>
            ) : isInIframe ? (
              <div className="space-y-3 text-[13px] text-gray-700 leading-relaxed">
                <p>
                  Você está vendo o app dentro de uma janela de pré-visualização.
                  Para instalar no Android, abra o app em uma aba própria no
                  Chrome:
                </p>
                <a
                  href={typeof window !== 'undefined' ? window.location.href : '/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-lg bg-[#FF6B00] hover:bg-orange-600 py-2.5 px-3 text-[13px] font-bold text-white flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>Abrir em nova aba para instalar</span>
                </a>
              </div>
            ) : (
              <p className="text-[13px] text-gray-700 leading-relaxed">
                1. No Chrome do celular, toque no menu <strong>⋮</strong> (três
                pontinhos) no canto superior direito.
                <br />
                2. Toque em <strong>Instalar aplicativo</strong> ou{' '}
                <strong>Adicionar à tela inicial</strong>.
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-4 w-full rounded-lg bg-gray-100 hover:bg-gray-200 py-2.5 text-[13px] font-bold text-gray-800 cursor-pointer transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
};
