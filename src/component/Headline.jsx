import React, { useEffect, useState } from 'react';

const Headline = () => {
	const roles = [
		"Full‑Stack Developer",
		"React Developer",
		"Node.js Developer"
	];

	const [displayText, setDisplayText] = useState('');
	const [roleIndex, setRoleIndex] = useState(0);
	const [isDeleting, setIsDeleting] = useState(false);

	const typeSpeedMs = 120;
	const deleteSpeedMs = 70;
	const pauseAfterTypeMs = 1200;

	useEffect(() => {
		const fullText = roles[roleIndex];
		let timeoutId;

		if (!isDeleting && displayText !== fullText) {
			timeoutId = setTimeout(() => {
				setDisplayText(fullText.slice(0, displayText.length + 1));
			}, typeSpeedMs);
		} else if (!isDeleting && displayText === fullText) {
			timeoutId = setTimeout(() => setIsDeleting(true), pauseAfterTypeMs);
		} else if (isDeleting && displayText.length > 0) {
			timeoutId = setTimeout(() => {
				setDisplayText(fullText.slice(0, displayText.length - 1));
			}, deleteSpeedMs);
		} else if (isDeleting && displayText.length === 0) {
			setIsDeleting(false);
			setRoleIndex((prev) => (prev + 1) % roles.length);
		}

		return () => clearTimeout(timeoutId);
	}, [displayText, isDeleting, roleIndex, roles]);

	return (
		<div className="w-full py-10 md:py-16 text-white">
			<div className="max-w-5xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
				<div className="flex-1 text-center md:text-left">
					<p className="text-sm md:text-base text-gray-400">Hello! I'm a</p>
					<h1 className="mt-1 text-2xl md:text-4xl font-extrabold tracking-tight">
						<span className="text-indigo-400">{displayText}</span>
						<span className="sr-only"> typing cursor </span>
						<span aria-hidden="true" className="ml-0.5 inline-block align-baseline border-r-2 border-indigo-400 animate-cursor"/>
					</h1>
					<p className="mt-3 md:mt-4 text-gray-400 md:text-lg">I build fast, accessible web apps with React, Node.js and modern tooling.</p>
					<div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
						<a href="/Dev_Jadav_Resume.pdf" className="inline-flex items-center rounded-md bg-indigo-500 hover:bg-indigo-600 focus:ring-4 focus:ring-indigo-400/30 px-4 py-2 text-sm font-semibold">
							View Resume
						</a>
					</div>
				</div>
			</div>
			<style>{`
			@keyframes cursorBlink { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }
			.animate-cursor { animation: cursorBlink 1s step-end infinite; height: 1em }
			`}</style>
		</div>
	);
};

export default Headline;
