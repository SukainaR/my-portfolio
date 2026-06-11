import { motion } from 'framer-motion';

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative bg-dark-surface rounded-xl overflow-hidden border border-accent-emerald/20 hover:border-accent-emerald/50 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-accent-emerald/20 to-accent-indigo/20">
        <div className="w-full h-full bg-dark-surface/50 flex items-center justify-center">
          <span className="text-accent-emerald/40 text-4xl">📸</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-dark-text group-hover:text-accent-emerald transition-colors">
            {project.title}
          </h3>
          <span className="text-sm text-dark-text/50">{project.year}</span>
        </div>

        <p className="text-dark-text/70 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs bg-accent-emerald/10 text-accent-emerald rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-3 py-2 text-sm bg-accent-emerald/10 text-accent-emerald rounded-lg hover:bg-accent-emerald/20 transition-colors text-center"
          >
            GitHub
          </a>
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-3 py-2 text-sm border border-accent-emerald/30 text-accent-emerald rounded-lg hover:bg-accent-emerald/10 transition-colors text-center"
          >
            Live
          </a>
        </div>
      </div>
    </motion.div>
  );
}