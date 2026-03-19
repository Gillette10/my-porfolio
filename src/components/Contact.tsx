import { motion } from 'framer-motion';
import { Mail, Github, Phone, ArrowUpRight, Linkedin } from 'lucide-react';

const LINKS = [
	{
		label: 'Email',
		value: 'vgil.aziabah@gmail.com',
		href: 'mailto:vgil.aziabah@gmail.com',
		icon: Mail,
		color: 'violet',
	},
	{
		label: 'Phone',
		value: '+233 24 331 8415',
		href: 'tel:+233243318415',
		icon: Phone,
		color: 'cyan',
	},
	{
		label: 'GitHub',
		value: 'github.com',
		href: 'https://github.com/Gillette10',
		icon: Github,
		color: 'emerald',
	},
	{
		label: 'LinkedIn',
		value: 'linkedin.com',
		href: 'https://www.linkedin.com/in/victor-gillette-aziabah-4b2006166/',
		icon: Linkedin,
		color: 'pink',
	},
];

const colorMap: Record<string, string> = {
	violet:
		'bg-violet-500/10 text-violet-400 border-violet-500/30 group-hover:bg-violet-500/20 group-hover:border-violet-400/60',
	cyan: 'bg-cyan-500/10   text-cyan-400   border-cyan-500/30   group-hover:bg-cyan-500/20   group-hover:border-cyan-400/60',
	emerald:
		'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/60',
	pink: 'bg-pink-500/10   text-pink-400   border-pink-500/30   group-hover:bg-pink-500/20   group-hover:border-pink-400/60',
};

export const Contact = () => {
	return (
		<section id="contact" className="py-32 relative overflow-hidden">
			{/* bg burst */}
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(124,58,237,0.15),transparent)]" />

			<div className="container mx-auto px-6 lg:px-12 relative z-10">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
					className="flex flex-col items-center text-center mb-20">
					<span className="text-xs font-bold tracking-[0.2em] uppercase text-pink-400 mb-4">
						// 04. contact
					</span>
					<h2 className="font-display text-5xl md:text-6xl font-black mb-6 text-white">
						Let's Build Something{' '}
						<span className="text-gradient">Together</span>
					</h2>
					<p className="text-lg text-zinc-400 max-w-xl leading-relaxed">
						I'm always open to discussing new opportunities, interesting
						projects, or just having a great conversation.
					</p>
					<div className="w-24 h-1 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 mt-6" />
				</motion.div>

				{/* Big CTA card */}
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
					className="max-w-4xl mx-auto">
					<div className="glass rounded-3xl p-12 border border-white/8 relative overflow-hidden mb-8">
						{/* Corner deco */}
						<div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-violet-600/15 to-transparent rounded-3xl" />
						<div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
							<div>
								<p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest mb-3">
									Currently available for work
								</p>
								<h3 className="font-display text-4xl font-black text-white mb-3">
									Got a project <span className="text-gradient">in mind?</span>
								</h3>
								<p className="text-zinc-400 max-w-sm">
									Whether it's a full product build or just a coffee chat, drop
									me a line.
								</p>
							</div>
							<motion.a
								href="mailto:vgil.aziabah@gmail.com"
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.97 }}
								className="relative group px-10 py-5 rounded-2xl bg-white text-black font-bold text-lg flex items-center gap-3 flex-shrink-0 overflow-hidden shadow-2xl">
								<span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
								<span className="relative group-hover:text-white transition-colors">
									Say Hello
								</span>
								<ArrowUpRight
									size={20}
									className="relative group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
								/>
							</motion.a>
						</div>
					</div>

					{/* Contact cards row */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
						{LINKS.map(({ label, value, href, icon: Icon, color }, i) => (
							<motion.a
								key={label}
								href={href}
								target={
									label !== 'Email' && label !== 'Phone' ? '_blank' : undefined
								}
								rel="noreferrer"
								initial={{ opacity: 0, y: 24 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.08, duration: 0.6 }}
								whileHover={{ y: -5 }}
								className="group glass rounded-2xl p-5 border border-white/5 transition-all duration-300 hover:border-white/15">
								<div
									className={`inline-flex p-3 rounded-xl border mb-4 transition-all duration-300 ${colorMap[color]}`}>
									<Icon size={20} />
								</div>
								<p className="text-xs text-zinc-600 font-semibold uppercase tracking-wider mb-1">
									{label}
								</p>
								<p className="text-sm text-zinc-300 font-medium truncate">
									{value}
								</p>
							</motion.a>
						))}
					</div>

					{/* Footer bar */}
					<div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
						<p className="text-zinc-600 text-sm">
							&copy; {new Date().getFullYear()} Victor Gillette Aziabah.
							Designed & built with 💜
						</p>
						<p className="text-zinc-700 text-sm font-mono">
							Accra, Ghana (GMT+0)
						</p>
					</div>
				</motion.div>
			</div>
		</section>
	);
};
