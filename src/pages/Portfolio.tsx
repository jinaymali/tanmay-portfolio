import { motion } from 'motion/react';
import { PROJECTS } from '../constants';

export default function Portfolio() {

  return (

    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto min-h-screen">

      {/* HEADER */}

      <div className="mb-20 text-center">

        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gray-soft mb-6 block">
          Archive
        </span>

        <h1 className="text-6xl md:text-8xl font-serif mb-12">
          Portfolio
        </h1>

      </div>

      {/* PORTFOLIO GRID */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {PROJECTS.map((project, index) => (

          <motion.div
            key={project.id}

            initial={{ opacity: 0, y: 40 }}

            whileInView={{
              opacity: 1,
              y: 0
            }}

            viewport={{ once: true }}

            transition={{
              duration: 0.5,
              delay: index * 0.05,
              ease: [0.22, 1, 0.36, 1]
            }}

            className="group"
          >

            <div className="overflow-hidden rounded-sm bg-brand-gray-dark">

              <img
                src={project.image}
                alt={project.title}

                loading="lazy"

                className="
                  w-full
                  aspect-[4/5]
                  object-cover
                  transition-transform
                  duration-500
                  ease-out
                  group-hover:scale-[1.03]
                "

                referrerPolicy="no-referrer"
              />

            </div>

          </motion.div>

        ))}

      </div>

    </div>

  );

}