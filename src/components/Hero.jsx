import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import profileImage from '../assets/profile.png';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-24 px-6 lg:px-12 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <span className="text-primary font-medium tracking-wider">WELCOME TO MY PORTFOLIO</span>
          <h1 className="heading-1">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Harshit Kumar Ramadevu</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-text-muted">
            Full Stack Developer & Problem Solver
          </h2>
          <p className="text-text-muted text-lg leading-relaxed max-w-xl">
            Passionate about coding, algorithms, and building seamless web applications. Experienced in modern development stacks and focused on delivering robust software solutions.
          </p>
          
          <div className="flex gap-4 mt-2">
            <a href="https://github.com/harshit200615" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors p-2 bg-text/5 rounded-full" aria-label="GitHub">
              <FiGithub size={22} />
            </a>
            <a href="https://www.linkedin.com/in/harshitkumar77/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors p-2 bg-text/5 rounded-full" aria-label="LinkedIn">
              <FiLinkedin size={22} />
            </a>
            <a href="mailto:harshitkumarramadevu77@gmail.com" className="text-text-muted hover:text-primary transition-colors p-2 bg-text/5 rounded-full" aria-label="Email">
              <FiMail size={22} />
            </a>
          </div>

          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#contact" className="btn-primary">Get In Touch</a>
            <a href="#projects" className="btn-outline">View Projects</a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-text/10 relative shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 mix-blend-overlay"></div>
            <img 
              src={profileImage} 
              alt="Harshit Kumar Ramadevu" 
              className="w-full h-full object-cover object-[center_25%] transition-transform duration-500 hover:scale-105" 
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
