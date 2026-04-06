const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-6 lg:px-12 bg-dark-lighter/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="heading-2">Achievements</h2>
        
        <div className="mt-8 space-y-8 border-l-2 border-primary/30 ml-3 pl-8 relative">
          
          <div className="relative group">
            <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-dark flex items-center justify-center border-2 border-primary group-hover:bg-primary transition-colors"></span>
            <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors">HackerRank 4-Star Programmer</h3>
            <p className="text-primary font-medium mb-2">2024 - 2025</p>
            <p className="text-text-muted">
              Earned a 4-star rating in Python and a 4-star rating in C++ on HackerRank, validating strong logical reasoning and mastery in programming logic.
            </p>
          </div>

          <div className="relative group">
            <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-dark flex items-center justify-center border-2 border-primary group-hover:bg-primary transition-colors"></span>
            <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors">LeetCode 50+ Days Badge</h3>
            <p className="text-primary font-medium mb-2">2025</p>
            <p className="text-text-muted">
              Maintained an active 50+ days consistency streak on LeetCode, showing strong dedication to continuous learning and advanced algorithmic problem solving.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;
