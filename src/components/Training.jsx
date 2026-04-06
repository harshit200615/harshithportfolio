const Training = () => {
  return (
    <section id="training" className="py-24 px-6 lg:px-12 bg-dark-lighter/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="heading-2">Training & Experience</h2>
        
        <div className="mt-8 space-y-8 border-l-2 border-primary/30 ml-3 pl-8 relative">
          
          <div className="relative group">
            <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-dark flex items-center justify-center border-2 border-primary group-hover:bg-primary transition-colors"></span>
            <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors">Data Structures & Algorithms (DSA) Summer Training</h3>
            <p className="text-primary font-medium mb-2">Jun 2025 - Jul 2025</p>
            <p className="text-text-muted">
              Completed an intensive DSA training program focused on core concepts such as arrays, linked lists, stacks, queues, trees, graphs, sorting, and algorithmic problem-solving techniques. Practiced implementing solutions, applying recursion, dynamic programming, and greedy algorithms, and optimizing code for performance.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Training;
