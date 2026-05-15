import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Link } from 'react-router-dom';
import heroImg from '../assets/IMG_0787.JPG';
import aboutImg from '../assets/IMG_0788.JPG';

export default function Home() {
  return (
    <div className="bg-brand-black">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-50 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-transparent to-brand-black" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.4em] text-brand-gray-soft block mb-6">
              Model • Actor • Performer
            </span>
            <h1 className="text-7xl md:text-9xl font-serif tracking-tighter leading-tight mb-8">
              ART OF<br />PRESENCE
            </h1>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4"
        >
          <span className="text-[10px] uppercase tracking-widest text-brand-gray-soft">Scroll</span>
          <ArrowDown size={16} className="text-brand-gray-soft animate-bounce" />
        </motion.div>
      </section>

      {/* Featured Works */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 space-y-6 md:space-y-0">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-4 block">Selected Works</span>
            <h2 className="text-5xl md:text-7xl font-serif tracking-tight">Portfolio</h2>
          </div>
          <Link to="/portfolio" className="group flex items-center space-x-4 border-b border-brand-gray-dark pb-2 hover:border-brand-white transition-colors duration-300">
            <span className="text-xs uppercase tracking-widest">View All Projects</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.slice(0, 3).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group relative aspect-[3/4] overflow-hidden bg-brand-gray-dark rounded-sm"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fullscreen Quote */}
      <section className="h-screen bg-brand-black flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="max-w-4xl"
        >
          <span className="text-5xl md:text-8xl font-serif italic text-brand-white leading-tight">
            &ldquo;Every frame tells a story, and every story is a piece of light captured in time.&rdquo;
          </span>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] bg-brand-gray-dark rounded-sm overflow-hidden"
          >
            <img 
              src={aboutImg} 
              alt="About Profile" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-6 block">Personal Profile</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-8">Tanmay Dhamal</h2>
              <p className="text-brand-gray-soft text-lg leading-relaxed font-light mb-6">
                I am an aspiring actor with a deep passion for performance and storytelling. While I am at the beginning of my professional journey and have not yet worked on formal projects, I am actively training, learning, and preparing myself for opportunities in film, television, and digital media.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-sm font-light tracking-widest uppercase text-brand-gray-soft border-t border-brand-gray-dark pt-8">
                <p><span className="text-brand-white">Age:</span> 16</p>
                <p><span className="text-brand-white">DOB:</span> 08/01/2010</p>
                <p><span className="text-brand-white">Height:</span> 5'10"</p>
                <p><span className="text-brand-white">Weight:</span> 49kg</p>
                <p><span className="text-brand-white">City:</span> Bilimora</p>
                <p><span className="text-brand-white">Country:</span> India</p>
                <p><span className="text-brand-white">Hair:</span> Black</p>
                <p><span className="text-brand-white">Eye:</span> Black</p>
                <p><span className="text-brand-white">Skin Tone:</span> Honey</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-brand-gray-dark">
              <div>
                <span className="block text-2xl font-serif italic mb-4">Special Skills</span>
                <ul className="text-xs space-y-2 text-brand-gray-soft uppercase tracking-widest font-light">
                  <li>Garba</li>
                  <li>Football</li>
                  <li>Driving</li>
                  <li>Training: NCC</li>
                </ul>
              </div>
              <div>
                <span className="block text-2xl font-serif italic mb-4">Contact</span>
                <ul className="text-xs space-y-2 text-brand-gray-soft uppercase tracking-widest font-light">
                  <li>+91 9725356172</li>
                  <li className="lowercase">chandrakantdhamal50@gmail.com</li>
                  <li><a href="https://youtu.be/LOZs9LJ9DGs?si=F0g5NaYGi8CJ7g8h" target="_blank" rel="noopener noreferrer" className="hover:text-brand-white transition-colors underline">Introduction Video</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-brand-gray-dark">
              <p className="text-brand-gray-soft italic font-light">
                "My style: Structured, analytical, and detail-driven. My personality: Curious and dependable."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6 max-w-7xl mx-auto border-t border-brand-gray-dark">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 space-y-6 md:space-y-0">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-4 block">Professional History</span>
            <h2 className="text-5xl md:text-7xl font-serif tracking-tight">Experience</h2>
          </div>
        </div>

        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group flex flex-col md:flex-row justify-between items-center bg-brand-gray-dark/10 p-8 rounded-sm hover:bg-brand-gray-dark/20 transition-colors"
          >
            <div className="text-center md:text-left mb-6 md:mb-0">
              <span className="text-xs text-brand-gray-soft uppercase tracking-widest block mb-2">Short Film / Acting</span>
              <h3 className="text-3xl md:text-4xl font-serif italic">Lead Role Performance</h3>
            </div>
            <a 
              href="https://youtu.be/LOZs9LJ9DGs?si=F0g5NaYGi8CJ7g8h" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-3 border border-brand-white text-xs uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-all"
            >
              Watch Work
            </a>
          </motion.div>


        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-brand-gray-dark/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-6 block">Get in Touch</span>
            <h2 className="text-5xl md:text-7xl font-serif mb-12">Start a Project</h2>
            <div className="space-y-8">
              <a href="mailto:chandrakantdhamal50@gmail.com" className="text-xl md:text-4xl font-serif border-b border-brand-gray-dark pb-2 inline-block hover:border-brand-white transition-colors">
                chandrakantdhamal50@gmail.com
              </a>
              <div className="space-y-4 pt-8">
                <p className="text-brand-gray-soft text-sm uppercase tracking-[0.3em] font-light">
                  Mobile: +91 9725356172
                </p>
                <p className="text-brand-gray-soft text-sm uppercase tracking-[0.3em] font-light">
                  Address: Bilimora, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
