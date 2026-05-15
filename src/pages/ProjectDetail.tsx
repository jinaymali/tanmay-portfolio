import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) return <div className="h-screen flex items-center justify-center font-serif text-3xl italic">Project Not Found</div>;

  const nextProject = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <div className="bg-brand-black">
      {/* Hero */}
      <section className="h-screen relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-black/40" />
        </motion.div>
        
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] text-brand-white/70 mb-4 block">
              {project.category} &bull; {project.year}
            </span>
            <h1 className="text-7xl md:text-9xl font-serif tracking-tighter italic leading-tight text-brand-white">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-32 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-20">
          <div className="md:col-span-8">
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-10">Brief</h2>
            <p className="text-2xl md:text-4xl font-serif italic leading-relaxed text-brand-white">
              {project.description}
            </p>
          </div>
          <div className="md:col-span-4 space-y-10">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-4">Talent</h3>
              <p className="text-brand-white font-light text-sm uppercase tracking-widest">Tanmay Dhamal</p>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-4">Agency</h3>
              <p className="text-brand-white font-light text-sm uppercase tracking-widest">Independent</p>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-4">Performance</h3>
              <p className="text-brand-white font-light text-sm uppercase tracking-widest leading-loose">
                Character Study<br />Emotional Range<br />Body Language
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section - Mocking immersive layout */}
      <section className="space-y-6 pb-32">
        <div className="h-screen w-full">
          <img src={project.image} alt="Gallery 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[80vh] px-6">
          <div className="overflow-hidden">
            <img src={project.image} alt="Gallery 2" className="w-full h-full object-cover grayscale brightness-50" referrerPolicy="no-referrer" />
          </div>
          <div className="overflow-hidden">
            <img src={project.image} alt="Gallery 3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Next Up */}
      <Link 
        to={`/project/${nextProject.id}`}
        className="group relative h-[60vh] overflow-hidden flex flex-col items-center justify-center p-6 bg-brand-gray-dark"
      >
        <img 
          src={nextProject.image} 
          alt="Next Project" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 text-center">
          <span className="text-[10px] uppercase tracking-[0.5em] text-brand-gray-soft mb-6 block">Next Project</span>
          <h2 className="text-5xl md:text-8xl font-serif italic group-hover:tracking-wider transition-all duration-700">{nextProject.title}</h2>
          <div className="flex items-center justify-center mt-8 space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xs uppercase tracking-widest">Explore</span>
            <ArrowRight size={20} />
          </div>
        </div>
      </Link>

      <Link to="/portfolio" className="fixed bottom-10 right-10 bg-brand-white text-brand-black p-4 rounded-full shadow-2xl z-50 hover:scale-110 transition-transform">
        <ArrowLeft size={24} />
      </Link>
    </div>
  );
}
