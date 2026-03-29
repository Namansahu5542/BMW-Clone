import React from 'react'

export const Navbar = () => {
  return (
    // min-h-screen ensures it fills the view. Changed bg-center to bg-right on mobile so the car is visible.
    <div className='overflow-x-hidden relative w-full min-h-screen bg-white bg-[url(https://bmw.scene7.com/is/image/BMW/index-banner-v4:16to7?fmt=webp&wid=2560&hei=1120)] bg-cover bg-right md:bg-center flex flex-col'>

      {/* HEADER: Added px-4 for mobile breathing room */}
      <header className='flex w-full md:w-[90%] mx-auto justify-between items-center p-4 md:py-6'>
        
        <div className="flex items-center gap-4 md:gap-8">
          <figure className="h-10 w-10 md:h-15 md:w-15 shrink-0">
            <img className='rounded-full' src="https://i.pinimg.com/736x/c7/a8/dd/c7a8ddb4755af10a89035040f6b3bdcd.jpg" alt="Logo" />
          </figure>
          
          {/* NAVIGATION: Hidden on mobile, shown on md (Tablets/Laptops) */}
          <nav className='hidden md:flex gap-6 text-white font-medium text-sm lg:text-base cursor-pointer'>
            <p className="hover:opacity-70">All Models</p>
            <p className="hover:opacity-70">Models</p>
            <p className="hover:opacity-70">Visit Online Shop</p>
            <p className="hover:opacity-70">More BMW</p>
          </nav>
        </div>

        {/* ICONS: Hidden on mobile to save space, or could be moved to a burger menu */}
        <div className='hidden sm:flex items-center gap-6'>
          {/* Using text-white for icons if they are SVGs, otherwise img is fine */}
          <img className="w-5 h-5 invert" src="public/user.svg" alt="" />
          <img className="w-5 h-5 invert" src="public/trolley.svg" alt="" />
          <img className="w-5 h-5 invert" src="public/heart.svg" alt="" />
          <img className="w-5 h-5 invert" src="public/location.svg" alt="" />
        </div>

        {/* MOBILE MENU BUTTON: Only shows on small screens */}
        <button className="md:hidden text-white text-2xl">☰</button>
      </header>

      <div className='w-[90%] mx-auto h-px bg-white/30'></div>

      {/* HERO CONTENT: Centered on mobile, Left-aligned on desktop */}
      <aside className='flex-1 flex flex-col justify-center px-6 md:px-20 text-white'>
        <div className='tracking-widest text-xs md:text-sm mb-2'>
          THE NEW
        </div>

        {/* TEXT SIZE: Scales from 80px on mobile to 200px on large screens */}
        <div className='text-[80px] sm:text-[120px] md:text-[180px] lg:text-[250px] leading-[0.8] font-thin -ml-1 md:-ml-4'>
          X3
        </div>

        <div className='text-sm md:text-xl mt-6 opacity-90'>
          Price starting at ₹74,50,000*
        </div>
        
        <div className='mt-8'>
          <button className='bg-blue-600 hover:bg-blue-700 transition-colors px-10 py-3 text-xs md:text-sm font-bold tracking-widest rounded-sm'>
            KNOW MORE
          </button>
        </div>
      </aside>

    </div>
  )
}