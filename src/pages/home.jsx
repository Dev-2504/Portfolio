import React, { useEffect, useState } from 'react'
import Pointer from '../component/Pointer'
import RippleLoader from '../component/Loader'
import Headline from '../component/Headline'
import ProfileImage from '/Dev.jpeg'
import UserImage from '/User_Image.png'
import About from '../component/About'
import Education from '../component/Education'
import Skills from '../component/Skills'
import Project from '../component/Project'
import Contact from '../component/Contact'
import Footer from '../component/Footer'

function Home() {

	// Background Animation 
	const clip1 = React.useRef(null)
	const clip2 = React.useRef(null)
	const contentRef = React.useRef(null)

	React.useEffect(() => {
		const id = setTimeout(() => {
			if (clip1.current) clip1.current.style.left = '0'
			if (clip2.current) clip2.current.style.right = '0'
		}, 0);
		return () => clearTimeout(id);
	}, [])

	// Scrolling Animation 
	let [scrolled, setScrolled] = useState(false)
	const [innerScrollable, setInnerScrollable] = useState(false)
	const [showScrollTop, setShowScrollTop] = useState(false)

	useEffect(() => {
		let rafId = 0
		const handleAnyScroll = () => {
			if (rafId) return
			rafId = requestAnimationFrame(() => {
				const winY = window.scrollY || 0
				const paneY = contentRef.current ? contentRef.current.scrollTop : 0
				const y = Math.max(winY, paneY)
				setScrolled(y > 0)
				setShowScrollTop(y > 300)

				// Mobile: lock inner scroll until pane touches top of viewport
				const isMobile = window.innerWidth < 768
				if (isMobile && contentRef.current) {
					const top = contentRef.current.getBoundingClientRect().top
					setInnerScrollable(top <= 0)
				} else {
					setInnerScrollable(true)
				}
				rafId = 0
			})
		}

		window.addEventListener('scroll', handleAnyScroll, { passive: true })
		const pane = contentRef.current
		if (pane) pane.addEventListener('scroll', handleAnyScroll, { passive: true })

		// initialize on mount
		handleAnyScroll()

		const handleResize = () => handleAnyScroll()
		window.addEventListener('resize', handleResize)

		return () => {
			window.removeEventListener('scroll', handleAnyScroll)
			window.removeEventListener('resize', handleResize)
			const p = contentRef.current
			if (p) p.removeEventListener('scroll', handleAnyScroll)
			if (rafId) cancelAnimationFrame(rafId)
		}
	}, [])

	const handleScrollToTop = () => {
		try {
			// Scroll both window and pane to top gracefully
			if (contentRef.current) contentRef.current.scrollTo({ top: 0, behavior: 'smooth' })
			window.scrollTo({ top: 0, behavior: 'smooth' })
		} catch (e) {
			if (contentRef.current) contentRef.current.scrollTop = 0
			window.scrollTo(0, 0)
		}
	}

	return (
		<>
			<Pointer />
			<RippleLoader />
			<div className='w-full h-screen bg-[#151515] fixed top-0 z-[-1]'>
				<div className='w-[30%] h-full absolute left-[-30%] bg-[#304BEA] [clip-path:_polygon(100%_0,_80%_50%,_100%_100%,_0_100%,_0_0)] duration-2000' ref={clip1}></div>
				<div className='w-[30%] h-full absolute right-[-30%] bg-black [clip-path:_polygon(20%_0,_100%_0,_100%_50%,_100%_100%,_20%_100%,_0_50%)] duration-2000' ref={clip2}></div>
			</div>

			{/* Main Content Div */}
			<div className='w-full md:h-screen md:p-15'>
				<div className={`w-full flex flex-col gap-5 duration-500 md:p-0 md:h-full md:flex-row md:justify-between ${scrolled ? 'p-0' : 'p-3'}`}>
					{/* Profile Div - Modern Card */}
					<div className={`w-full bg-[#0f0f10] [box-shadow:_0_10px_30px_rgb(0,0,0,0.6)] p-8 sticky top-0 md:p-10 md:max-h-screen md:overflow-auto md:w-[33%] ${scrolled ? 'rounded-bl-xl rounded-br-xl' : 'rounded-xl'}`} data-aos="fade-up">
						<div className='flex flex-col items-center md:items-start'>
							<div className='relative p-[2px] rounded-full bg-gradient-to-br from-[#3452FF] via-[#7b8cff] to-transparent'>
								<div className='w-[100px] h-[100px] md:w-[160px] md:h-[160px] rounded-full overflow-hidden bg-black'>
									<img src={ProfileImage} alt="Dev Hadav" className='w-full h-full object-cover' style={{ objectPosition: 'center 15%' }} />
								</div>
								<span className='absolute -bottom-2 right-2 bg-[#111] text-xs text-[#c7c9d1] px-2 py-1 rounded-full border border-[#2a2a2a]'>Available</span>
							</div>

							<div className='mt-5 w-full'>
								<p className='text-2xl md:text-4xl font-extrabold tracking-tight text-white'>Devendrasinh <span className='text-[#cfd2ff]'>Jadav</span></p>
								<div className='mt-2 inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#101014] px-3 py-1'>
									<span className='w-1.5 h-1.5 rounded-full bg-[#3452FF]'></span>
									<span className='text-xs text-[#c7c9d1] tracking-wider'>Full‑Stack Developer</span>
								</div>
								<p className='mt-4 text-sm md:text-base text-[#a3a6b0]'>I build robust, scalable web apps with modern stacks, focusing on performance, accessibility, and delightful UX.</p>
							</div>

							<div className='mt-6 w-full space-y-2'>
								<div className='flex items-center gap-3 text-[#d9dbe6]'>
									<i className="fa-solid fa-location-dot text-[#7b8cff]"></i>
									<span className='text-sm md:text-base'>Rajkot, Gujarat, India</span>
								</div>
								<div className='flex items-center gap-3 text-[#d9dbe6]'>
									<i className="fa-solid fa-phone text-[#7b8cff]"></i>
									<span className='text-sm md:text-base'>+91 9714016526</span>
								</div>
								<div className='flex items-center gap-3 text-[#d9dbe6]'>
									<i className="fa-solid fa-envelope text-[#7b8cff]"></i>
									<span className='text-sm md:text-base'>jadavdevendrasinh7@gmail.com</span>
								</div>
							</div>

							<div className='mt-6 flex flex-wrap gap-3'>
								<button
									onClick={() => {
										const el = document.getElementById('projects');
										if (el && typeof el.scrollIntoView === 'function') {
											el.scrollIntoView({ behavior: 'smooth', block: 'start' });
										}
									}}
									className='px-4 py-2 text-sm font-semibold rounded-md bg-[#3452FF] hover:bg-[#2d46d9] focus:ring-4 focus:ring-[#3452FF]/30 text-white'
								>
									View Projects
								</button>
							</div>

							<div className='mt-8 w-full flex items-center gap-3'>
								<div onClick={() => window.open('https://www.linkedin.com/in/dev-jadav-25a578364', '_blank')} className='w-[40px] h-[40px] bg-[#101014] border border-[#2a2a2a] rounded-md cursor-pointer text-white flex justify-center items-center hover:border-[#3452FF] transition ease-in-out duration-200'><i className="fa-brands fa-linkedin"></i></div>
								<div onClick={() => window.open('https://github.com/Dev-2504', '_blank')} className='w-[40px] h-[40px] bg-[#101014] border border-[#2a2a2a] rounded-md cursor-pointer text-white flex justify-center items-center hover:border-[#3452FF] transition ease-in-out duration-200'><i className="fa-brands fa-github"></i></div>
							</div>
						</div>
					</div>

					{/* Content Div - Use natural page scroll (no inner scroll) originally had inner scroll; restore inner scroll to this pane */}
					<div ref={contentRef} className={`w-full h-screen ${innerScrollable ? 'overflow-auto' : 'overflow-hidden'} bg-[#191919] [box-shadow:_10px_10px_20px_black] p-5 z-[1] md:overflow-auto md:border-none md:h-full md:w-[65%] ${innerScrollable ? 'rounded-none' : 'rounded-xl'}`}>
						{/* Hero - Image + Headline */}
						<div className='w-full md:h-[75vh] rounded-xl overflow-hidden'>
							<div className='w-full h-full grid grid-cols-1 md:grid-cols-2 gap-0 bg-gradient-to-br from-[#0f0f10] via-[#12121a] to-[#0f0f10] border border-[#2a2a2a] rounded-xl'>
								<div className='relative flex items-center justify-center p-8 md:p-10' data-aos="zoom-in">
									<img src={UserImage} alt="Profile" className='w-[260px] md:w-[400px] rounded-md' />
								</div>
								<div className='flex items-center justify-center md:justify-start p-6 md:p-10' data-aos="fade-left">
									<Headline />
								</div>
							</div>
						</div>

						{/* About */}
						<About />

						{/* Education */}
						<Education />

						{/* Skills */}
						<Skills />

						{/* Projects */}
						<Project />

						{/* Contact */}
						<Contact />

						{/* Footer */}
						<Footer />
					</div>
				</div>
			</div>

			{/* Scroll To Top Floating Button */}
			{showScrollTop && (
				<button
					aria-label='Scroll to top'
					onClick={handleScrollToTop}
					className='fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 inline-flex items-center justify-center h-12 w-12 rounded-full bg-white/10 text-white border border-white/15 backdrop-blur shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:bg_white/15 hover:border-white/25 transition duration-200 focus:outline-none focus:ring-4 focus:ring-[#3452FF]/30'
				>
					<i className="fa-solid fa-arrow-up"></i>
				</button>
			)}
		</>
	)
}

export default Home
