import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Menu, X, ChevronRight, Leaf, Building2, Heart, Zap, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'sdg', 'business', 'team'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/contact`, contactForm);
      toast.success('Thank you for reaching out! We\'ll get back to you soon.');
      setContactForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const businessModels = [
    { title: 'Infrastructure & Transport', icon: Building2, link: '/transport' },
    { title: 'Land & Housing', icon: MapPin, link: '/energy' },
    { title: 'Energy Systems', icon: Zap, link: '/waste' },
    { title: 'Agriculture', icon: Leaf, link: '/agri' },
    { title: 'Healthcare', icon: Heart, link: '/health' },
    { title: 'Commercial Services', icon: Building2, link: '/commercialservices' },
    { title: 'Industry', icon: Building2, link: '/health' },
    { title: 'Environment & Tourism', icon: Leaf, link: '/environment' },
  ];

  const teamMembers = [
    {
      name: 'Ishitha S',
      link: 'https://ishitha06.github.io/city-samarthaka.github.io/ishitha/ishitha.html',
      contributions: [
        {
          title: 'Infrastructure',
          items: [
            'Automated power grid monitoring & control',
            'Wireless Internet tower grid',
            'Integrated Waste management system'
          ]
        },
        {
          title: 'Transport Network',
          items: [
            'EV charging units',
            'Metro Transit System',
            'Medical Green corridors',
            'Smart Emergency Response management',
            'Automated Bus Operations & Digital ticketing'
          ]
        },
        {
          title: 'Semiconductor Industry & R&D',
          items: [
            'Chip Design & Architecture Development',
            'Wafer Fabrication & Defect Detection'
          ]
        },
        {
          title: 'Cultural Hub',
          items: [
            'Intelligent Event Scheduling & Space Optimization',
            'Smart Visitor Flow Prediction & Crowd Management'
          ]
        },
        {
          title: 'Sports Academy',
          items: [
            'AI-Driven Athlete Performance Analytics'
          ]
        }
      ]
    },
    {
      name: 'Ananya Kulkarni',
      link: 'https://ishitha06.github.io/city-samarthaka.github.io/ananya/ananya.html',
      contributions: [
        {
          title: 'Land & Housing',
          items: [
            'Land use & Zoning',
            'Housing Models',
            'Services & Regulations'
          ]
        },
        {
          title: 'Wildlife & Maintenance',
          items: [
            'Ecological Design',
            'Management Models',
            'Integration with city'
          ]
        },
        {
          title: 'Administration',
          items: [
            'Process & Services'
          ]
        },
        {
          title: 'Industry (Sandalwood & Teakwood)',
          items: [
            'Zoning & Clustering',
            'Business Models',
            'Environmental & Legal aspects'
          ]
        }
      ]
    },
    {
      name: 'Pratiksha Chougule',
      link: 'https://ishitha06.github.io/city-samarthaka.github.io/pratiksha/pratiksha.html',
      contributions: [
        {
          title: 'Healthcare',
          items: [
            'Accessibility & Equity (decentralised care)',
            'Preventive & Proactive health (predicting & preventing)',
            'Emergency Response Optimization (saving critical time)',
            'Data integration & security'
          ]
        },
        {
          title: 'Education',
          items: [
            'Access and equity (resource management)',
            'Personalised learning (data and student performance)',
            'Infrastructure, safety, efficiency',
            'Skills for the future (curriculum and partnerships)'
          ]
        },
        {
          title: 'Solar Energy',
          items: [
            'Real-time monitoring and data ingestion',
            'Performance analysis and predictive maintenance',
            'Smart grid integration'
          ]
        },
        {
          title: 'Commercial Services',
          items: [
            'Retail & hospitality (hotels, restaurants, shopping malls)',
            'Hyper-local on-demand manufacturing hubs',
            'Digital carbon and resource exchange',
            'AI-powered urban data consulting'
          ]
        }
      ]
    },
    {
      name: 'Divya Udnur',
      link: 'https://ishitha06.github.io/city-samarthaka.github.io/divya/divya.html',
      contributions: [
        {
          title: 'Agriculture',
          items: [
            'Cocoa Chocolate Factory',
            'Cold Storage & Sorting Center'
          ]
        },
        {
          title: 'IT Hub & Tech Park',
          items: [
            'IT Hardware Assembly & Testing Unit',
            'Startup Incubation Center / SaaS startup',
            'Innovation & Research Center',
            'E-waste recycling facility'
          ]
        },
        {
          title: 'Commercial Services',
          items: [
            'Hybrid Micro-Finance Branch & Community Hub',
            'Integrated EV Charging & Fuel Station',
            'Delivery Services'
          ]
        },
        {
          title: 'Tourism',
          items: [
            'Tourism Development & Management'
          ]
        }
      ]
    }
  ];

  const sdgGoals = [
    { 
      number: 7, 
      title: 'Affordable & Clean Energy', 
      color: '#FCC30B',
      image: 'https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/08/E-WEB-Goal-07.png'
    },
    { 
      number: 9, 
      title: 'Industry, Innovation & Infrastructure', 
      color: '#FD6925',
      image: 'https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/08/E-WEB-Goal-09.png'
    },
    { 
      number: 11, 
      title: 'Sustainable Cities & Communities', 
      color: '#FD9D24',
      image: 'https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/08/E-WEB-Goal-11.png'
    },
    { 
      number: 13, 
      title: 'Climate Action', 
      color: '#3F7E44',
      image: 'https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/08/E-WEB-Goal-13.png'
    }
  ];

  return (
    <div className="samarthaka-site">
      {/* Navigation */}
      <nav className="nav-bar" data-testid="main-navigation">
        <div className="nav-container">
          <div className="nav-brand" data-testid="nav-brand">
            <Leaf className="nav-icon" />
            <span>Samarthaka</span>
          </div>
          
          <div className="nav-links" data-testid="nav-links-desktop">
            {['home', 'about', 'sdg', 'business', 'team'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                data-testid={`nav-link-${section}`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-menu" data-testid="mobile-menu">
            {['home', 'about', 'sdg', 'business', 'team'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="mobile-menu-link"
                data-testid={`mobile-nav-link-${section}`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section" data-testid="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge" data-testid="hero-badge">
            <Leaf size={20} />
            <span>Sustainable Urban Development</span>
          </div>
          <h1 className="hero-title" data-testid="hero-title">Welcome to Samarthaka</h1>
          <h2 className="hero-subtitle" data-testid="hero-subtitle">A Smart & Sustainable Urban Vision</h2>
          <blockquote className="hero-quote" data-testid="hero-quote">
            "A sustainable world means working together to create prosperity for all"
          </blockquote>
          <Button 
            className="hero-cta"
            onClick={() => scrollToSection('about')}
            data-testid="hero-cta-button"
          >
            Explore Our Vision
            <ChevronRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section" data-testid="about-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge" data-testid="about-badge">Project Details</span>
            <h2 className="section-title" data-testid="about-title">Course Information</h2>
          </div>

          <Card className="course-info-card" data-testid="course-info-card">
            <CardContent className="course-grid">
              <div className="course-item">
                <span className="course-label">Course</span>
                <span className="course-value" data-testid="course-name">Design & Analysis of Algorithms</span>
              </div>
              <div className="course-item">
                <span className="course-label">Course Code</span>
                <span className="course-value" data-testid="course-code">24ECSC205</span>
              </div>
              <div className="course-item">
                <span className="course-label">Professor</span>
                <span className="course-value" data-testid="professor-name">Prakash Hegade</span>
              </div>
              <div className="course-item">
                <span className="course-label">Semester</span>
                <span className="course-value" data-testid="semester">3</span>
              </div>
              <div className="course-item course-team">
                <span className="course-label">Team</span>
                <span className="course-value" data-testid="team-names">
                  Ishitha S, Ananya Kulkarni, Pratiksha Chougule, Divya Udnur
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="blueprint-section" data-testid="blueprint-section">
            <h3 className="blueprint-title">City Design Blueprint</h3>
            <p className="blueprint-subtitle">Our conceptual planning of Samarthaka</p>
            <div className="blueprint-grid">
              <div className="blueprint-card" data-testid="blueprint-map-1">
                <img 
                  src="https://ishitha06.github.io/city-samarthaka.github.io/assets/map1.jpg" 
                  alt="City Design Blueprint 1"
                  className="blueprint-image"
                />
              </div>
              <div className="blueprint-card" data-testid="blueprint-map-2">
                <img 
                  src="https://ishitha06.github.io/city-samarthaka.github.io/assets/map2.jpg" 
                  alt="City Design Blueprint 2"
                  className="blueprint-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section id="sdg" className="sdg-section" data-testid="sdg-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge" data-testid="sdg-badge">United Nations</span>
            <h2 className="section-title" data-testid="sdg-title">Our Focus on UN Sustainable Development Goals</h2>
          </div>

          <div className="sdg-grid">
            {sdgGoals.map((goal) => (
              <Card key={goal.number} className="sdg-card" data-testid={`sdg-card-${goal.number}`}>
                <CardContent className="sdg-card-content">
                  <div className="sdg-number" style={{ backgroundColor: goal.color }}>
                    {goal.number}
                  </div>
                  <h3 className="sdg-title-text">{goal.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Business Models Section */}
      <section id="business" className="business-section" data-testid="business-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge" data-testid="business-badge">Strategic Sectors</span>
            <h2 className="section-title" data-testid="business-title">Explore Business Models</h2>
          </div>

          <div className="business-grid">
            {businessModels.map((model, index) => {
              const IconComponent = model.icon;
              return (
                <Card key={index} className="business-card" data-testid={`business-card-${index}`}>
                  <CardContent className="business-card-content">
                    <div className="business-icon">
                      <IconComponent size={32} />
                    </div>
                    <h3 className="business-title">{model.title}</h3>
                    <Button 
                      variant="ghost" 
                      className="business-link"
                      data-testid={`business-link-${index}`}
                    >
                      Learn More
                      <ChevronRight size={16} />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="team-section" data-testid="team-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge" data-testid="team-badge">Our Team</span>
            <h2 className="section-title" data-testid="team-title">Individual Contributions</h2>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <Card key={index} className="team-card" data-testid={`team-card-${index}`}>
                <CardContent className="team-card-content">
                  <div className="team-avatar">
                    <Users size={40} />
                  </div>
                  <h3 className="team-name" data-testid={`team-member-name-${index}`}>{member.name}</h3>
                  
                  <div className="team-contributions-wrapper">
                    {member.contributions.map((section, sectionIdx) => (
                      <div key={sectionIdx} className="contribution-section">
                        <h4 className="contribution-title">{section.title}</h4>
                        <ul className="team-contributions">
                          {section.items.map((item, itemIdx) => (
                            <li key={itemIdx} data-testid={`contribution-${index}-${sectionIdx}-${itemIdx}`}>
                              <ChevronRight size={14} className="contribution-icon" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  
                  <a 
                    href={member.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="team-link"
                    data-testid={`team-link-${index}`}
                  >
                    <Button className="team-view-btn">
                      View Full Details
                      <ChevronRight size={16} />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" data-testid="contact-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge" data-testid="contact-badge">Get In Touch</span>
            <h2 className="section-title" data-testid="contact-title">Contact Us</h2>
          </div>

          <Card className="contact-card">
            <CardContent className="contact-content">
              <form onSubmit={handleContactSubmit} data-testid="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <Input
                    id="name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    required
                    className="form-input"
                    data-testid="contact-form-name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <Input
                    id="email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    required
                    className="form-input"
                    data-testid="contact-form-email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <Textarea
                    id="message"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    required
                    rows={4}
                    className="form-input"
                    data-testid="contact-form-message"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={submitting}
                  className="form-submit"
                  data-testid="contact-form-submit"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" data-testid="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <Leaf size={28} />
              <span>Samarthaka</span>
            </div>
            <p className="footer-text">
              A Smart & Sustainable Urban Vision for the Future
            </p>
            <p className="footer-course">
              Design & Analysis of Algorithms | 24ECSC205 | Semester 3
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;