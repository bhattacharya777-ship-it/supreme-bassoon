import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Mail, FileText, Linkedin, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import './App.css';

// Case Study Pages
import LongTermRewards from './pages/LongTermRewards';
import ContentDesignSystem from './pages/ContentDesignSystem';
import ImprovingFilters from './pages/ImprovingFilters';
import GlobalAuthorities from './pages/GlobalAuthorities';

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-gray-200/50' : 'bg-transparent'}`}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
            Sudip Bhattacharya
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
            <Link to="/case-study/global-authorities" className="text-sm text-muted-foreground hover:text-primary transition-colors">Work</Link>
            <Link to="/#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} />
    </> : <Menu size={20} />
    </>}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-6 py-4 space-y-3">
            <Link to="/" className="block text-sm py-2" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/case-study/global-authorities" className="block text-sm text-muted-foreground py-2" onClick={() => setIsOpen(false)}>Work</Link>
            <Link to="/#contact" className="block text-sm text-muted-foreground py-2" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center pt-14">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-caption uppercase tracking-wider text-primary font-medium mb-6 animate-fade-in">
          UX Writer & Content Designer
        </p>
        <h1 className="text-display-sm md:text-display font-semibold tracking-tight mb-8 animate-fade-in animation-delay-100">
          I have always wanted to become a writer—and I am glad to have fulfilled that dream.
        </h1>
        <p className="text-body text-muted-foreground max-w-2xl mb-10 animate-fade-in animation-delay-200">
          Today, I write clear, effective micro-copy that helps millions of users navigate interfaces. 
          I started my career by focusing on words, but now I am more interested in developing 
          holistic content strategies and great design for companies looking to make an impact.
        </p>
        <p className="text-title-1 text-foreground mb-10 animate-fade-in animation-delay-300">
          Let us write humanely for human experiences.
        </p>
        
        {/* CTA to case studies */}
        <div className="animate-fade-in animation-delay-300">
          <Button asChild size="lg" className="group hover:scale-105 transition-transform">
            <Link to="/case-study/global-authorities">
              View my work
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
    </>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Awards() {
  const awards = [
    { year: '2020', title: 'Digital Innovation Award', org: 'PwC', description: 'For automating audit tasks for the team' },
    { year: '2024', title: 'Star Performer Award', org: 'Reliance Jio', description: 'For setting content guidelines and standards' },
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-headline font-semibold mb-4">Career Awards</h2>
        <p className="text-body text-muted-foreground mb-12 max-w-xl">
          Recognition for excellence in content design, UX writing, and digital innovation across my career.
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
          {awards.map((award, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
              <p className="text-caption text-primary font-medium mb-2">{award.year}</p>
              <h3 className="text-title-2 font-semibold mb-1">{award.title}</h3>
              <p className="text-body-sm text-muted-foreground mb-2">{award.org}</p>
              <p className="text-body-sm text-muted-foreground">{award.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote: "Sudip is a highly motivated and diligent employee, with excellent skills in language editing and design. He is extremely open to constructive feedback, and adopts the same in his day-to-day work.",
      author: "Anindita S.",
      role: "Senior Manager at PwC"
    },
    {
      quote: "Sudip joined the company without any background in design but proactively upskilled himself to meet the requirements. He was instrumental in streamlining the business process.",
      author: "Oishee B.",
      role: "Senior Associate at PwC, now at Salesforce"
    },
    {
      quote: "Sudip's vocal about his ideas, backing them with data, and remains open to feedback, making him a highly collaborative team player.",
      author: "Akhil P.",
      role: "Assistant Manager at Western Union, now at EPAM Systems"
    },
    {
      quote: "Sudip has a deep understanding of user behavior and uses empathy to craft copy that resonates with users. His talent for simplifying complex processes is highly commendable.",
      author: "Pushkar P.",
      role: "UI Designer at Reliance, now at Delta Airlines"
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-headline font-semibold mb-4">What People Say</h2>
        <p className="text-body text-muted-foreground mb-12 max-w-xl">
          Feedback from colleagues and managers I have worked with across different organizations.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
              <p className="text-body text-foreground/90 mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">{testimonial.author[0]}</span>
                </div>
                <div>
                  <p className="text-body-sm font-medium">{testimonial.author}</p>
                  <p className="text-caption text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  const caseStudies = [
    {
      title: "Global Authorities",
      company: "JPMorgan Chase",
      description: "Building content influence and advocacy for a high-risk fintech workflow. Stabilised language, reduced ambiguity, and embedded content thinking into product processes.",
      tags: ["Content Strategy", "Fintech"],
      link: "/case-study/global-authorities",
      stats: "2024 - Present",
      readTime: "10 min read"
    },
    {
      title: "Long-term Rewards",
      company: "AJIO Business",
      description: "Redesigning a rewards event to improve user engagement and clarity. Increased customer acquisition by 15% with an average order value of Rs. 17,000.",
      tags: ["UX Writing", "Content Design"],
      link: "/case-study/long-term-rewards",
      stats: "Feb - Aug 2023",
      readTime: "15 min read"
    },
    {
      title: "Content Design System",
      company: "Swadesh",
      description: "Building a comprehensive content design system from inception, establishing voice and tone, writing guidelines, and standardized content patterns.",
      tags: ["Content Strategy", "Design System"],
      link: "/case-study/content-design-system",
      stats: "2023",
      readTime: "15 min read"
    },
    {
      title: "Improving Filters and Navigation",
      company: "Swadesh",
      description: "Optimizing product listing page filters to enhance user navigation. Achieved 50% increase in time spent on PLPs.",
      tags: ["Content Strategy", "UX Research"],
      link: "/case-study/improving-filters",
      stats: "2023",
      readTime: "10 min read"
    },
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-headline font-semibold">Selected Work</h2>
          <span className="px-2.5 py-1 bg-primary/10 text-primary text-caption font-medium rounded-full">{caseStudies.length} projects</span>
        </div>
        <p className="text-body text-muted-foreground mb-12 max-w-xl">
          A selection of my most impactful work in UX writing, content design, and content strategy.
        </p>
        <div className="space-y-6">
          {caseStudies.map((study, index) => (
            <Link 
              key={index}
              to={study.link}
              className="group block bg-white rounded-xl p-6 md:p-8 border border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-caption px-2.5 py-1 bg-primary/10 text-primary rounded-full font-medium">
                      {study.company}
                    </span>
                    {study.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="text-caption px-2.5 py-1 bg-secondary rounded-full text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-title-1 font-semibold mb-2 group-hover:text-primary transition-colors">{study.title}</h3>
                  <p className="text-body text-muted-foreground max-w-2xl">{study.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-body-sm font-medium text-primary">{study.stats}</span>
                  <span className="text-caption text-muted-foreground">{study.readTime}</span>
                  <ArrowUpRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
    </>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function OutsideWork() {
  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-headline font-semibold mb-6">Outside of Work</h2>
        <p className="text-body text-muted-foreground leading-relaxed">
          I am an avid reader and a lover of horror movies. I have also been an amateur photographer since college. 
          This year, I want to learn how to ride a motorcycle.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-secondary/30 scroll-mt-14">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-headline font-semibold mb-4">Get in Touch</h2>
          <p className="text-body text-muted-foreground max-w-lg mx-auto">
            Even if I am not the right person for your job, I know many people who need an opportunity. 
            Please reach out for leads.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform">
            <a href="mailto:sudip.bhattacharya.for.work@gmail.com">
              <Mail size={18} className="mr-2" />
    </>
              Send Email
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform">
            <a href="https://drive.google.com/file/d/1xtl93BKRsRGogDYqViPxHJnybccNBS4q/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <FileText size={18} className="mr-2" />
    </>
              Download Resume
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform">
            <a href="https://www.linkedin.com/in/sudip-bhattacharya-376946166/" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} className="mr-2" />
    </>
              LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-body-sm text-muted-foreground">
          © 2024 Sudip Bhattacharya
        </p>
        <p className="text-body-sm text-muted-foreground">
          UX Writer & Content Designer
        </p>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
    </>
      <Awards />
    </>
      <Testimonials />
    </>
      <CaseStudies />
    </>
      <OutsideWork />
    </>
      <Contact />
    </>
    </>
    </>
  );
}

import ScrollToTop from "@/components/ScrollToTop";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
    </>
        <main>
          <Routes>
            <Route path="/" element={<HomePage />
    </>} />
    </>
            <Route path="/case-study/global-authorities" element={<GlobalAuthorities />
    </>} />
    </>
            <Route path="/case-study/long-term-rewards" element={<LongTermRewards />
    </>} />
    </>
            <Route path="/case-study/content-design-system" element={<ContentDesignSystem />
    </>} />
    </>
            <Route path="/case-study/improving-filters" element={<ImprovingFilters />
    </>} />
    </>
          </Routes>
        </main>
        <Footer />
    </>
      </div>
    </Router>
  );
}

export default App;
