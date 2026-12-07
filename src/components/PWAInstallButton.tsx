import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } =
    usePWAInstall();
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const installShareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?instalar=1`
      : '/?instalar=1';
  const shareText =
    'Instale o aplicativo INDICA ARACATI no seu celular e encontre profissionais recomendados em Aracati-CE:';

  // Auto-open app installer when a recipient opens the shared ?instalar=1 link
  useEffect(() => {
    if (typeof window === 'undefined' || isInstalled) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('instalar') === '1') {
      setShowInstallGuide(true);
      try {
        window.history.replaceState({}, '', window.location.pathname);
      } catch {
        // Ignore history restriction
      }
    }
  }, [isInstalled]);

  const handleShareClick = async () => {
    setCopied(false);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Instalar INDICA ARACATI',
          text: shareText,
          url: installShareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          return;
        }
        // Fallback modal when Web Share API is unavailable or blocked
      }
    }
    setShowShareModal(true);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(installShareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `${shareText} ${installShareUrl}`
  )}`;

  return (
    <>
      <button
        id="btn-pwa-share"
        type="button"
        onClick={handleShareClick}
        aria-label="Compartilhar"
        title="Compartilhar"
        className="w-8 h-8 rounded-full bg-orange-700/20 hover:bg-orange-800/30 text-white transition-all cursor-pointer flex items-center justify-center shrink-0"
      >
        <Share2 className="w-4 h-4 shrink-0" />
      </button>

      {showInstallGuide && (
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
                onClick={() => setShowInstallGuide(false)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400 cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isInstallable ? (
              <div className="space-y-3 text-[13px] text-gray-700 leading-relaxed">
                <p>
                  Toque no botão abaixo para instalar o aplicativo{' '}
                  <strong>INDICA ARACATI</strong> direto no seu celular:
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    const accepted = await install();
                    if (accepted) {
                      setShowInstallGuide(false);
                    }
                  }}
                  className="w-full rounded-lg bg-[#FF6B00] hover:bg-orange-600 py-2.5 px-3 text-[13px] font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Instalar Aplicativo Agora</span>
                </button>
              </div>
            ) : isIOS ? (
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
                  href={installShareUrl}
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
              onClick={() => setShowInstallGuide(false)}
              className="mt-4 w-full rounded-lg bg-gray-100 hover:bg-gray-200 py-2.5 text-[13px] font-bold text-gray-800 cursor-pointer transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl border-t-4 border-[#FF6B00]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[16px] font-bold text-gray-900">
                Enviar instalador do app
              </h3>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400 cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[12.5px] text-gray-600 leading-relaxed mb-3">
              Quem abrir este link receberá o instalador do{' '}
              <strong>INDICA ARACATI</strong> para instalar no aparelho:
            </p>

            <div className="space-y-2">
              <a
                href={whatsappShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-lg bg-[#25D366] hover:bg-green-600 py-2.5 px-3 text-[13px] font-bold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Enviar pelo WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full rounded-lg border border-orange-200 bg-orange-50 hover:bg-orange-100 py-2.5 px-3 text-[13px] font-bold text-[#CC5200] flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0 text-green-600" />
                    <span className="text-green-700">Link copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>Copiar link de instalação</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowShareModal(false)}
              className="mt-3 w-full rounded-lg bg-gray-100 hover:bg-gray-200 py-2 text-[12.5px] font-bold text-gray-800 cursor-pointer transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
};
