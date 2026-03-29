import React from 'react'

export const Block7 = () => {
    return (
        <div className='min-h-screen w-full bg-gray-100'>
            <div className='min-h-25 w-full border-b border-gray-400'>
                <header className='max-w-[80%] m-auto min-h-25 gap-5 flex items-center'>
                    <figure className='h-15 w-15 rounded-full overflow-hidden'>
                        <img className='w-full h-full object-cover' src="https://i.pinimg.com/736x/ce/26/ac/ce26ac2af7eb72b4ea31e7d174261024.jpg" alt="BMW Logo" />
                    </figure>
                    <section className='flex gap-2 items-center'>
                        <p>Stay up to date with the latest news from BMW.</p>
                        <div className='flex items-center gap-1 group cursor-pointer'>
                            <a href="https://open.bmwgroup.com/bmw.html" className='hover:text-blue-600 font-bold  underline-offset-4'>Sign up</a>
                            <span className='text-blue-600'>→</span>
                        </div>
                    </section>
                </header>
            </div>

            <div className='p-10 flex flex-wrap justify-center gap-10'>
                {/* Now passing both a title and the items string */}
                <Links title="Contact & Info" items="Customer support,Online Genius (FAQ),Accident Support,Request for Offer" />
                <Links title="Assistance & Services" items="Book a Service Appointment,MY BMW App,Connected Drive,Warranties" />
                <Links title="Models" items="BMW X series,BMW 7 series,BMW 5 series,BMW 3 series,BMW 2 series,BMW M series,BMW Protection Vehicles,GKL Cars" />
            </div>
            <div className='p-10 flex flex-wrap justify-center gap-10'>
                {/* Now passing both a title and the items string */}
                <Links title="Experience BMW" items="About us,BMW careers,BMW.com,BMW Group,BMW Chennai Plant" />
                <Links title="Choose and but" items="Build your Own,New Cars Search,BMW Financial Services,Finance & Leasing,BMW Offers,Book a Test Drive" />
                <Links title="BMW Electric cars" items="BMW Electric Vehicles" />
            </div>
        </div>
    )
}

// Fixed: Destructured { items, title } from the props object
const Links = ({ items, title }) => {
    // Check if items exists before splitting to avoid crashes
    const ar = items ? items.split(',') : [];

    return (
        <div className="p-6 w-80 rounded-lg">
            <h3 className="text-lg font-bold mb-6 text-gray-800 uppercase tracking-wider">
                {title}
            </h3>
            <ul className="list-none p-0 m-0 space-y-4">
                {ar.map((item, index) => (
                    <li
                        key={index}
                        className="text-gray-500 hover:text-blue-600 cursor-pointer transition-colors duration-200 border-b border-gray-200 pb-3 last:border-0"
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}





