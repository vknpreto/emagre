import React, { useState, useEffect } from 'react';
import { useFunnel } from '../../context/FunnelContext';

const Step21_SalesPage = () => {
    const { answers, nextStep } = useFunnel();
    const [isUnmuted, setIsUnmuted] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const name = answers.name || "Tú";

    // Track VSL view and show button after 10 seconds
    useEffect(() => {
        // Preload YouTube iframe resources
        const preloadLink = document.createElement('link');
        preloadLink.rel = 'preload';
        preloadLink.as = 'iframe';
        preloadLink.href = 'https://www.youtube.com/embed/AbpNWKUyANo';
        document.head.appendChild(preloadLink);

        // Show button after 10 seconds
        const timer = setTimeout(() => {
            setShowButton(true);
        }, 10000);

        return () => {
            document.head.removeChild(preloadLink);
            clearTimeout(timer);
        };
    }, [name]);

    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="max-w-md mx-auto px-4 py-4">
                <h1 className="text-2xl font-black text-center text-gray-900 mb-1 uppercase leading-tight">
                    🔥 TU <span className="text-neon-green">RECETA SECRETA</span> ESTÁ LISTA
                </h1>

                <p className="text-center text-sm text-gray-700 font-bold mb-3">
                    Mira el video AHORA para desbloquear tu protocolo personalizado 👇
                </p>

                {/* VSL Section */}
                <div className="relative w-full aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border-2 border-neon-green/50 mb-4">
                    <div className="w-full h-full scale-[1.35] origin-center">
                        <iframe
                            src={`https://www.youtube.com/embed/AbpNWKUyANo?autoplay=1&controls=0&modestbranding=1&rel=0&iv_load_policy=3&fs=0&disablekb=1&showinfo=0&playsinline=1${!isUnmuted ? '&mute=1' : ''}`}
                            className={`w-full h-full object-cover ${!isUnmuted ? 'pointer-events-none' : ''}`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title="VSL"
                        ></iframe>
                    </div>

                    {!isUnmuted && (
                        <div
                            className="absolute inset-0 flex items-center justify-center z-20 bg-black/20 cursor-pointer"
                            onClick={() => setIsUnmuted(true)}
                        >
                            <button
                                className="bg-neon-green text-black font-black py-4 px-8 rounded-full text-base animate-pulse hover:scale-105 transition-transform shadow-[0_0_20px_rgba(57,255,20,0.6)] flex items-center gap-2 pointer-events-none"
                            >
                                <span>🔊</span> ACTIVAR SONIDO
                            </button>
                        </div>
                    )}
                </div>

                {/* CTA Primary - Shows after 10 seconds */}
                {showButton && (
                    <button
                        onClick={nextStep}
                        className="btn-primary w-full text-lg py-4 rounded-xl mb-3 animate-bounce font-black shadow-[0_15px_40px_rgba(57,255,20,0.6)] border-b-4 border-[#2ea012] active:border-b-0 active:translate-y-1 transition-all"
                    >
                        🔥 QUIERO LA RECETA SECRETA AHORA ➤
                    </button>
                )}
            </div>
        </div>
    );
};

export default Step21_SalesPage;
