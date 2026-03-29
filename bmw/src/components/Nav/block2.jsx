import React from 'react'

export const Block2 = () => {
    return (
        <div className='min-h-96 bg-white w-full py-10 md:py-20 px-6'>
            <header className='flex justify-center items-center w-full mb-10'> 
                {/* Scaled text: text-2xl on phone, text-4xl on desktop */}
                <p className='tracking-wider text-2xl md:text-4xl text-gray-800 font-light'>
                    Find your BMW
                </p>
            </header>
            
            {/* THE FIX: 
                - flex-col: stack them on mobile
                - lg:flex-row: side-by-side on large screens
                - gap-12: smaller gap for mobile
                - lg:gap-20: larger gap for desktop (56 was too much!)
            */}
            <div className='flex flex-col lg:flex-row justify-center gap-12 lg:gap-20 items-center lg:items-start'>
                <Card img1="https://cdn-icons-png.freepik.com/512/7202/7202131.png?ga=GA1.1.726125803.1767461817" text1="Find a new Car" text2="Search Now" />
                <Card img1="https://cdn-icons-png.freepik.com/512/6668/6668689.png?ga=GA1.1.726125803.1767461817" text1="Book a Test drive" text2="Request a test drive" />
                <Card img1="https://cdn-icons-png.freepik.com/512/3354/3354706.png?ga=GA1.1.726125803.1767461817" text1="Build your own" text2="configure and price" />
            </div>
        </div>
    )
}

const Card = ({ img1, text1, text2 }) => {
    return (
        <div className='flex flex-col items-center text-center max-w-[280px]'>
            <figure className='h-20 w-20 md:h-25 md:w-25'>
                <img src={img1} alt="icon" className="w-full grayscale brightness-50" />
            </figure>
            
            {/* THE FIX: 
                - removed whitespace-nowrap (it forces the page to be wide)
                - text-xl on mobile, text-2xl on desktop
            */}
            <p className="font-light text-gray-800 text-xl md:text-2xl mt-4 leading-tight">
                {text1}
            </p>
            
            <button className='w-full md:w-auto px-8 py-2 border border-gray-800 mt-6 hover:bg-gray-800 hover:text-white transition-all duration-300'>
                <span className="text-xs md:text-sm font-bold uppercase tracking-widest">{text2}</span>
            </button>
        </div>
    )
}