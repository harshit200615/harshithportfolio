import { useState } from 'react';

const Contact = () => {
  const [result, setResult] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    
    const elements = event.target.elements;
    const formDataObj = {
      name: elements.name.value,
      email: elements.email.value,
      message: elements.message.value,
      _subject: elements.subject ? elements.subject.value : "New Submission from Portfolio"
    };

    try {
      const response = await fetch("https://formsubmit.co/ajax/harshitkumarramadevu77@gmail.com", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(formDataObj)
      });

      const data = await response.json();

      if (data.success === "true" || data.success === true) {
        setResult("✅ Form Submitted Successfully!");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult("❌ Error submitting form. Please try again.");
      }
    } catch(err) {
      console.log("Error", err);
      setResult("❌ Error submitting form. Please try again.");
    }
    
    // Clear message after 5 seconds
    setTimeout(() => setResult(''), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 bg-dark-lighter/30">
      <div className="container mx-auto max-w-5xl text-left">
        <h2 className="heading-2">Let's Connect</h2>
        <p className="text-text-muted text-lg mb-12 max-w-2xl">
          Currently open to new opportunities and interesting collaborations. Reach out if you have a project in mind or just want to chat. I'll try my best to get back to you!
        </p>

        <form onSubmit={onSubmit} className="text-left space-y-6">
          <input type="hidden" name="subject" value="New Submission from Portfolio" />
          <input type="hidden" name="from_name" value="Portfolio Notification" />
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-muted mb-2">Name</label>
              <input type="text" name="name" id="name" required className="w-full bg-dark border border-text/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors" placeholder="Your Name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-muted mb-2">Email</label>
              <input type="email" name="email" id="email" required className="w-full bg-dark border border-text/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-text-muted mb-2">Message</label>
            <textarea name="message" id="message" required rows="5" className="w-full bg-dark border border-text/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors" placeholder="Your message here..."></textarea>
          </div>
          <button type="submit" className="w-full btn-primary py-4 text-lg justify-center">Send Message</button>
          
          {result && <p className="text-accent text-center font-medium mt-4">{result}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
