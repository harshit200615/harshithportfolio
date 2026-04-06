import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'Rojgar – Job searching Platform',
      description: 'An end-to-end recruitment system designed to connect job seekers with employers through a streamlined, intuitive, and responsive web interface featuring job listings, user profiles, and application management. Created a secure platform that improves job-search efficiency and organized application tracking.',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      github: 'https://github.com/harshit200615/int219/tree/main/Rozgar.com/Rozgar.com',
      live: '#'
    },
    {
      title: 'Student Management System',
      description: 'Developed a comprehensive system designed to manage student records, academic information, attendance, and administrative tasks through a centralized and user-friendly web platform. Integrated features for attendance tracking, performance monitoring, and record management.',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      github: 'https://github.com/venkataakhil05/student-record-management-system-',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 lg:px-12">
      <div className="container mx-auto max-w-5xl">
        <h2 className="heading-2">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {projects.map((project, index) => (
            <div key={index} className="card p-8 flex flex-col justify-between group h-full">
              <div>
                <div className="flex justify-between items-center mb-6 text-text-muted">
                  <div className="text-4xl text-primary">📁</div>
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub Link"><FiGithub size={24}/></a>
                  </div>
                </div>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="block focus:outline-none">
                  <h3 className="text-2xl font-bold text-text group-hover:text-primary transition-colors mb-4">{project.title}</h3>
                </a>
                <p className="text-text-muted mb-6 line-clamp-4 hover:line-clamp-none transition-all">{project.description}</p>
              </div>
              <ul className="flex flex-wrap gap-4 text-sm font-medium text-text-muted mt-4 pt-4 border-t border-text/5">
                {project.tech.map((techItem, i) => (
                  <li key={i} className="text-primary/90">{techItem}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
