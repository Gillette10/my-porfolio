import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
	ArrowRight,
	Github,
	Linkedin,
	Mail,
	MousePointer2,
} from 'lucide-react';

/* ── Floating particle ────────────────────────────── */
const Particle = ({
	x,
	y,
	size,
	delay,
}: {
	x: number;
	y: number;
	size: number;
	delay: number;
}) => (
	<motion.div
		className="absolute rounded-full bg-violet-400"
		style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
		animate={{ y: [0, -30, 0], opacity: [0.1, 0.6, 0.1] }}
		transition={{
			duration: 4 + delay,
			repeat: Infinity,
			ease: 'easeInOut',
			delay,
		}}
	/>
);

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
	x: Math.random() * 100,
	y: Math.random() * 100,
	size: 2 + Math.random() * 3,
	delay: Math.random() * 4,
	id: i,
}));

/* ── Skills marquee tags ──────────────────────────── */
const TECH_TAGS = [
	'React',
	'TypeScript',
	'Next.js',
	'Node.js',
	'Tailwind',
	'Framer Motion',
	'PostgreSQL',
	'Redux',
	'Azure',
];

/* ── Magnetic cursor ─────────────────────────────── */
const MagneticButton = ({
	children,
	href,
	className,
}: {
	children: React.ReactNode;
	href: string;
	className?: string;
}) => {
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const springX = useSpring(x, { stiffness: 200, damping: 20 });
	const springY = useSpring(y, { stiffness: 200, damping: 20 });

	const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
		const rect = e.currentTarget.getBoundingClientRect();
		const cx = rect.left + rect.width / 2;
		const cy = rect.top + rect.height / 2;
		x.set((e.clientX - cx) * 0.3);
		y.set((e.clientY - cy) * 0.3);
	};

	return (
		<motion.a
			href={href}
			style={{ x: springX, y: springY }}
			onMouseMove={handleMouse}
			onMouseLeave={() => {
				x.set(0);
				y.set(0);
			}}
			className={className}>
			{children}
		</motion.a>
	);
};

/* ── Typed cursor text ───────────────────────────── */
const roles = [
	'Frontend Engineer',
	'React Developer',
	'Digital Craftsman',
	'UI/UX Enthusiast',
];

const TypedRole = () => {
	const [index, setIndex] = React.useState(0);
	return (
		<motion.span
			key={index}
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -10 }}
			onAnimationComplete={() => {
				setTimeout(() => setIndex((i) => (i + 1) % roles.length), 2000);
			}}
			className="text-gradient font-display">
			{roles[index]}
		</motion.span>
	);
};

export const Hero = () => {
	return (
		<section
			id="hero"
			className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 noise">
			{/* Dark layered background */}
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(124,58,237,0.25),transparent)]" />
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_80%,rgba(6,182,212,0.12),transparent)]" />
			<div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.025%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

			{/* Floating particles */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				{PARTICLES.map((p) => (
					<Particle key={p.id} {...p} />
				))}
			</div>

			{/* Orbiting ring */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
				<motion.div
					animate={{ rotate: 360 }}
					transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
					className="w-[600px] h-[600px] rounded-full border border-dashed border-violet-500/10"
				/>
				<motion.div
					animate={{ rotate: -360 }}
					transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
					className="absolute inset-8 rounded-full border border-dashed border-cyan-500/10"
				/>
			</div>

			{/* Content */}
			<div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
				{/* Badge */}
				<motion.div
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
					className="inline-flex items-center gap-2 mb-8">
					<div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30">
						<span className="relative flex h-2.5 w-2.5">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
							<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
						</span>
						<span className="text-sm text-emerald-400 font-medium">
							Open to new opportunities
						</span>
					</div>
				</motion.div>

				{/* Name */}
				<motion.h1
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
					className="font-display text-6xl md:text-8xl lg:text-9xl font-black tracking-tight mb-4 leading-none text-white">
					Victor <span className="text-gradient">Gillette</span>
					<br />
					Aziabah
				</motion.h1>

				{/* Typed role */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.4, duration: 0.7 }}
					className="text-2xl md:text-3xl font-medium text-zinc-300 mb-4 h-10 flex items-center justify-center gap-2">
					<span className="text-zinc-500">→</span>
					<TypedRole />
					<span className="animate-blink text-violet-400">|</span>
				</motion.div>

				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5, duration: 0.7 }}
					className="text-lg text-zinc-300 max-w-2xl mx-auto mb-12 leading-relaxed">
					Passionate about crafting scalable, high-performance digital
					experiences that live at the intersection of design and engineering.
				</motion.p>

				{/* CTA row */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.6, duration: 0.7 }}
					className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-16">
					<MagneticButton
						href="#projects"
						className="relative group px-8 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-semibold flex items-center gap-3 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/40 overflow-hidden">
						<span className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
						<span className="relative">See My Work</span>
						<ArrowRight
							size={18}
							className="relative group-hover:translate-x-1 transition-transform"
						/>
					</MagneticButton>

					<div className="flex gap-3">
						{[
							{
								href: 'https://github.com/Gillette10',
								icon: <Github size={20} />,
								label: 'GitHub',
							},
							{
								href: 'https://www.linkedin.com/in/victor-gillette-aziabah-4b2006166/',
								icon: <Linkedin size={20} />,
								label: 'LinkedIn',
							},
							{
								href: 'mailto:vgil.aziabah@gmail.com',
								icon: <Mail size={20} />,
								label: 'Email',
							},
						].map(({ href, icon, label }) => (
							<motion.a
								key={label}
								href={href}
								target={label !== 'Email' ? '_blank' : undefined}
								rel="noreferrer"
								whileHover={{ scale: 1.1, rotate: 5 }}
								whileTap={{ scale: 0.9 }}
								className="p-4 rounded-2xl glass border border-white/10 text-zinc-400 hover:text-white hover:border-violet-500/50 transition-all"
								aria-label={label}>
								{icon}
							</motion.a>
						))}
					</div>
				</motion.div>

				{/* Marquee skills belt */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.9, duration: 1 }}
					className="relative overflow-hidden py-4">
					<div className="flex gap-4 animate-marquee whitespace-nowrap">
						{[...TECH_TAGS, ...TECH_TAGS].map((tag, i) => (
							<span
								key={i}
								className="px-4 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-zinc-400 uppercase tracking-widest flex-shrink-0">
								{tag}
							</span>
						))}
					</div>
				</motion.div>
			</div>

			{/* Scroll indicator */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 1.2, duration: 1 }}
				className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
				<MousePointer2 size={14} className="text-zinc-600" />
				<motion.div
					animate={{ scaleY: [1, 1.5, 1], opacity: [1, 0.3, 1] }}
					transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
					className="w-[1px] h-10 bg-gradient-to-b from-violet-500/80 to-transparent"
				/>
			</motion.div>
		</section>
	);
};
