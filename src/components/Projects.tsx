import {
	motion,
	AnimatePresence,
	useMotionValue,
	useTransform,
} from 'framer-motion';
import {
	ExternalLink,
	Smartphone,
	Globe,
	Apple,
	PlayCircle,
} from 'lucide-react';

/* ─── Data ─────────────────────────────────────────── */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const categoryTabs = ['All', 'Web Apps', 'Mobile Apps'] as const;
type Category = (typeof categoryTabs)[number];

interface Project {
	id: string;
	title: string;
	company: string;
	category: Category;
	stack?: string[];
	description: string;
	link: string;
	gradient: string;
	accent: string;
	platform?: 'ios' | 'android' | 'both';
}

const projects: Project[] = [
	/* ── UMB Web Apps ─────────────────────────── */
	{
		id: 'umb-website',
		title: 'UMB Website',
		company: 'UMB',
		category: 'Web Apps',
		stack: ['React', 'TypeScript', 'SEO'],
		description:
			"Led architecture and implementation of UMB's public-facing marketing site, improving performance, accessibility, and SEO.",
		link: 'https://myumbbank.com/',
		gradient: 'from-violet-600/25 via-purple-600/10 to-transparent',
		accent: 'violet',
	},
	{
		id: 'speed-pay',
		title: 'Speed Pay',
		company: 'UMB',
		category: 'Web Apps',
		stack: ['React', 'TypeScript'],
		description:
			'Bank-grade website for onboarding organizations onto the transactional banking platform.',
		link: 'https://speedpay.myumbbank.com/',
		gradient: 'from-cyan-600/25 via-blue-600/10 to-transparent',
		accent: 'cyan',
	},
	{
		id: 'connect-platform',
		title: 'Connect Platform',
		company: 'UMB',
		category: 'Web Apps',
		stack: ['React', 'Node.js'],
		description:
			'Web app enabling organizations to manage invoice payments with an intuitive interface.',
		link: 'https://connect.myumbbank.com/',
		gradient: 'from-emerald-600/25 via-teal-600/10 to-transparent',
		accent: 'emerald',
	},
	{
		id: 'transactional-banking',
		title: 'Transactional Banking',
		company: 'UMB',
		category: 'Web Apps',
		stack: ['React', 'TypeScript'],
		description:
			'Platform for managing payments, collections, and diverse financial operations for institutions.',
		link: 'https://tb.myumbbank.com/',
		gradient: 'from-orange-600/25 via-red-600/10 to-transparent',
		accent: 'orange',
	},
	{
		id: 'engagement-banking',
		title: 'Engagement Banking',
		company: 'UMB',
		category: 'Web Apps',
		stack: ['React', 'TypeScript'],
		description:
			'Internal application for UMB staff to facilitate daily tasks digitally, boosting productivity by 25%.',
		link: 'https://eb.myumbbank.com/',
		gradient: 'from-pink-600/25 via-rose-600/10 to-transparent',
		accent: 'pink',
	},
	{
		id: 'spurt-tools',
		title: 'Spurt Tools',
		company: 'Spurtx!',
		category: 'Web Apps',
		stack: ['React', 'TypeScript', 'PWA'],
		description:
			'All-in-one HR management platform to recruit, monitor, and reward employees. Features performance tracking, goal management, applicant tracking, and employee satisfaction tools.',
		link: 'https://www.spurt.tools/',
		gradient: 'from-sky-600/25 via-indigo-600/10 to-transparent',
		accent: 'sky',
	},
];

/* ─── Accent helpers ───────────────────────────────── */
const accentColors: Record<
	string,
	{ hover: string; border: string; icon: string }
> = {
	violet: {
		hover: 'group-hover:text-violet-400',
		border: 'group-hover:border-violet-500/50',
		icon: 'text-violet-400',
	},
	cyan: {
		hover: 'group-hover:text-cyan-400',
		border: 'group-hover:border-cyan-500/50',
		icon: 'text-cyan-400',
	},
	emerald: {
		hover: 'group-hover:text-emerald-400',
		border: 'group-hover:border-emerald-500/50',
		icon: 'text-emerald-400',
	},
	orange: {
		hover: 'group-hover:text-orange-400',
		border: 'group-hover:border-orange-500/50',
		icon: 'text-orange-400',
	},
	pink: {
		hover: 'group-hover:text-pink-400',
		border: 'group-hover:border-pink-500/50',
		icon: 'text-pink-400',
	},
	indigo: {
		hover: 'group-hover:text-indigo-400',
		border: 'group-hover:border-indigo-500/50',
		icon: 'text-indigo-400',
	},
	sky: {
		hover: 'group-hover:text-sky-400',
		border: 'group-hover:border-sky-500/50',
		icon: 'text-sky-400',
	},
	teal: {
		hover: 'group-hover:text-teal-400',
		border: 'group-hover:border-teal-500/50',
		icon: 'text-teal-400',
	},
};

/* ─── Platform badge ───────────────────────────────── */
const PlatformBadge = ({
	platform,
}: {
	platform?: 'ios' | 'android' | 'both';
}) => {
	if (!platform) return null;
	if (platform === 'ios')
		return (
			<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-wider">
				<Apple size={10} /> App Store
			</span>
		);
	if (platform === 'android')
		return (
			<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-wider">
				<PlayCircle size={10} /> Play Store
			</span>
		);
	return null;
};

/* ─── Tilt card ────────────────────────────────────── */
const TiltCard = ({ project }: { project: Project }) => {
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const rotateX = useTransform(mouseY, [-0.5, 0.5], ['6deg', '-6deg']);
	const rotateY = useTransform(mouseX, [-0.5, 0.5], ['-6deg', '6deg']);
	const a = accentColors[project.accent] ?? accentColors.violet;
	const isMobile = project.category === 'Mobile Apps';

	return (
		<motion.div style={{ perspective: '700px' }}>
			<motion.div
				style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
				onMouseMove={(e) => {
					const rect = e.currentTarget.getBoundingClientRect();
					mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
					mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
				}}
				onMouseLeave={() => {
					mouseX.set(0);
					mouseY.set(0);
				}}
				className={`group relative glass rounded-3xl overflow-hidden border border-white/5 h-full transition-all duration-300 ${a.border} hover:shadow-2xl`}>
				{/* hover gradient */}
				<div
					className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
				/>

				<div className="relative z-10 p-7 flex flex-col h-full">
					{/* header row */}
					<div className="flex items-start justify-between mb-5">
						<div className="flex items-center gap-3">
							<div
								className={`p-2.5 rounded-xl bg-white/5 border border-white/5 ${a.border}`}>
								{isMobile ? (
									<Smartphone size={20} className={a.icon} />
								) : (
									<Globe size={20} className={a.icon} />
								)}
							</div>
							<div>
								<p className="text-[10px] font-bold tracking-widest uppercase text-zinc-600">
									{project.company}
								</p>
								<div className="flex items-center gap-2 mt-0.5">
									<PlatformBadge platform={project.platform} />
									{project.stack?.map((s) => (
										<span
											key={s}
											className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
											{s}
										</span>
									))}
								</div>
							</div>
						</div>
						<a
							href={project.link}
							target="_blank"
							rel="noreferrer"
							onClick={(e) => e.stopPropagation()}
							className="p-2 rounded-xl bg-white/5 hover:bg-white/15 transition-colors flex-shrink-0">
							<ExternalLink
								size={14}
								className="text-zinc-500 hover:text-white transition-colors"
							/>
						</a>
					</div>

					{/* title */}
					<h3
						className={`font-display text-xl font-bold text-white mb-3 transition-colors ${a.hover}`}>
						{project.title}
					</h3>
					<p className="text-zinc-400 text-sm leading-relaxed flex-grow group-hover:text-zinc-300 transition-colors">
						{project.description}
					</p>

					{/* footer link */}
					<div className="mt-5 pt-4 border-t border-white/5">
						<a
							href={project.link}
							target="_blank"
							rel="noreferrer"
							className={`flex items-center gap-1.5 text-xs font-semibold text-zinc-600 transition-colors ${a.hover}`}>
							<span>
								{isMobile
									? project.platform === 'ios'
										? 'View on App Store'
										: 'View on Play Store'
									: 'Visit Live Project'}
							</span>
							<ExternalLink size={11} />
						</a>
					</div>
				</div>
			</motion.div>
		</motion.div>
	);
};

/* ─── Section ──────────────────────────────────────── */
export const Projects = () => {
	// const [activeTab, setActiveTab] = useState<Category>('All');

	// const filtered =
	// 	activeTab === 'All'
	// 		? projects
	// 		: projects.filter((p) => p.category === activeTab);
	const filtered = projects;

	return (
		<section id="projects" className="py-32 relative overflow-hidden">
			<div className="orb w-[500px] h-[500px] bg-purple-800/40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

			<div className="container mx-auto px-6 lg:px-12 relative z-10">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
					className="flex flex-col items-center text-center mb-14">
					<span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4">
						// 03. projects
					</span>
					<h2 className="font-display text-5xl md:text-6xl font-black mb-6 text-white">
						Things I've Built
					</h2>
					<p className="text-zinc-400 max-w-xl mb-8">
						A collection of web apps and mobile experiences shipped across
						banking, fintech, and consumer sectors.
					</p>
					<div className="w-24 h-1 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
				</motion.div>

				{/* Filter tabs */}
				{/* <motion.div
					initial={{ opacity: 0, y: 16 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ delay: 0.2, duration: 0.5 }}
					className="flex items-center justify-center gap-2 mb-12">
					{categoryTabs.map((tab) => (
						<button
							key={tab}
							onClick={() => setActiveTab(tab)}
							className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
								activeTab === tab
									? 'text-white'
									: 'text-zinc-500 hover:text-zinc-300'
							}`}>
							{activeTab === tab && (
								<motion.span
									layoutId="tab-pill"
									className="absolute inset-0 bg-violet-600 rounded-full"
									transition={{ type: 'spring', stiffness: 300, damping: 30 }}
								/>
							)}
							<span className="relative z-10 flex items-center gap-2">
								{tab === 'Mobile Apps' && <Smartphone size={14} />}
								{tab === 'Web Apps' && <Globe size={14} />}
								{tab}
								<span
									className={`text-[10px] px-1.5 py-0.5 rounded-full ${activeTab === tab ? 'bg-white/20' : 'bg-white/8'}`}>
									{tab === 'All'
										? projects.length
										: projects.filter((p) => p.category === tab).length}
								</span>
							</span>
						</button>
					))}
				</motion.div> */}

				{/* Cards grid */}
				<AnimatePresence mode="wait">
					<motion.div
						// key={activeTab}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
						transition={{ duration: 0.4 }}
						className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
						{filtered.map((project, i) => (
							<motion.div
								key={project.id}
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ delay: i * 0.06, duration: 0.5 }}
								className={`${i === 0 ? 'sm:col-span-2' : ''}`}>
								<TiltCard project={project} />
							</motion.div>
						))}
					</motion.div>
				</AnimatePresence>
			</div>
		</section>
	);
};
