import React from 'react'

export const Block5 = () => {
    return (
        /* Changed h-130 to responsive height */
        <div className='h-[500px] md:h-[600px] w-full'>
            <div className='relative flex items-end h-full w-full bg-cover bg-center 
                bg-[url(https://bmw.scene7.com/is/image/BMW/3000x3000_1-1:3to1?fmt=webp&wid=2560&hei=853)]'>
                
                {/* 1. Mobile-friendly Gradient Overlay (replaces the 20rem inset shadow) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/70 md:to-transparent"></div>

                {/* 2. Content Container: Centered on mobile, Left-aligned on desktop */}
                <div className='relative z-10 w-full px-6 pb-10 md:pl-20 md:pb-20'>
                    <div className='flex flex-col text-white max-w-2xl'>
                        <p className='text-lg md:text-2xl leading-none font-light'>THE</p>
                        
                        {/* 3. Scaled Text: 80px for phones, 200px for laptops */}
                        <p className='text-[80px] sm:text-[120px] md:text-[200px] leading-none tracking-wider font-thin -ml-1 md:-ml-4'>
                            iX1
                        </p>
                        
                        <p className='text-lg md:text-2xl tracking-[0.2em] font-light mt-2'>
                            LONG WHEELBASE
                        </p>
                        
                        <p className='text-sm md:text-xl tracking-wider font-thin mt-1 opacity-80'>
                            DOMINATE EVERYDAY. YOUR WAY.
                        </p>
                        
                        {/* 4. Responsive Button */}
                        <button className='h-12 md:h-14 mt-8 w-full md:w-80 rounded-sm border border-white 
                            flex justify-center items-center hover:bg-white hover:text-black transition-all duration-300 font-bold tracking-widest text-xs md:text-sm uppercase'>
                            Discover Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}