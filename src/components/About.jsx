const About = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-dark-lighter/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="heading-2">About Me</h2>
        <div className="text-text-muted text-lg leading-relaxed space-y-6">
          <p>
            Hello! I'm Harshit Kumar Ramadevu, a passionate software developer who enjoys solving complex problems and building robust applications. My journey in technology has equipped me with a strong foundation in both frontend and backend development.
          </p>
          <p>
            I focus on creating accessible, inclusive products and logical, scalable backend architectures. I've built hands-on projects ranging from job searching platforms to comprehensive management systems, optimizing for seamless user interaction and high performance.
          </p>
          <p>
            Here are a few diverse technologies and tools I've been working with, combined with my problem-solving soft skills:
          </p>
          <ul className="grid grid-cols-2 gap-2 mt-4 text-text">
            <li className="flex items-center gap-2"><span className="text-primary">▹</span> C++, C, Java</li>
            <li className="flex items-center gap-2"><span className="text-primary">▹</span> JavaScript, Python</li>
            <li className="flex items-center gap-2"><span className="text-primary">▹</span> HTML & CSS</li>
            <li className="flex items-center gap-2"><span className="text-primary">▹</span> React.js, Node.js</li>
            <li className="flex items-center gap-2"><span className="text-primary">▹</span> MySQL, PHP</li>
            <li className="flex items-center gap-2"><span className="text-primary">▹</span> Data Structures & Algorithms</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
