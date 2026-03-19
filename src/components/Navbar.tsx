import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Contact'];

export const Navbar = () => {
	const [isScrolled, setIsScrolled] = React.useState(false);
	const [mobileOpen, setMobileOpen] = React.useState(false);
	const [active, setActive] = React.useState('');

	React.useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 40);
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<>
			<motion.header
				initial={{ y: -100, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
				className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
					isScrolled ? 'py-2' : 'py-5'
				}`}>
				<div
					className={`mx-auto max-w-6xl px-6 rounded-2xl transition-all duration-500 ${
						isScrolled
							? 'glass border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
							: ''
					}`}>
					<nav className="flex items-center justify-between py-3">
						{/* Logo */}
						<a href="#" className="flex items-center gap-2 group">
							<div className="relative">
								<div className="absolute inset-0 bg-violet-500 rounded-lg blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
								<div className="relative p-2 bg-violet-600 rounded-lg">
									<Code2 size={18} className="text-white" />
								</div>
							</div>
							<span className="font-display font-bold text-xl tracking-tight text-white">
								vgil<span className="text-violet-400">.</span>dev
							</span>
						</a>

						{/* Desktop nav */}
						<div className="hidden md:flex items-center gap-1">
							{NAV_LINKS.map((item, i) => (
								<motion.a
									key={item}
									href={`#${item.toLowerCase()}`}
									onClick={() => setActive(item)}
									initial={{ opacity: 0, y: -10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.1 + i * 0.08 }}
									className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors duration-200 group ${
										active === item
											? 'text-white'
											: 'text-zinc-400 hover:text-white'
									}`}>
									{active === item && (
										<motion.span
											layoutId="nav-pill"
											className="absolute inset-0 bg-white/10 rounded-xl"
										/>
									)}
									<span className="relative z-10">{item}</span>
								</motion.a>
							))}

							<motion.a
								href="mailto:vgil.aziabah@gmail.com"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: 0.5 }}
								className="ml-4 px-5 py-2.5 text-sm font-semibold rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/30">
								Hire Me
							</motion.a>
						</div>

						{/* Mobile hamburger */}
						<button
							onClick={() => setMobileOpen(!mobileOpen)}
							className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
							{mobileOpen ? <X size={20} /> : <Menu size={20} />}
						</button>
					</nav>
				</div>
			</motion.header>

			{/* Mobile overlay */}
			<AnimatePresence>
				{mobileOpen && (
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
						className="fixed inset-x-0 top-20 z-40 mx-4 glass border border-white/10 rounded-2xl p-6 md:hidden">
						<nav className="flex flex-col gap-2">
							{NAV_LINKS.map((item) => (
								<a
									key={item}
									href={`#${item.toLowerCase()}`}
									onClick={() => setMobileOpen(false)}
									className="px-4 py-3 text-zinc-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors font-medium">
									{item}
								</a>
							))}
							<a
								href="mailto:vgil.aziabah@gmail.com"
								className="mt-2 px-4 py-3 text-center font-semibold rounded-xl bg-violet-600 text-white">
								Hire Me
							</a>
						</nav>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};
