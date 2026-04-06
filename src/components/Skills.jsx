const Skills = () => {
  const skills = [
    { category: "Languages", items: ["C++", "C", "Java", "Python", "JavaScript"] },
    { category: "Frontend", items: ["HTML", "CSS", "React.js"] },
    { category: "Backend", items: ["Node.js", "Express", "PHP"] },
    { category: "Database & Tools", items: ["MySQL", "Git", "GitHub"] }
  ];

  return (
    <section id="skills" className="py-24 px-6 lg:px-12 bg-dark-lighter/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="heading-2">Skills & Technologies</h2>
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {skills.map((skillGroup, index) => (
            <div key={index} className="card p-6">
              <h3 className="text-xl font-bold text-text mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-left">
          <p className="text-text-muted mb-4 block">Soft Skills</p>
          <div className="flex flex-wrap justify-start gap-4">
             <span className="px-4 py-2 border border-text/10 rounded-lg text-text font-medium text-sm">Problem-Solving</span>
             <span className="px-4 py-2 border border-text/10 rounded-lg text-text font-medium text-sm">Team Player</span>
             <span className="px-4 py-2 border border-text/10 rounded-lg text-text font-medium text-sm">Adaptability</span>
             <span className="px-4 py-2 border border-text/10 rounded-lg text-text font-medium text-sm">Time Management</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
