import React from 'react';
import { useFunnel } from '../../context/FunnelContext';
import heroImage from '../../assets/step1_hero_vitality.png';

const Step1_Intro = () => {
    const { nextStep } = useFunnel();

    return (
        <div className="min-h-[100dvh] bg-gradient-to-b from-white via-gray-50 to-white flex flex-col justify-start pt-8">
            <div className="max-w-md mx-auto px-6 py-2 w-full flex flex-col items-center">

                {/* Headline - ULTRA AGGRESSIVE WITH GRADIENT */}
                <h1 className="text-3xl font-black text-gray-900 leading-none mb-3 text-center uppercase tracking-tight">
                    LA <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-green-400 to-neon-green animate-pulse">RECETA SECRETA</span><br />
                    QUE DERRITE GRASA 🔥
                </h1>



                {/* Hero Image */}
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl mb-4 border-2 border-neon-green/30">
                    <img
                        src={heroImage}
                        alt="Transformación Real"
                        className="w-full h-full object-cover"
                    />
                    {/* Social Proof Badge */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-neon-green text-black px-3 py-1 rounded-full text-[10px] font-black shadow-lg animate-pulse">
                        ⭐ +12,847 MUJERES
                    </div>
                </div>

                {/* CTA - ULTRA CONVERSION FOCUSED WITH SHIMMER */}
                <button
                    onClick={nextStep}
                    className="btn-primary w-full text-lg py-4 rounded-xl font-black shadow-[0_10px_30px_rgba(57,255,20,0.5)] animate-pulse border-b-4 border-[#2ea012] active:border-b-0 active:translate-y-1 transition-all mb-2 relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <span className="relative z-10">🔥 QUIERO LA RECETA SECRETA ➤</span>
                </button>

                {/* Trust Elements */}
                <p className="text-center text-[9px] text-gray-500 font-medium leading-tight">
                    ✅ Test gratuito 30 seg • 🔒 100% Seguro • 💯 Personalizado
                </p>

            </div>
        </div>
    );
};

export default Step1_Intro;
