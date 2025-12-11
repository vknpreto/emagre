import React from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { motion } from 'framer-motion';
import sleepingImage from '../../assets/sleeping_peaceful.png';

const Step9_Education = () => {
    const { nextStep } = useFunnel();

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full overflow-y-auto">
            <div className="flex-1 flex flex-col items-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center uppercase tracking-wide">
                    CÓMO FUNCIONA EL <br />
                    <span className="text-neon-green">AGUA QUEMA GRASA</span>
                </h2>

                {/* Transformation Image */}
                <div className="relative w-full max-w-sm aspect-[9/16] bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-neon-green mb-6">
                    <img
                        src={sleepingImage}
                        alt="Durmiendo y Quemando Grasa"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

                    {/* Overlay Text */}
                    <div className="absolute top-10 left-0 right-0 flex justify-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-red-600 text-gray-900 font-black text-xl px-4 py-2 rounded transform rotate-2 shadow-lg"
                        >
                            ESTO ES INCREÍBLE
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-2xl mb-8 border-2 border-neon-green shadow-[0_0_20px_rgba(57,255,20,0.2)] relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-neon-green/20 blur-2xl rounded-full -mr-10 -mt-10"></div>

                    <p className="text-lg text-white font-medium leading-relaxed text-center">
                        "¡El <span className="text-neon-green font-black">Agua Quema Grasa</span> actúa <span className="bg-white/10 px-1 rounded font-bold text-white">mientras duermes</span>, derritiendo la grasa profunda de forma acelerada!"
                    </p>
                </motion.div>

                <button
                    onClick={nextStep}
                    className="btn-primary w-full mt-auto"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default Step9_Education;

