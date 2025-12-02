import React from 'react'
import bewakoof from '/Bewakoof_Logo.svg'
import sugar from '/Sugar_white_logo.png'
import dashboard from '/Dashboard.png'
import calculator from '/Calculator.png'

function Project() {
    return (
        <div id='projects' className='w-full mt-10 p-6 md:p-10 rounded-xl bg-[#0f0f10] [box-shadow:_0_10px_30px_rgb(0,0,0,0.6)]' data-aos="fade-up">
            <div className='flex items-center gap-3'>
                <span className='inline-block w-1.5 h-6 rounded bg-[#3452ff]'></span>
                <span className='text-white text-lg md:text-xl font-extrabold tracking-wide'>PROJECTS</span>
            </div>

            <div className='mt-8 space-y-6'>
                {[{
                    logo: bewakoof,
                    title: 'Bewakoof Clone',
                    desc: [
                        'Built with React and Tailwind with auth: login, signup, logout.',
                        'Responsive UI, search, product list with filters, and single product page.',
                        'Wishlist and cart features for a complete flow.'
                    ],
                    link: 'https://bewakoof-website-seven.vercel.app/'
                },{
                    logo: sugar,
                    title: 'Sugar Cosmetics Clone',
                    desc: [
                        'React + Tailwind with full auth including account deletion.',
                        'Search, advanced filters, single product with color variants.',
                        'Wishlist and cart for seamless shopping.'
                    ],
                    link: 'https://sugar-cosmetics-website.vercel.app/'
                },{
                    logo: dashboard,
                    title: 'Admin Panel Dashboard',
                    desc: [
                        'Frontend in React/Tailwind with backend using MongoDB Atlas.',
                        'JWT-secured auth, profile dashboard, and task management (CRUD).'
                    ],
                    link: 'https://admin-panel-frontend-iota-nine.vercel.app/'
                },{
                    logo: calculator,
                    title: 'Calculator App',
                    desc: [
                        'HTML/CSS/JS calculator with clean UI and previous value memory.'
                    ],
                    link: 'https://calculatorappbymadhav.netlify.app/'
                }].map((p, idx) => (
                    <div key={idx} className='grid grid-cols-1 md:grid-cols-[160px_1fr] gap-5 border border-[#2a2a2a] rounded-xl bg-[#101014] p-5 md:p-6'>
                        <div className='flex items-center'>
                            <img src={p.logo} alt="Project" className='w-[120px] md:w-[140px] rounded-md bg-black/20 p-2' />
                        </div>
                        <div>
                            <p className='text-white font-bold text-lg md:text-xl tracking-wide'>{p.title}</p>
                            <ul className='mt-3 space-y-2'>
                                {p.desc.map((d, i) => (
                                    <li key={i} className='text-[#a3a6b0] text-sm md:text-base'>• {d}</li>
                                ))}
                            </ul>
                            <button onClick={() => window.open(p.link, '_blank')} className='mt-4 px-4 py-2 text-sm font-semibold rounded-md bg-[#0f0f10] border border-[#2a2a2a] hover:border-[#3a3a3a] text-[#c7c9d1]'>Visit Project</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Project
