import React from 'react';
import { Check, Star, ShieldCheck, Download } from 'lucide-react';

const Step23_ThankYou = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 pb-12">
            {/* Header */}
            <div className="bg-gradient-to-r from-neon-green to-[#2ea012] text-black text-center py-4 px-4 font-black text-lg shadow-md sticky top-0 z-30">
                🎉 ¡Felicidades! Compra Aprobada
            </div>

            <div className="max-w-md mx-auto px-4 py-8 text-center">

                <div className="mb-8 flex justify-center">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.3)] animate-bounce">
                        <Check size={48} className="text-green-600 stroke-[4px]" />
                    </div>
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase leading-tight">
                    ¡Tu acceso ha sido liberado!
                </h2>

                <p className="text-gray-700 font-medium mb-8 leading-relaxed">
                    Enviamos un correo electrónico con tus datos de acceso. Por favor, verifica tu bandeja de entrada (y spam).
                </p>

                <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-neon-green"></div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
                        <Download size={20} className="text-green-600" />
                        Tu PDF está en camino
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                        Enviamos el material a tu correo electrónico.
                    </p>
                    <p className="text-xs text-gray-500">
                        (Verifica también tu carpeta de Spam/Promociones)
                    </p>
                </div>

                <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-medium bg-gray-100 p-3 rounded-lg">
                    <div className="flex items-center gap-1">
                        <ShieldCheck size={14} className="text-green-600" />
                        Compra Segura
                    </div>
                    <div className="flex items-center gap-1">
                        <Star size={14} className="text-green-600" />
                        Garantía Activa
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step23_ThankYou;
