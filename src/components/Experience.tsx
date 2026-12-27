import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { BuildingIcon, Rocket } from 'lucide-react';

const experiences = [
	{
		company: 'Universal Merchant Bank',
		shortName: 'UMB',
		location: 'Accra, GH',
		role: 'Full Stack Developer',
		period: 'Mar 2023 – Present',
		color: 'violet',
		icon: BuildingIcon,
		tag: 'Full-time',
		responsibilities: [
			"Developed 'Engagement Banking' app with React & TypeScript, reducing task completion time by 25%.",
			'Engineered a nationwide account opening form, cutting customer onboarding time by 50%.',
			'Built and maintained reusable component libraries with TypeScript & Tailwind CSS.',
			'Collaborated on Node.js API integrations, optimizing data fetching and improving performance.',
			'Enhanced accessibility features ensuring a seamless experience for all users.',
		],
	},
	{
		company: 'Spurtx!',
		shortName: 'SPURTX',
		location: 'Remote',
		role: 'Full Stack Developer',
		period: 'Nov 2024 – Nov 2026',
		color: 'cyan',
		icon: Rocket,
		tag: 'Part-time',
		responsibilities: [
			'Integrated resume parsing functionality to automatically extract candidate information from uploaded CVs on the HR web application for grading.',
			'Developed a WhatsApp chatbot to enhance user engagement and streamline communication on the Sync web platform.',
			'Implemented a seamless applicant tracking feature, enabling employers to securely move candidates between recruitment stages with ease.',
		],
	},
];


const colorMap = {
	violet: {
		glow: 'shadow-violet-500/20',
		dot: 'bg-violet-500',
		border: 'border-violet-500',
		tag: 'bg-violet-500/15 text-violet-300 border border-violet-500/30',
		icon: 'bg-violet-500/10 text-violet-400',
		bullet: 'text-violet-400',
		badge: 'from-violet-500/10 to-transparent',
	},
	cyan: {
		glow: 'shadow-cyan-500/20',
		dot: 'bg-cyan-500',
		border: 'border-cyan-500',
		tag: 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30',
		icon: 'bg-cyan-500/10 text-cyan-400',
		bullet: 'text-cyan-400',
		badge: 'from-cyan-500/10 to-transparent',
	},
};

const ExperienceCard = ({
	exp,
	index,
}: {
	exp: (typeof experiences)[0];
	index: number;
}) => {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'end start'],
	});
	const y = useSpring(useTransform(scrollYProgress, [0, 1], [60, -20]), {
		stiffness: 80,
		damping: 20,
	});
	const c = colorMap[exp.color as keyof typeof colorMap];
	const Icon = exp.icon;

	return (
		<motion.div
			ref={ref}
			style={{ y }}
			initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
			whileInView={{ opacity: 1, x: 0 }}
			viewport={{ once: true, margin: '-80px' }}
			transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
			className={`relative glass rounded-3xl p-8 border border-white/5 shadow-xl ${c.glow} hover:shadow-2xl transition-shadow group`}>
			{/* Gradient top bar */}
			<div
				className={`absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl bg-gradient-to-r ${c.badge.replace('to-transparent', `to-${exp.color}-400`)}`}
			/>
			<div
				className={`absolute top-0 left-8 w-24 h-[2px] ${c.dot} blur-sm opacity-70`}
			/>

			{/* Header */}
			<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
				<div className="flex items-center gap-4">
					<div className={`p-3 rounded-2xl ${c.icon}`}>
						<Icon size={22} />
					</div>
					<div>
						<h3 className="font-display text-2xl font-bold text-white">
							{exp.role}
						</h3>
						<div className="flex items-center gap-2 mt-1">
							<span className="text-zinc-400 font-semibold">{exp.company}</span>
							<span className="text-zinc-600">·</span>
							<span className="text-zinc-500 text-sm">{exp.location}</span>
						</div>
					</div>
				</div>
				<div className="flex flex-col items-start sm:items-end gap-2">
					<span
						className={`px-3 py-1 text-xs font-bold tracking-wide rounded-full ${c.tag}`}>
						{exp.tag}
					</span>
					<span className="text-sm text-zinc-500 font-mono">{exp.period}</span>
				</div>
			</div>

			{/* Responsibilities */}
			<ul className="space-y-3">
				{exp.responsibilities.map((item, i) => (
					<motion.li
						key={i}
						initial={{ opacity: 0, x: -10 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ delay: i * 0.08, duration: 0.4 }}
						className="flex gap-3 text-zinc-400 group-hover:text-zinc-300 transition-colors">
						<span
							className={`${c.bullet} mt-1.5 flex-shrink-0 text-lg leading-none`}>
							▸
						</span>
						<span className="leading-relaxed">{item}</span>
					</motion.li>
				))}
			</ul>
		</motion.div>
	);
};

export const Experience = () => {
	return (
		<section
			id="experience"
			className="py-32 relative overflow-hidden bg-zinc-950/60">
			<div className="orb w-[400px] h-[400px] bg-violet-800 top-0 right-0" />
			<div className="orb w-[300px] h-[300px] bg-cyan-800 bottom-0 left-0" />

			<div className="container mx-auto px-6 lg:px-12 relative z-10">
				{/* Section header */}
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
					className="flex flex-col items-center text-center mb-20">
					<span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400 mb-4">
						// 02. experience
					</span>
					<h2 className="font-display text-5xl md:text-6xl font-black mb-6 text-white">
						Where I've Worked
					</h2>
					<div className="w-24 h-1 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500" />
				</motion.div>

				{/* Cards */}
				<div className="max-w-4xl mx-auto grid gap-8">
					{experiences.map((exp, i) => (
						<ExperienceCard key={exp.company} exp={exp} index={i} />
					))}
				</div>
			</div>
		</section>
	);
};
