import React from 'react';
function Education() {
    return (
        <div className='w-full mt-10 p-6 md:p-10 rounded-xl bg-[#0f0f10] [box-shadow:_0_10px_30px_rgb(0,0,0,0.6)]' data-aos="fade-up">
            <div className='flex items-center gap-3'>
                <span className='inline-block w-1.5 h-6 rounded bg-[#3452ff]'></span>
                <span className='text-white text-lg md:text-xl font-extrabold tracking-wide'>EDUCATION</span>
            </div>

            <div className='mt-8 space-y-6'>
                {[{
                    org: 'RED & WHITE SKILL EDUCATION',
                    time: '( 2024 - 2025 )',
                    role: 'Full Stack Web Development (MERN Stack)'
                },{
                    org: 'Saurashtra University',
                    time: '( 2023 - 2026 )',
                    role: 'B.C.A. (Bachelor of Computer Application'
                },{
                    org: 'Virani High School',
                    time: '( 2021 - 2023 )',
                    role: 'Higher Secondary Certificate'
                },].map((item, idx) => (
                    <div key={idx} className='relative border border-[#2a2a2a] rounded-xl bg-[#101014] p-5 md:p-6'>
                        <div className='absolute -left-[1px] top-5 w-1 h-6 bg-gradient-to-b from-[#3452ff] to-[#7b8cff] rounded-r'></div>
                        <p className='text-[#c7c9d1] font-bold'>{item.org}</p>
                        <p className='text-[#9aa0ad] text-sm mt-1'>{item.time}</p>
                        <p className='text-white text-lg tracking-wide mt-3 md:text-xl'>{item.role}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Education
