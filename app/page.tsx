'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  ChevronUp, 
  Mail, 
  Linkedin, 
  Github, 
  Globe,
  Code,
  Briefcase,
  Award,
  FileText,
  Rocket,
  User,
  ExternalLink
} from 'lucide-react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [particles, setParticles] = useState<Array<{ left: number; top: number; duration: number; delay: number }>>([]);
  const totalSlides = 8;

  // Generar partículas solo en el cliente
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  // Navegación con teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Navegación con rueda del mouse
  useEffect(() => {
    let lastScrollTime = 0;
    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime < 1000) return; // Throttle
      
      if (e.deltaY > 0 && currentSlide < totalSlides - 1) {
        setCurrentSlide(currentSlide + 1);
        lastScrollTime = now;
      } else if (e.deltaY < 0 && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
        lastScrollTime = now;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      y: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="relative w-screen h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#0a0a0f] overflow-hidden">
      {/* Fondo animado con partículas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Indicadores de slides */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {[...Array(totalSlides)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === i
                ? 'bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50'
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Navegación */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-4">
        <button
          onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
          disabled={currentSlide === 0}
          className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 disabled:opacity-30 hover:bg-white/20 transition-all"
        >
          <ChevronUp size={24} />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1))}
          disabled={currentSlide === totalSlides - 1}
          className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 disabled:opacity-30 hover:bg-white/20 transition-all"
        >
          <ChevronDown size={24} />
        </button>
      </div>

      {/* Slides */}
      <AnimatePresence mode="wait" custom={currentSlide}>
        <motion.div
          key={currentSlide}
          custom={currentSlide}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            y: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="absolute inset-0 flex items-center justify-center p-8"
        >
          {currentSlide === 0 && <Slide1Portada />}
          {currentSlide === 1 && <Slide2Perfil />}
          {currentSlide === 2 && <Slide3CV />}
          {currentSlide === 3 && <Slide4Proyectos />}
          {currentSlide === 4 && <Slide5Experiencia />}
          {currentSlide === 5 && <Slide6Servicios />}
          {currentSlide === 6 && <Slide7Certificaciones />}
          {currentSlide === 7 && <Slide8Carta />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Slide 1: Portada Profesional
function Slide1Portada() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 text-center max-w-4xl">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="relative"
      >
        <div className="w-40 h-40 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 p-1">
          <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
            <User size={80} className="text-cyan-400" />
          </div>
        </div>
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-600/30 blur-xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
          Matías Poirier
        </h1>
        <p className="text-2xl text-gray-300 mb-8">
          Desarrollador Fullstack | Estudiante de Ingeniería en Ciencias de la Computación
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex gap-6"
      >
        <a
          href="mailto:poiriermatias@gmail.com"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
        >
          <Mail size={20} />
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/matías-poirier-70264434b/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
        >
          <Linkedin size={20} />
          LinkedIn
        </a>
        <a
          href="https://github.com/matipoirierg"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
        >
          <Github size={20} />
          GitHub
        </a>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-gray-400 mt-4"
      >
        Desliza hacia abajo o usa las flechas para explorar mi portafolio
      </motion.p>
    </div>
  );
}

// Slide 2: Perfil Profesional
function Slide2Perfil() {
  return (
    <div className="max-w-5xl w-full">
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4 mb-6">
          <User size={40} className="text-cyan-400" />
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Perfil Profesional
          </h2>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-cyan-400 mb-4">Sobre Mí</h3>
          <p className="text-gray-300 leading-relaxed">
            Desarrollador Fullstack con experiencia en la creación de plataformas impulsadas por 
            inteligencia artificial para la optimización de procesos de selección de talento. 
            Apasionado por la innovación tecnológica, la automatización de flujos de trabajo y el 
            diseño de interfaces centradas en el usuario. Poseo una sólida base en arquitectura de 
            software, trabajo ágil (Scrum) y desarrollo con tecnologías modernas. Actualmente 
            cursando el último año de Ingeniería en Ciencias de la Computación en la Universidad 
            Andrés Bello.
          </p>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-purple-400 mb-4">Habilidades Técnicas</h3>
          <div className="flex flex-wrap gap-3">
            {['TypeScript', 'JavaScript', 'Angular', 'React', 'Next.js', 'Node.js', 'Tailwind CSS', 'MongoDB', 'AWS', 'OpenAI API'].map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 text-cyan-400"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-pink-400 mb-4">Habilidades Blandas</h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-pink-400"></span>
              Trabajo en equipo y colaboración
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-pink-400"></span>
              Comunicación efectiva
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-pink-400"></span>
              Resolución de problemas
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-pink-400"></span>
              Adaptabilidad y aprendizaje continuo
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-cyan-400 mb-4">Áreas de Interés</h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-3">
              <Code size={20} className="text-cyan-400" />
              Desarrollo Fullstack
            </li>
            <li className="flex items-center gap-3">
              <Rocket size={20} className="text-cyan-400" />
              Inteligencia Artificial y Automatización
            </li>
            <li className="flex items-center gap-3">
              <Globe size={20} className="text-cyan-400" />
              Cloud Computing (AWS)
            </li>
            <li className="flex items-center gap-3">
              <Award size={20} className="text-cyan-400" />
              UX/UI y Diseño de Interfaces
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

// Slide 3: Curriculum Vitae
function Slide3CV() {
  return (
    <div className="max-w-5xl w-full h-[80vh] overflow-y-auto pr-4">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4">
          <FileText size={40} className="text-cyan-400" />
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Curriculum Vitae
          </h2>
        </div>
      </motion.div>

      <div className="space-y-8">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-3xl font-bold text-cyan-400 mb-6">Experiencia Laboral</h3>
          <div className="space-y-6">
            <div className="border-l-2 border-cyan-400 pl-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-white">Fullstack Developer</h4>
                <span className="text-gray-400">2024 - Presente</span>
              </div>
              <p className="text-cyan-400 mb-2">42Labs</p>
              <ul className="text-gray-300 space-y-2">
                <li>• Diseño y desarrollo de plataforma web con IA para análisis y gestión automatizada de currículums</li>
                <li>• Optimización de procesos de selección de talento, reduciendo significativamente tiempos de contratación</li>
                <li>• Implementación de consultas en lenguaje natural, filtros avanzados y análisis de datos</li>
                <li>• Stack: Angular, Tailwind CSS, AWS (Lambda, API Gateway, S3, DynamoDB, CloudFront), Node.js, TypeScript, OpenAI API</li>
              </ul>
            </div>

            <div className="border-l-2 border-purple-400 pl-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-white">Fullstack Freelance Developer</h4>
                <span className="text-gray-400">2023 - 2024</span>
              </div>
              <p className="text-purple-400 mb-2">Domclicka</p>
              <ul className="text-gray-300 space-y-2">
                <li>• Rediseño completo del sitio web con enfoque en experiencia de usuario (UX)</li>
                <li>• Optimización SEO mejorando el tráfico orgánico</li>
                <li>• Aumento de conversión de visitas a ventas</li>
                <li>• Stack: Next.js, React, Tailwind CSS, TypeScript, MongoDB</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-3xl font-bold text-purple-400 mb-6">Educación</h3>
          <div className="space-y-6">
            <div className="border-l-2 border-purple-400 pl-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-white">Ingeniería en Ciencias de la Computación</h4>
                <span className="text-gray-400">2020 - 2025</span>
              </div>
              <p className="text-purple-400 mb-2">Universidad Andrés Bello</p>
              <p className="text-gray-300">Último año en curso</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-3xl font-bold text-pink-400 mb-6">Logros Destacados</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              'Plataforma IA para gestión de CVs',
              'Optimización de procesos con IA',
              'Inglés avanzado (C2)',
              'Metodologías ágiles (Scrum)',
            ].map((logro, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-xl p-4 border border-pink-400/30"
              >
                <Award size={24} className="text-pink-400 flex-shrink-0" />
                <span className="text-gray-300">{logro}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Slide 4: Proyectos Destacados
function Slide4Proyectos() {
  const proyectos = [
    {
      nombre: 'Plataforma IA para Gestión de CVs',
      descripcion: 'Plataforma web con inteligencia artificial para la estandarización, análisis y gestión automatizada de currículums. Sistema que optimiza el proceso de selección de talento con consultas en lenguaje natural y filtros avanzados.',
      tecnologias: ['Angular', 'Node.js', 'TypeScript', 'AWS', 'OpenAI API'],
      rol: 'Fullstack Developer',
      resultado: 'Reducción significativa en tiempos de contratación',
      link: 'https://github.com/matipoirierg',
    },
    {
      nombre: 'Rediseño Domclicka',
      descripcion: 'Rediseño completo del sitio web corporativo con enfoque en experiencia de usuario (UX) y optimización para motores de búsqueda (SEO), mejorando significativamente las métricas de conversión.',
      tecnologias: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'MongoDB'],
      rol: 'Fullstack Freelance Developer',
      resultado: 'Mejora en tráfico orgánico y conversión',
      link: 'https://github.com/matipoirierg',
    },
  ];

  return (
    <div className="max-w-6xl w-full h-[80vh] overflow-y-auto pr-4">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4">
          <Code size={40} className="text-cyan-400" />
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Proyectos Destacados
          </h2>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {proyectos.map((proyecto, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2 + i * 0.2, type: 'spring' }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-cyan-400/50 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                {proyecto.nombre}
              </h3>
              <a
                href={proyecto.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
              >
                <ExternalLink size={20} />
              </a>
            </div>

            <p className="text-gray-300 mb-4 leading-relaxed">{proyecto.descripcion}</p>

            <div className="mb-4">
              <p className="text-sm text-gray-400 mb-2">Tecnologías:</p>
              <div className="flex flex-wrap gap-2">
                {proyecto.tecnologias.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 text-cyan-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-gray-300">
                <span className="text-purple-400 font-semibold">Rol:</span> {proyecto.rol}
              </p>
              <p className="text-gray-300">
                <span className="text-pink-400 font-semibold">Resultado:</span> {proyecto.resultado}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Slide 5: Experiencia Profesional
function Slide5Experiencia() {
  return (
    <div className="max-w-5xl w-full h-[80vh] overflow-y-auto pr-4">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4">
          <Briefcase size={40} className="text-cyan-400" />
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Experiencia en Práctica Profesional
          </h2>
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 mb-6"
      >
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Briefcase size={40} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">42Labs</h3>
                <p className="text-cyan-400 text-lg">Fullstack Developer | Desarrollo de plataforma con IA</p>
              </div>
              <span className="text-gray-400">2024 - Presente</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Empresa especializada en soluciones tecnológicas innovadoras, enfocada en la optimización 
              de procesos mediante inteligencia artificial y automatización de flujos de trabajo para 
              la gestión de talento humano.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-cyan-400 mb-6">Actividades Realizadas</h3>
          <ul className="space-y-4 text-gray-300">
            <li className="flex gap-3">
              <span className="text-cyan-400 font-bold">•</span>
              <span>Diseño y desarrollo de plataforma web con IA para estandarización de currículums</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400 font-bold">•</span>
              <span>Implementación de consultas en lenguaje natural mediante OpenAI API</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400 font-bold">•</span>
              <span>Desarrollo de infraestructura serverless con AWS (Lambda, API Gateway, S3, DynamoDB)</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400 font-bold">•</span>
              <span>Creación de interfaces con Angular y Tailwind CSS</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400 font-bold">•</span>
              <span>Optimización de procesos de análisis y gestión de datos</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-purple-400 mb-6">Logros y Aprendizajes</h3>
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl p-4 border border-cyan-400/30">
              <h4 className="font-bold text-white mb-2">🎯 Impacto</h4>
              <p className="text-gray-300 text-sm">
                Optimización significativa de procesos de selección de talento mediante IA, 
                reduciendo tiempos de contratación y mejorando la toma de decisiones
              </p>
            </div>
            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-400/30">
              <h4 className="font-bold text-white mb-2">📚 Aprendizaje Clave</h4>
              <p className="text-gray-300 text-sm">
                Integración práctica de inteligencia artificial (OpenAI API) para resolver 
                problemas complejos de negocio y arquitectura serverless en AWS
              </p>
            </div>
            <div className="bg-gradient-to-r from-pink-500/10 to-cyan-500/10 rounded-xl p-4 border border-pink-400/30">
              <h4 className="font-bold text-white mb-2">🚀 Innovación</h4>
              <p className="text-gray-300 text-sm">
                Desarrollo de sistema completo de análisis de datos con consultas en lenguaje 
                natural y filtros avanzados para gestión automatizada
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Slide 6: Servicios
function Slide6Servicios() {
  const servicios = [
    {
      icono: Globe,
      titulo: 'Desarrollo Fullstack',
      descripcion: 'Aplicaciones web modernas y responsivas con Angular, React y Next.js, optimizadas para rendimiento y experiencia de usuario.',
      items: ['Angular/React/Next.js', 'TypeScript/JavaScript', 'UI/UX Design', 'SEO & Performance'],
    },
    {
      icono: Rocket,
      titulo: 'Soluciones con IA',
      descripcion: 'Integración de inteligencia artificial para automatización de procesos y análisis de datos.',
      items: ['OpenAI API', 'Procesamiento de lenguaje natural', 'Automatización de flujos', 'Análisis de datos'],
    },
    {
      icono: Code,
      titulo: 'Cloud & AWS',
      descripcion: 'Arquitectura serverless y gestión de servicios en la nube con AWS.',
      items: ['AWS Lambda', 'API Gateway', 'S3 & DynamoDB', 'CloudFront'],
    },
    {
      icono: Award,
      titulo: 'Desarrollo Backend',
      descripcion: 'APIs robustas y escalables con Node.js y gestión de bases de datos.',
      items: ['Node.js/TypeScript', 'MongoDB', 'RESTful APIs', 'Arquitectura de software'],
    },
  ];

  return (
    <div className="max-w-6xl w-full h-[80vh] overflow-y-auto pr-4">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4">
          <Rocket size={40} className="text-cyan-400" />
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Servicios Profesionales
          </h2>
        </div>
        <p className="text-gray-400 text-lg mt-4">
          Soluciones tecnológicas de alta calidad como profesional independiente o dentro de tu empresa
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {servicios.map((servicio, i) => (
          <motion.div
            key={i}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-cyan-400/50 transition-all hover:scale-105"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-600/20 border border-cyan-400/30">
                <servicio.icono size={32} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{servicio.titulo}</h3>
                <p className="text-gray-300">{servicio.descripcion}</p>
              </div>
            </div>
            <div className="space-y-2">
              {servicio.items.map((item, j) => (
                <motion.div
                  key={j}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 + j * 0.05 }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"></span>
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Slide 7: Certificaciones
function Slide7Certificaciones() {
  const certificaciones = [
    {
      nombre: 'Computer Science',
      institucion: 'Universidad Andrés Bello',
      fecha: '2020 - 2025',
      nivel: 'En curso',
    },
    {
      nombre: 'Certificación de Inglés',
      institucion: 'Nivel C2',
      fecha: 'Avanzado',
      nivel: 'Certificado',
    },
    {
      nombre: 'Metodologías Ágiles',
      institucion: 'Scrum Framework',
      fecha: 'Aplicado',
      nivel: 'Profesional',
    },
    {
      nombre: 'AWS Cloud Services',
      institucion: 'Amazon Web Services',
      fecha: 'Experiencia práctica',
      nivel: 'Aplicado',
    },
  ];

  return (
    <div className="max-w-5xl w-full h-[80vh] overflow-y-auto pr-4">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-4">
          <Award size={40} className="text-cyan-400" />
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Certificaciones y Reconocimientos
          </h2>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {certificaciones.map((cert, i) => (
          <motion.div
            key={i}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:border-cyan-400/50 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-600/20">
                <Award size={24} className="text-cyan-400" />
              </div>
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 text-cyan-400 text-sm">
                {cert.nivel}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{cert.nombre}</h3>
            <p className="text-purple-400 mb-2">{cert.institucion}</p>
            <p className="text-gray-400 text-sm">{cert.fecha}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
      >
        <h3 className="text-2xl font-bold text-cyan-400 mb-6">Otros Reconocimientos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Plataforma IA en producción',
            'Optimización de procesos con IA',
            'Trabajo remoto y presencial',
            'Portfolio en GitHub',
          ].map((reconocimiento, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex items-center gap-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-xl p-4 border border-pink-400/30"
            >
              <span className="text-2xl">🏆</span>
              <span className="text-gray-300">{reconocimiento}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// Slide 8: Carta de Presentación
function Slide8Carta() {
  return (
    <div className="max-w-4xl w-full h-[80vh] overflow-y-auto pr-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring' }}
        className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-12"
      >
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Carta de Presentación
          </h2>
          <p className="text-gray-400">Para potenciales empleadores</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-6 text-gray-300 leading-relaxed"
        >
          <p className="text-lg">Estimado/a reclutador/a,</p>

          <p>
            Soy Matías Poirier, Desarrollador Fullstack y estudiante de último año de Ingeniería 
            en Ciencias de la Computación en la Universidad Andrés Bello. Cuento con experiencia 
            en el diseño y desarrollo de plataformas web innovadoras, especializándome en la 
            optimización de procesos mediante inteligencia artificial.
          </p>

          <p>
            Mi trayectoria incluye la creación de un sistema integral en 42Labs para la gestión 
            automatizada de currículums, utilizando un stack moderno que abarca Angular, Node.js, 
            TypeScript, múltiples servicios de AWS y la integración de la API de OpenAI. Complemento 
            esto con mi experiencia como freelance para Domclicka, donde rediseñé un sitio web con 
            Next.js y React, enfocándome en la mejora de la experiencia de usuario (UX) y la 
            optimización SEO.
          </p>

          <p>
            Mis fortalezas incluyen una sólida base en arquitectura de software, el desarrollo de 
            interfaces intuitivas centradas en el usuario (UI/UX) y una gran capacidad para trabajar 
            en entornos ágiles bajo la metodología Scrum. Mi principal diferenciador es mi habilidad 
            para integrar soluciones de inteligencia artificial de manera práctica para resolver 
            problemas de negocio complejos. Además, poseo un nivel de inglés avanzado (C2) y un 
            manejo robusto de servicios en la nube como AWS, Vercel y Render.
          </p>

          <p>
            Mi objetivo profesional es unirme a una organización innovadora donde pueda aplicar mi 
            pasión por la innovación y el desarrollo de software, junto a mis conocimientos en 
            automatización e IA, para desarrollar productos tecnológicos de alto impacto, contribuyendo 
            a la vanguardia del sector y al diseño de soluciones que definan el futuro de la industria.
          </p>

          <p className="text-lg mt-8">
            Quedo a su disposición,
            <br />
            <span className="text-cyan-400 font-bold text-xl">Matías Poirier</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 pt-8 border-t border-white/10 flex justify-center"
        >
          <a
            href="mailto:poiriermatias@gmail.com"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 transition-all"
          >
            <Mail size={20} />
            Contáctame
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}
