import { FiExternalLink } from 'react-icons/fi';

const Certifications = () => {
  const certs = [
    { title: "Cloud Computing", source: "NPTEL", date: "", link: "https://drive.google.com/file/d/1apitv9q9KK-oFQDtQYjFYD_O01KG8dmY/view?usp=sharing" },
    { title: "Coding Wise", source: "Coding Wise", date: "", link: "https://drive.google.com/file/d/13Wxek2RtFcHL4dr0eiArQx_BF6xJaIoz/view?usp=sharing" },
    { title: "Digital Systems", source: "Coursera", date: "", link: "https://drive.google.com/file/d/1LRGrYeAmpB27UoK0IBzjLrItX_MtrEOv/view?usp=sharing" }
  ];

  return (
    <section id="certifications" className="py-24 px-6 lg:px-12">
      <div className="container mx-auto max-w-5xl">
        <h2 className="heading-2">Certifications</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {certs.map((cert, i) => (
            <div key={i} className="card p-6 flex flex-col justify-between">
              <div>
                <div className="text-accent mb-4 flex justify-between items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors">
                      <FiExternalLink size={20} />
                    </a>
                  )}
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{cert.title}</h3>
              </div>
              <p className="text-text-muted text-sm mt-4 border-t border-text/5 pt-2">{cert.source} • {cert.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
