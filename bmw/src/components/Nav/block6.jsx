import React from 'react'

export const Block6 = () => {
    return (
        /* - h-auto: Important for mobile so the content can grow vertically.
           - grid-cols-1: Stacks image and text on phone.
           - md:grid-cols-[.6fr_.4fr]: Returns to side-by-side on tablets/laptops.
        */
        <div className='min-h-[400px] md:h-[600px] w-full grid grid-cols-1 md:grid-cols-[.6fr_.4fr] bg-white gap-4 md:gap-2 px-6 py-10 md:p-0'>
            
            {/* Image Container */}
            <div className='flex justify-center items-center'>
                <figure className='h-auto w-full md:w-[80%] overflow-hidden rounded-lg'>
                    <img 
                        className='w-full h-full object-cover transform hover:scale-105 transition-transform duration-700' 
                        src="https://bmw.scene7.com/is/image/BMW/5series-specialoffers:3to2?fmt=webp&wid=2560&hei=1707" 
                        alt="BMW Special Offers" 
                    />
                </figure>
            </div>

            {/* Text Container */}
            <div className='flex justify-start items-center'>
                <section className='font-light max-w-md'>
                    {/* Responsive text size: 2xl on phone, 4xl on desktop */}
                    <h2 className='text-2xl md:text-4xl text-gray-900 mb-4'>
                        BMW Special Offers.
                    </h2>
                    
                    <p className='text-base md:text-xl text-gray-600 leading-relaxed'>
                        Monthly EMI starting from ₹29,999/Month*. Check out similar BMW finance offers available across the BMW range.
                    </p>
                    
                    {/* Link with hover effect */}
                    <div className='flex items-center gap-2 mt-6 group cursor-pointer'>
                        <p className='text-sm font-bold uppercase tracking-widest group-hover:text-blue-600 transition-colors'>
                            Know more
                        </p>
                        <img 
                            className='h-4 w-4 transform group-hover:translate-x-1 transition-transform' 
                            src="./arrow.svg" 
                            alt="" 
                        />
                    </div>
                </section>
            </div>
        </div>
    )
}