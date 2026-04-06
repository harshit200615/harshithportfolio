const Education = () => {
  const educationList = [
    {
      institution: "Lovely Professional University (Punjab, India)",
      degree: "Bachelor of Technology",
      field: "Computer Science and Engineering",
      date: "Since August 2023",
      score: "CGPA: 6.8"
    },
    {
      institution: "MP&EV English Medium School (Visakhapatnam)",
      degree: "Intermediate",
      field: "MPC",
      date: "April 2021 - March 2023",
      score: "Percentage: 78%"
    },
    {
      institution: "Sri Chaitanya Techno School (Visakhapatnam)",
      degree: "Matriculation",
      field: "General",
      date: "April 2020 - March 2020",
      score: "Percentage: 98%"
    }
  ];

  return (
    <section id="education" className="py-24 px-6 lg:px-12">
      <div className="container mx-auto max-w-5xl">
        <h2 className="heading-2">Education</h2>
        
        <div className="mt-8 space-y-8 border-l-2 border-primary/30 ml-3 pl-8 relative">
          {educationList.map((edu, index) => (
            <div key={index} className="relative group">
              <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-dark flex items-center justify-center border-2 border-primary group-hover:bg-primary transition-colors"></span>
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center">
                <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors">{edu.institution}</h3>
                <span className="text-primary font-medium text-sm mt-1 sm:mt-0">{edu.date}</span>
              </div>
              <p className="text-text font-medium text-lg mt-2">{edu.degree} {edu.field && `- ${edu.field}`}</p>
              <p className="text-text-muted font-medium mt-1">{edu.score}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
