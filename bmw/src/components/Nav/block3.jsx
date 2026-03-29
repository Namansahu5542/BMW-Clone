import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

export const Get = () => {
    const videoRef = useRef(null);
    const videoSrc = "https://bmw.scene7.com/is/content/BMW/The+New+2GC_16x7-AVS.m3u8";

    useEffect(() => {
        const video = videoRef.current;
        if (Hls.isSupported()) {
            const hls = new Hls();
            hls.loadSource(videoSrc);
            hls.attachMedia(video);
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = videoSrc;
        }
    }, [videoSrc]);

    return (
        <div className="relative w-full overflow-hidden bg-black">
            {/* VIDEO: Changed aspect-16/7 to aspect-video on mobile for better visibility */}
            <video
                ref={videoRef}
                className="w-full h-full object-cover aspect-video md:aspect-[16/7] shadow-lg bg-gray-900"
                loop
                autoPlay
                muted
                playsInline
            />

            {/* OVERLAY: Changed ml-15 to responsive px and adjusted alignment */}
            <div className='absolute inset-0 z-10 flex items-end pb-10 md:pb-20 px-6 md:px-16 text-white bg-gradient-to-t from-black/60 to-transparent'>
                <div className="max-w-4xl"> 
                    <p className='text-sm md:text-2xl font-thin tracking-wider leading-none uppercase'>
                        The New
                    </p>
                    
                    {/* TEXT SIZE: 80px on mobile, 200px on large screens */}
                    <p className='text-[80px] md:text-[200px] font-thin -mt-2 md:-mt-5 leading-none'>
                        2
                    </p>
                    
                    <p className='text-lg md:text-3xl leading-none font-thin tracking-widest uppercase mb-4'>
                        Leaving Boring Behind
                    </p>
                    
                    <p className='text-xs md:text-xl font-light opacity-90 max-w-md'>
                        Drive your match at a special EMI of $29,999*
                    </p>
                    
                    {/* BUTTON: Responsive width and height */}
                    <button className='h-10 md:h-14 flex justify-center items-center mt-6 rounded-sm w-32 md:w-44 bg-blue-700 hover:bg-blue-800 transition-all font-bold text-xs md:text-sm uppercase tracking-widest'>
                        Skip Boring
                    </button>
                </div>
            </div>
        </div>
    );
};

