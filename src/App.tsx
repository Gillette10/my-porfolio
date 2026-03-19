import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';

function App() {
	return (
		<AnimatePresence mode="wait">
			<main className="min-h-screen bg-black text-foreground antialiased selection:bg-violet-500/30">
				<Toaster position="top-center" />
				<Navbar />
				<Hero />
				<About />
				<Experience />
				<Projects />
				<Contact />
			</main>
		</AnimatePresence>
	);
}

export default App;
