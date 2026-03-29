import React from 'react'

export const Block4 = () => {
  return (
    /* Changed h-130 to h-[500px] or h-[70vh] for better mobile scaling */
    <div className='h-[500px] md:h-[600px] w-full'>
      {/* 1. Removed the fixed '20rem' inset shadow (it blocks the whole screen on mobile).
          2. Added a mobile-friendly gradient overlay.
      */}
      <div className='relative flex items-end h-full w-full bg-cover bg-center 
        bg-[url(https://bmw.scene7.com/is/image/BMW/GKL_Web_Banner_3000_3000_new:3to1?fmt=webp&wid=2560&hei=853)]'>
        
        {/* Modern Overlay: Darker on mobile, fades to the right on desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/70 md:to-transparent"></div>

        {/* Content Container */}
        <div className='relative z-10 w-full px-6 pb-12 md:pl-20 md:pb-20'>
          <div className='flex flex-col text-white max-w-2xl'>
            
            {/* Font scaling: text-2xl on phone, text-4xl on laptop */}
            <p className='text-2xl md:text-4xl tracking-wider font-thin uppercase'>
              Luxury, Fast, Forward
            </p>
            
            <p className='text-lg md:text-2xl tracking-[0.2em] font-light mt-2'>
              THE BMW 7 RANGE
            </p>
            
            {/* Button: Full width on mobile, fixed width on desktop */}
            <button className='h-12 md:h-14 mt-8 w-full md:w-80 rounded-sm border border-white 
              flex justify-center items-center hover:bg-white hover:text-black transition-all duration-300 font-bold tracking-widest text-xs md:text-sm'>
              DISCOVER NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}