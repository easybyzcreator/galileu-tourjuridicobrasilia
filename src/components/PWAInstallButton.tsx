import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share, PlusSquare, X, CheckCircle } from 'lucide-react';

const PWA_ICON_URL =
  'https://raw.githubusercontent.com/easybyzcreator/imagens/8a7890242a8d8be320ebb181a2cdbdc53086b479/pwa%20-%20jornada%20juridica%20-%20apresentacao.png';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showGeneralGuide, setShowGeneralGuide] = useState(false);

  if (isInstalled) {
    return (
      <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-emerald-400 bg-[#083904]/60 border border-[#244D3E] px-2.5 py-1 rounded-full">
        <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
        <span>App Instalado</span>
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        onClick={install}
        className="flex items-center gap-1.5 rounded-full bg-[#D4A52C] hover:bg-[#b88b1b] px-3 py-1 text-xs font-bold text-[#17382D] shadow-md transition-all cursor-pointer transform hover:scale-105 active:scale-95"
        title="Instalar Galileu - Jornada Jurídica 2027 como aplicativo"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Instalar App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-1.5 rounded-full bg-[#D4A52C]/20 hover:bg-[#D4A52C]/30 border border-[#D4A52C]/40 px-3 py-1 text-xs font-bold text-[#D4A52C] transition-colors cursor-pointer"
          title="Instalar no iPhone / iPad"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Instalar no iOS</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-150">
            <div className="w-full max-w-sm rounded-3xl bg-[#112920] border border-[#244D3E] p-6 text-white shadow-2xl relative">
              <button
                onClick={() => setShowIOSGuide(false)}
                className="absolute top-4 right-4 text-white/60 hover:text-white p-1 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={PWA_ICON_URL}
                  alt="Galileu - Jornada Jurídica 2027"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-2xl border border-[#D4A52C]/40 shadow-sm object-cover"
                />
                <div>
                  <h3 className="font-display text-base font-extrabold text-white">Galileu - Jornada Jurídica 2027</h3>
                  <p className="text-xs text-white/65">Instalação no iPhone / iPad</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-white/85 bg-[#0c1d16] p-4 rounded-2xl border border-[#244D3E]">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#D4A52C] text-[#17382D] font-extrabold flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                  <span>Toque no botão <strong className="text-white inline-flex items-center gap-1"><Share className="w-3.5 h-3.5 inline text-[#D4A52C]" /> Compartilhar</strong> no menu inferior do Safari.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#D4A52C] text-[#17382D] font-extrabold flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                  <span>Role a lista e selecione <strong className="text-white inline-flex items-center gap-1"><PlusSquare className="w-3.5 h-3.5 inline text-[#D4A52C]" /> Adicionar à Tela de Início</strong>.</span>
                </div>
              </div>

              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#083904] hover:bg-[#17382D] text-[#D4A52C] hover:text-white py-2.5 text-xs font-extrabold transition-colors cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowGeneralGuide(true)}
        className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#17382D] hover:bg-[#083904] border border-[#244D3E] px-3 py-1 text-xs font-bold text-white/80 hover:text-white transition-colors cursor-pointer"
        title="Instalar Galileu - Jornada Jurídica 2027"
      >
        <Download className="w-3.5 h-3.5 text-[#D4A52C]" />
        <span>Instalar App</span>
      </button>

      {showGeneralGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-3xl bg-[#112920] border border-[#244D3E] p-6 text-white shadow-2xl relative">
            <button
              onClick={() => setShowGeneralGuide(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white p-1 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <img 
                src={PWA_ICON_URL}
                alt="Galileu - Jornada Jurídica 2027"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-2xl border border-[#D4A52C]/40 shadow-sm object-cover"
              />
              <div>
                <h3 className="font-display text-base font-extrabold text-white">Galileu - Jornada Jurídica 2027</h3>
                <p className="text-xs text-white/65">Instalar Aplicativo</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-white/85 bg-[#0c1d16] p-4 rounded-2xl border border-[#244D3E]">
              <p>
                Para instalar o app <strong>Galileu - Jornada Jurídica 2027</strong>:
              </p>
              <ul className="list-disc pl-4 space-y-1 text-white/70">
                <li>No Chrome ou Edge, clique no ícone de instalar na barra de endereços (ao lado da estrela de favoritos).</li>
                <li>No celular, use o menu do navegador (três pontos) e selecione <strong>Adicionar à tela inicial</strong> ou <strong>Instalar aplicativo</strong>.</li>
              </ul>
            </div>

            <button
              onClick={() => setShowGeneralGuide(false)}
              className="mt-5 w-full rounded-xl bg-[#083904] hover:bg-[#17382D] text-[#D4A52C] hover:text-white py-2.5 text-xs font-extrabold transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
};
