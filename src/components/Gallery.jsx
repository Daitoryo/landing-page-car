import { useState, useEffect } from 'react';
import nissanGtr from '../assets/gtrolive2.jpg'
import gtrSeats from '../assets/gtr-seats.jpg'
import gtrSteer from '../assets/gtr-steer.jpg'
import gtrWheel from '../assets/gtr-wheel.jpg'

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        if (!selectedImage) return;

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setSelectedImage(null);
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedImage]);

    return (

        <section id="gallery" className="bg-neutral-700 py-20 px-[5%]">
             <div className="max-w-6xl mx-auto mb-12">
                <h2 className="font-serif text-3xl md:text-4xl font-bold italic text-neutral-200 tracking-tight">
                    Gallery
                </h2>
                <div className="w-16 h-1 bg-red-600 mt-4"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {/* 1 foto landscape, melebar penuh 3 kolom */}
                <div className="sm:col-span-3 overflow-hidden rounded-lg shadow-md">
                    <img
                        src={nissanGtr}
                        alt="Nissan GT-R"
                        onClick={() => setSelectedImage(nissanGtr)}
                        className="w-full h-80 md:h-[28rem] object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                    />
                </div>

                {/* 3 foto portrait, masing-masing 1 kolom */}
                <div className="overflow-hidden rounded-lg shadow-md">
                    <img
                        src={gtrSteer}
                        alt="GT-R Engine"
                        onClick={() => setSelectedImage(gtrSteer)}
                        className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                    />
                </div>
                <div className="overflow-hidden rounded-lg shadow-md">
                    <img
                        src={gtrWheel}
                        alt="GT-R Aerodynamic"
                        onClick={() => setSelectedImage(gtrWheel)}
                        className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                    />
                </div>
                <div className="overflow-hidden rounded-lg shadow-md">
                    <img
                        src={gtrSeats}
                        alt="Nissan GT-R Detail"
                        onClick={() => setSelectedImage(gtrSeats)}
                        className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                    />
                </div>
            </div>

            {/* Modal Pop-up hanya dirender jika selectedImage tidak null */}

            {selectedImage && (
                <div
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
                >
                    <img
                        src={selectedImage}
                        alt="Preview Image"
                        className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
                    />
                </div>
            )}
        </section>

    );

}