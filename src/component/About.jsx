import React from 'react'
function About() {
    return (
        <div className='w-full mt-10 p-6 md:p-10 rounded-xl bg-[#0f0f10] [box-shadow:_0_10px_30px_rgb(0,0,0,0.6)]' data-aos="fade-up">
            <div className='flex items-center gap-3'>
                <span className='inline-block w-1.5 h-6 rounded bg-[#3452ff]'></span>
                <span className='text-white text-lg md:text-xl font-extrabold tracking-wide'>ABOUT ME</span>
            </div>
            <div className='mt-6 space-y-4'>
                <p className='text-sm md:text-base text-[#a3a6b0]'>I have acquired a comprehensive understanding of Full Stack Development, encompassing both front-end and back-end technologies. On the front-end, I’ve gained proficiency in HTML, CSS, JavaScript, and modern frameworks such as React, enabling me to create responsive, user-centric web interfaces.</p>
                <p className='text-sm md:text-base text-[#a3a6b0]'>On the back-end, I’ve developed strong skills in server-side technologies such as Node.js with Express.js, and worked with databases like MongoDB to ensure efficient data management and integration. I also have experience with RESTful APIs, GitHub for version control and collaboration, and cloud deployment platforms such as Render or Vercel.</p>
                <p className='text-sm md:text-base text-[#a3a6b0]'>A strong willingness to keep learning and a collaborative attitude focused on creating effective and improved solutions for real-world challenges.</p>
            </div>
            <div className='w-full mt-8 md:flex md:flex-wrap md:gap-3'>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Name: Devendrasinh Jadav</span>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Birthday: 25 April 2006</span>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Languages: Gujarati, Hindi, English</span>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Age: 21</span>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Nationality: Indian</span>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Address: Rajkot, Gujarat, India</span>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Phone: +91 9714016526</span>
                <span className='px-4 h-[36px] inline-flex items-center rounded-md bg-[#101014] border border-[#2a2a2a] text-xs md:text-sm text-[#c7c9d1] mr-2 mt-2'>Email: jadavdevendrasinh7@gmail.com</span>
            </div>
            <a href="/Madhav_Resume.pdf" target="_blank" rel="noopener noreferrer" className='inline-block mt-6 md:mt-8'>
                <button className='px-5 h-[42px] rounded-md bg-[#3452ff] text-white font-semibold hover:bg-[#2d46d9] focus:ring-4 focus:ring-[#3452ff]/30'>Download Resume</button>
            </a>
        </div>
    )
}

export default About
