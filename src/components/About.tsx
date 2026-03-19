import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, Server, Database, Smartphone, Lightbulb } from 'lucide-react';

const skillGroups = [
	{
		icon: Layers,
		category: 'Frontend',
		color: 'violet',
		items: [
			'React',
			'Next.js',
			'TypeScript',
			'JavaScript',
			'Redux',
			'Tailwind CSS',
			'Framer Motion',
			'Next UI',
		],
	},
	{
		icon: Server,
		category: 'Backend',
		color: 'cyan',
		items: ['Node.js', 'Express.js', 'Azure Functions'],
	},
	{
		icon: Database,
		category: 'Database',
		color: 'emerald',
		items: ['PostgreSQL', 'MySQL', 'MongoDB'],
	},
	{
		icon: Smartphone,
		category: 'Mobile',
		color: 'violet',
		items: ['React Native'],
	},
	{
		icon: Lightbulb,
		category: 'Soft Skills',
		color: 'amber',
		items: [
			'Troubleshooting',
			'Analytical',
			'Team Player',
			'Project Mgmt',
			'Communication',
		],
	},
];

const colorMap: Record<
	string,
	{ bg: string; text: string; border: string; pill: string }
> = {
	violet: {
		bg: 'bg-violet-500/10',
		text: 'text-violet-400',
		border: 'border-violet-500/30',
		pill: 'bg-violet-600/20 text-violet-300 border-violet-500/30',
	},
	cyan: {
		bg: 'bg-cyan-500/10',
		text: 'text-cyan-400',
		border: 'border-cyan-500/30',
		pill: 'bg-cyan-600/20   text-cyan-300   border-cyan-500/30',
	},
	emerald: {
		bg: 'bg-emerald-500/10',
		text: 'text-emerald-400',
		border: 'border-emerald-500/30',
		pill: 'bg-emerald-600/20 text-emerald-300 border-emerald-500/30',
	},
	amber: {
		bg: 'bg-amber-500/10',
		text: 'text-amber-400',
		border: 'border-amber-500/30',
		pill: 'bg-amber-600/20  text-amber-300  border-amber-500/30',
	},
};

const containerVariants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.12 } },
};
const cardVariants = {
	hidden: { opacity: 0, y: 40, scale: 0.95 },
	visible: { opacity: 1, y: 0, scale: 1 },
};

export const About = () => {
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, margin: '-80px' });

	return (
		<section id="about" className="py-32 relative overflow-hidden">
			{/* Accent orbs */}
			<div className="orb w-[500px] h-[500px] bg-violet-700 top-1/2 -left-64 -translate-y-1/2" />
			<div className="orb w-[300px] h-[300px] bg-cyan-700 bottom-0 right-0" />

			<div className="container mx-auto px-6 lg:px-12 relative z-10">
				{/* Section header */}
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
					className="flex flex-col items-center text-center mb-20">
					<span className="text-xs font-bold tracking-[0.2em] uppercase text-violet-400 mb-4">
						// 01. about
					</span>
					<h2 className="font-display text-5xl md:text-6xl font-black mb-6 leading-tight text-white">
						Who I Am
					</h2>
					<div className="w-24 h-1 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" />
				</motion.div>

				<div className="grid lg:grid-cols-2 gap-20 items-start">
					{/* Bio text */}
					<motion.div
						initial={{ opacity: 0, x: -40 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
						className="space-y-6">
						<p className="text-xl text-zinc-300 leading-relaxed">
							I'm a{' '}
							<span className="text-white font-semibold">
								Senior Frontend Engineer
							</span>{' '}
							based in{' '}
							<span className="text-gradient font-semibold">Accra, Ghana</span>,
							specializing in building beautiful, high-performance applications
							with the React ecosystem.
						</p>
						<p className="text-zinc-400 leading-relaxed text-lg">
							I collaborate closely with design and marketing teams to translate
							brand stories into engaging digital experiences&nbsp;— always with
							a sharp eye for design, performance, and accessibility.
						</p>

						{/* Stats row */}
						<div className="grid grid-cols-2 gap-4 pt-6">
							{[
								{ value: '3+', label: 'Years Exp.' },
								{ value: '5+', label: 'Major Projects' },
								// { value: '30%', label: 'Onboarding Lift' },
							].map((s) => (
								<div
									key={s.label}
									className="glass rounded-2xl p-4 text-center border border-white/5">
									<p className="font-display text-3xl font-black text-gradient mb-1">
										{s.value}
									</p>
									<p className="text-xs text-zinc-500 uppercase tracking-wider font-medium">
										{s.label}
									</p>
								</div>
							))}
						</div>

						<a
							href="mailto:vgil.aziabah@gmail.com"
							className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:border-violet-400/50 hover:bg-violet-500/10 transition-all font-medium">
							vgil.aziabah@gmail.com
						</a>
					</motion.div>

					{/* Skill cards */}
					<motion.div
						ref={ref}
						variants={containerVariants}
						initial="hidden"
						animate={inView ? 'visible' : 'hidden'}
						transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
						className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						{skillGroups.map((group) => {
							const Icon = group.icon;
							const c = colorMap[group.color];
							return (
								<motion.div
									key={group.category}
									variants={cardVariants}
									whileHover={{ scale: 1.02, y: -4 }}
									className={`gradient-border glass rounded-2xl p-5 transition-all cursor-default ${group.category === 'Frontend' ? 'sm:col-span-2' : ''}`}>
									<div className="flex items-center gap-3 mb-4">
										<div
											className={`p-2.5 rounded-xl ${c.bg} ${c.border} border`}>
											<Icon size={18} className={c.text} />
										</div>
										<h3 className="font-display font-bold text-white">
											{group.category}
										</h3>
									</div>
									<div className="flex flex-wrap gap-2">
										{group.items.map((item) => (
											<span
												key={item}
												className={`px-3 py-1 text-xs font-semibold rounded-lg border ${c.pill}`}>
												{item}
											</span>
										))}
									</div>
								</motion.div>
							);
						})}
					</motion.div>
				</div>
			</div>
		</section>
	);
};
