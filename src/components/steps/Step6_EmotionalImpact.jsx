import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Evito tomar fotos porque me da vergüenza", emoji: "📸", value: "fotos" },
    { label: "Mi pareja ya no me mira con deseo como antes", emoji: "💔", value: "parceiro" },
    { label: "Evito encuentros sociales porque no me siento bien conmigo misma", emoji: "😔", value: "social" },
    { label: "Ninguna de las opciones", emoji: "👋🏻", value: "nenhuma" }
];

const Step6_EmotionalImpact = () => {
    const { nextStep, updateAnswer, answers } = useFunnel();
    const [selected, setSelected] = useState(null);
    const name = answers.name || "amiga";

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('emotionalImpact', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-white to-red-50 px-6 py-3 max-w-md mx-auto w-full">
            <ProgressBar progress={30} />

            <div className="flex-1 flex flex-col justify-start pt-4">
                <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-[10px] font-black mb-3 text-center animate-pulse shadow-lg w-fit mx-auto">
                    💔 CONFIDENCIAL
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-1 leading-tight text-center">
                    {name}, ¿cómo impacta tu peso en <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">tu vida?</span> 💔
                </h2>
                <p className="text-gray-700 text-xs mb-4 font-bold text-center">Sé sincera, esto queda entre nosotras 🔒</p>

                <div className="flex flex-col gap-2.5">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-3 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 text-left group relative overflow-hidden
                                ${selected === option.value
                                    ? 'bg-gradient-to-r from-neon-green to-green-400 border-neon-green text-black scale-105 shadow-[0_0_20px_rgba(57,255,20,0.6)]'
                                    : 'bg-white border-gray-300 text-gray-900 hover:border-red-400 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] active:scale-95 hover:scale-[1.02]'
                                }
                            `}
                        >
                            {selected !== option.value && (
                                <div className="absolute inset-0 bg-gradient-to-r from-red-400/0 via-red-400/10 to-red-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            )}
                            <span className="text-2xl relative z-10">{option.emoji}</span>
                            <span className="font-bold text-sm relative z-10">{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step6_EmotionalImpact;
