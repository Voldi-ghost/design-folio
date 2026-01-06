import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mail, Instagram, Linkedin, ArrowRight, X, ExternalLink, Menu } from 'lucide-react';

// --- CONFIGURATION DU DESIGN ---
const PROJECTS = [
  {
    id: 1,
    title: "Minimalist Geometry",
    category: "Architecture",
    image: "./images/img1.png",
    description: "Une exploration des formes urbaines et de la lumière naturelle."
  },
  {
    id: 2,
    title: "Organic Textures",
    category: "Design",
    image: "./images/img2.png",
    description: "Série photographique sur les matériaux tactiles et le design industriel."
  },
  {
    id: 3,
    title: "Digital Horizon",
    category: "Design",
    image: "./images/img3.png",
    description: "Concepts visuels pour le futur de la navigation web."
  },
  {
    id: 4,
    title: "Chromatic Study",
    category: "Photo",
    image: "./images/img4.png",
    description: "Expérimentation sur la saturation et le contraste émotionnel."
  },
  {
    id: 5,
    title: "Abstract Flow",
    category: "Design",
    image: "./images/img5.png",
    description: "Capturer le mouvement fluide dans un environnement statique."
  },
  {
    id: 6,
    title: "Urban Silence",
    category: "Photo",
    image: "./images/img6.png",
    description: "Le calme des métropoles aux premières lueurs de l'aube."
  }
];

// --- COMPOSANTS ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquer le scroll quand le menu est ouvert
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Projets', href: '#projets' },
    { name: 'À propos', href: '#à propos' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold tracking-tighter"
          >
            VOLDI<span className="text-blue-600">.</span>DESIGN
          </motion.div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-12 text-sm font-medium uppercase tracking-widest">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-blue-600 transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          {/* Hamburger Button (Visible only on Mobile) */}
          <button 
            className="md:hidden p-2 text-black transition-transform hover:scale-110" 
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[110] bg-white flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {/* Bouton de Fermeture dédié à l'intérieur du menu */}
            <button 
              className="absolute top-8 right-6 p-2 text-black transition-transform hover:rotate-90"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Fermer le menu"
            >
              <X size={32} />
            </button>

            {navLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="text-5xl font-black tracking-tighter hover:text-blue-600 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex space-x-8 pt-12"
            >
              <Instagram size={24} className="hover:text-blue-600 cursor-pointer" />
              <Linkedin size={24} className="hover:text-blue-600 cursor-pointer" />
              <Mail size={24} className="hover:text-blue-600 cursor-pointer" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#fafafa]">
    <div className="absolute inset-0 z-0">
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 2 }}
        className="w-full h-full bg-[url('https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center"
      />
    </div>

    <div className="relative z-10 text-center px-6">
      <motion.span 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="inline-block text-blue-600 font-semibold tracking-[0.2em] uppercase mb-4"
      >
        Portfolio 2026
      </motion.span>
      <motion.h1 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-6xl md:text-9xl font-black tracking-tighter mb-8 leading-none"
      >
        DESIGN <br /> VISUEL
      </motion.h1>
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="max-w-lg mx-auto text-gray-500 text-lg md:text-xl leading-relaxed"
      >
        Une approche minimaliste axée sur la performance visuelle et l'impact émotionnel.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12"
      >
        <a href="#projets" className="inline-flex items-center space-x-3 group">
          <span className="font-bold uppercase tracking-widest text-sm">Découvrir le travail</span>
          <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
            <ArrowRight size={16} />
          </div>
        </a>
      </motion.div>
    </div>
  </section>
);

const Gallery = ({ onSelect }) => {
  const [filter, setFilter] = useState('Tous');

  const filteredProjects = filter === 'Tous' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.category === filter);

  const categories = ['Tous', 'Design', 'Photo', 'Architecture'];

  return (
    <section id="projets" className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-bold tracking-tight">6 derniers projets</h2>
            <p className="text-gray-400 mt-2 italic text-lg font-serif">Inspiration imgix : mise en page dynamique & responsive</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-bold uppercase tracking-widest">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`transition-all duration-300 pb-1 border-b-2 ${filter === cat ? 'text-black border-black' : 'text-gray-400 border-transparent hover:text-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
                onClick={() => onSelect(project)}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white p-4 rounded-full scale-50 group-hover:scale-100 transition-transform duration-300">
                      <Search size={20} className="text-black" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-blue-600 transition-colors">{project.title}</h3>
                    <p className="text-sm text-gray-400 uppercase tracking-widest mt-1">{project.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="à propos" className="py-32 bg-[#111] text-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-blue-500 font-bold uppercase tracking-widest text-sm">L'approche</span>
        <h2 className="text-5xl font-bold mt-6 mb-8 tracking-tighter leading-tight">
          La technologie au service de l'esthétique pure.
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          Inspiré par la clarté du design moderne et la performance web, je crée des expériences visuelles qui ne se contentent pas d'être belles, mais qui fonctionnent avec une fluidité absolue.
        </p>
        <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8 text-sm uppercase tracking-widest font-bold">
          <div>
            <p className="text-blue-500 mb-2">Expertise</p>
            <ul>
              <li className="mb-1 text-gray-300">Design Graphique</li>
              <li className="mb-1 text-gray-300">Web design</li>
              <li className="text-gray-300">Dev fronted</li>
            </ul>
          </div>
          <div>
            <p className="text-blue-500 mb-2">Techno</p>
            <ul>
              <li className="mb-1 text-gray-300">Adobe Photoshop & Illustrator</li>
              <li className="mb-1 text-gray-300">Figma & </li>
              <li className="text-gray-300">React & Flutter</li>
            </ul>
          </div>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative aspect-square"
      >
        <div className="absolute inset-0 border border-blue-500 transform translate-x-4 translate-y-4 z-0" />
        <img 
          src="./images/profile.png" 
          alt="Designer Profile"
          className="relative z-10 w-full h-full object-cover rounded-sm grayscale"
        />
      </motion.div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-32 bg-white px-6">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-12">PARLONS <br /> PROJET.</h2>
      <p className="text-xl text-gray-500 mb-12">Prêt à transformer votre vision visuelle en réalité numérique ?</p>
      
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
        <a href="mailto:hello@studio.design" className="flex items-center space-x-3 text-2xl font-bold hover:text-blue-600 transition-colors">
          <Mail />
          <span>mbuvoldi@gmail.com</span>
        </a>
        <div className="flex space-x-6">
          <a href="https://www.instagram.com/voldisymphorien/" className="p-4 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors"><Instagram size={24} /></a>
          <a href="https://www.linkedin.com/in/voldi-mbu-b328a1247/" className="p-4 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors"><Linkedin size={24} /></a>
          <a href="https://mbu-voldi.vercel.app/" className="p-4 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors"><ExternalLink size={24} /></a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-gray-100 text-center text-gray-400 text-xs uppercase tracking-[0.3em]">
    <div className="max-w-7xl mx-auto px-6">
      &copy; 2025 STUDIO DESIGN - FAIT AVEC PASSION ET PRÉCISION.
    </div>
  </footer>
);

const Modal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] bg-white flex flex-col md:flex-row"
    >
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 z-[130] p-3 bg-black text-white rounded-full hover:scale-110 transition-transform"
      >
        <X size={24} />
      </button>

      <div className="w-full md:w-2/3 h-1/2 md:h-full bg-gray-100">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full md:w-1/3 p-12 flex flex-col justify-center bg-white">
        <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">{project.category}</span>
        <h2 className="text-4xl font-black tracking-tight mb-6">{project.title}</h2>
        <p className="text-gray-500 text-lg leading-relaxed mb-8">
          {project.description}
        </p>
        <div className="space-y-4">
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-gray-400 uppercase text-xs">Année</span>
            <span className="font-bold">2025</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-gray-400 uppercase text-xs">Service</span>
            <span className="font-bold">Visual Design</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- APP PRINCIPALE ---

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="antialiased text-[#1a1a1a] selection:bg-blue-100 font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <Gallery onSelect={setSelectedProject} />
        <About />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>
        {selectedProject && (
          <Modal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap');
        html { scroll-behavior: smooth; }
        body { background-color: #fafafa; }
      `}</style>
    </div>
  );
}