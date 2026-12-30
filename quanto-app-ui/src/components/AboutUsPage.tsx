import React from 'react';
import { 
  GraduationCap, 
  Award, 
  ExternalLink, 
  Briefcase, 
  Lightbulb, 
  HeartHandshake, 
  Compass, 
  Building,
  ShieldCheck,
  BookMarked,
  Layers,
  Users
} from 'lucide-react';

interface AboutUsPageProps {
  onNavigate: (page: string) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = () => {
  return (
    <div className="page-container about-page-wrapper">
      
      {/* Hero Header */}
      <div className="about-hero-card">
        <div className="about-hero-badges">
          <div className="hero-pill itc-pill">
            <GraduationCap size={15} />
            <span>Institute of Technology of Cambodia (ITC)</span>
          </div>
          <div className="hero-pill serc-pill">
            <Building size={15} />
            <span>Securities and Exchange Regulator of Cambodia (SERC)</span>
          </div>
        </div>

        <h1 className="about-hero-title">
          About Us <span className="title-highlight">and Our Story</span>
        </h1>
        <p className="about-hero-subtitle">
          A Year-4 internship project and reflection from two financial engineering students at ITC, sharing our experience at the Securities and Exchange Regulator of Cambodia and the background behind this Quanto Option pricer.
        </p>

        <div className="about-meta-strip">
          <div className="meta-item">
            <span className="meta-label">Academic Year</span>
            <span className="meta-val">Year 4 (Class of 2027)</span>
          </div>
          <div className="meta-divider"></div>
          <div className="meta-item">
            <span className="meta-label">Department</span>
            <span className="meta-val">Applied Mathematics and Statistics</span>
          </div>
          <div className="meta-divider"></div>
          <div className="meta-item">
            <span className="meta-label">Specialization</span>
            <span className="meta-val">Financial Engineering</span>
          </div>
          <div className="meta-divider"></div>
          <div className="meta-item">
            <span className="meta-label">Host Institution</span>
            <span className="meta-val">SERC (Securities and Exchange Regulator of Cambodia)</span>
          </div>
        </div>
      </div>

      {/* Team Profiles (Graduation Book Style) */}
      <div className="about-section">
        <div className="about-section-header">
          <div className="header-icon-wrap">
            <Award size={20} color="#2563eb" />
          </div>
          <div>
            <h2 className="about-section-title">The Team</h2>
            <p className="about-section-desc">Year-4 Financial Engineering classmates from ITC</p>
          </div>
        </div>

        <div className="team-yearbook-grid">
          
          {/* Member 1: Chhouk Phalthunin */}
          <div className="yearbook-card">
            <div className="yearbook-photo-wrap">
              <img 
                src="/team/chhouk.jpg" 
                alt="Chhouk Phalthunin" 
                className="yearbook-photo" 
              />
              <div className="yearbook-photo-badge">Team Member</div>
            </div>

            <div className="yearbook-details">
              <h3 className="member-name">Chhouk Phalthunin</h3>
              <div className="member-id-tag">ID: e20220467</div>

              <div className="career-aspiration-box">
                <span className="aspiration-label">Aspiring Career:</span>
                <span className="aspiration-val">Quantitative Trader, Lecturer in Quantitative Finance</span>
              </div>

              <p className="member-bio">
                Studying Data Science with a specialization in Financial Engineering at ITC made me fall in love with quantitative finance and computational modeling. Developing this Asian-Quanto pricer for the local Cambodian market has been a wonderful experience. After graduation, I hope to work as a quantitative trader and also return to teaching to share quantitative finance knowledge with students.
              </p>
            </div>
          </div>

          {/* Member 2: Hun Sopheak */}
          <div className="yearbook-card">
            <div className="yearbook-photo-wrap">
              <img 
                src="/team/sopheak.jpg" 
                alt="Hun Sopheak" 
                className="yearbook-photo" 
              />
              <div className="yearbook-photo-badge">Team Member</div>
            </div>

            <div className="yearbook-details">
              <h3 className="member-name">Hun Sopheak</h3>
              <div className="member-id-tag">ID: e20220446</div>

              <div className="career-aspiration-box">
                <span className="aspiration-label">Aspiring Career:</span>
                <span className="aspiration-val">Actuary</span>
              </div>

              <p className="member-bio">
                My passion is in applied statistics, risk modeling, and probability analysis. Working on quantitative pricing and financial data helped deepen my understanding of market uncertainty and risk management. My goal after graduation is to build a professional career as an actuary.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* The SERC Internship Experience: Story & Reflection */}
      <div className="about-section">
        <div className="about-section-header">
          <div className="header-icon-wrap">
            <Compass size={20} color="#7c3aed" />
          </div>
          <div>
            <h2 className="about-section-title">Our Internship at SERC</h2>
            <p className="about-section-desc">Looking at finance through the eyes of a regulator</p>
          </div>
        </div>

        <div className="internship-memoir-card">
          <div className="memoir-gallery">
            <div className="gallery-item-polaroid main-booth">
              <img src="/team/photobooth.png" alt="Internship Photobooth" className="polaroid-img" />
              <div className="polaroid-caption">At an event with the SERC team</div>
            </div>

            <div className="gallery-item-polaroid serc-crest">
              <img src="/team/serc_logo.png" alt="SERC Logo" className="polaroid-img contain-img" />
              <div className="polaroid-caption">Securities and Exchange Regulator of Cambodia</div>
            </div>
          </div>

          <div className="memoir-narrative">
            <div className="quote-callout">
              <span className="quote-symbol">“</span>
              <p className="quote-text">
                Studying at ITC is mostly about seeing the world of finance through the lens of an investor. But working at SERC allowed us to see it from the perspective of a regulator.
              </p>
            </div>

            <p className="narrative-body">
              Working at SERC was a brand new and eye-opening experience for us. We learned so many interesting things about the securities sector in Cambodia that we could never get from textbooks alone. We saw the actual limitations our market currently faces, the huge growth opportunities ahead, the laws and rules governing trading, and the organization plans to develop Cambodia's capital market for the future.
            </p>
          </div>
        </div>
      </div>

      {/* Mentorship & Gratitude Card */}
      <div className="mentorship-card">
        <div className="mentorship-image-side">
          <img 
            src="/team/supervisor_mentors.jpg" 
            alt="With our Supervisor and Department Director" 
            className="mentorship-photo" 
          />
          <div className="mentorship-caption">
            With our Supervisor and Department Director at SERC
          </div>
        </div>

        <div className="mentorship-content-side">
          <div className="mentorship-badge">
            <HeartHandshake size={15} /> A Thank You Note
          </div>
          <h3 className="mentorship-title">To Our Supervisor and Mentors</h3>
          <p className="mentorship-text">
            We met so many amazing people during our time at SERC, and we are truly grateful for the experience.
          </p>
          <p className="mentorship-text">
            A special thanks goes to our supervisor and the Department Director for providing us with this wonderful opportunity, giving us hands-on tasks, guiding us with patience, and supporting our research. This project would not have been possible without your guidance and trust.
          </p>
          <div className="mentorship-signature">
            From Chhouk Phalthunin and Hun Sopheak, ITC Applied Mathematics and Statistics
          </div>
        </div>
      </div>

      {/* What We Worked On */}
      <div className="about-section">
        <div className="about-section-header">
          <div className="header-icon-wrap">
            <Briefcase size={20} color="#059669" />
          </div>
          <div>
            <h2 className="about-section-title">What We Worked On</h2>
            <p className="about-section-desc">Key tasks and research during our internship</p>
          </div>
        </div>

        <div className="projects-grid">
          
          <div className="project-feature-card highlight-green">
            <div className="project-top-row">
              <span className="project-tag">Research</span>
              <span className="project-num">01</span>
            </div>
            <h4 className="project-title">Why SMEs Don't Want to List on CSX</h4>
            <p className="project-desc">
              Conducted research analyzing why small and medium-sized enterprises in Cambodia are often hesitant to list on the Cambodia Securities Exchange, looking at compliance costs, tax transparency concerns, and ways the market can encourage them.
            </p>
          </div>

          <div className="project-feature-card highlight-blue">
            <div className="project-top-row">
              <span className="project-tag">Project Origin</span>
              <span className="project-num">02</span>
            </div>
            <h4 className="project-title">De-Dollarization and Foreign Capital</h4>
            <p className="project-desc">
              Researched how Cambodia can promote the use of the national currency (KHR) while still welcoming foreign capital (USD). This research directly sparked the idea for this internship project: building an Asian-Quanto option pricing model that allows foreign investors to invest in CSX stocks with protected exchange rates.
            </p>
          </div>

          <div className="project-feature-card highlight-purple">
            <div className="project-top-row">
              <span className="project-tag">Web Development</span>
              <span className="project-num">03</span>
            </div>
            <h4 className="project-title">Securities Conference Website</h4>
            <p className="project-desc">
              Built the frontend website for the official securities conference to present event schedules, keynote speakers, and conference details.
            </p>
            <a 
              href="https://serc-fsa-conference-2026.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-live-link"
            >
              <span>serc-fsa-conference-2026.vercel.app</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="project-feature-card">
            <div className="project-top-row">
              <span className="project-tag">Speech Writing</span>
              <span className="project-num">04</span>
            </div>
            <h4 className="project-title">Opening Speech for Deputy Prime Minister</h4>
            <p className="project-desc">
              Drafted the opening speech for the Deputy Prime Minister of Cambodia for an official capital market event.
            </p>
          </div>

          <div className="project-feature-card">
            <div className="project-top-row">
              <span className="project-tag">Administration</span>
              <span className="project-num">05</span>
            </div>
            <h4 className="project-title">Administrative Tasks and Coordination</h4>
            <p className="project-desc">
              Assisted with day-to-day administrative duties, document preparation, and team coordination within the department.
            </p>
          </div>

        </div>
      </div>

      {/* What We Learned */}
      <div className="about-section">
        <div className="about-section-header">
          <div className="header-icon-wrap">
            <Lightbulb size={20} color="#d97706" />
          </div>
          <div>
            <h2 className="about-section-title">What We Learned</h2>
            <p className="about-section-desc">Key takeaways from our time at SERC</p>
          </div>
        </div>

        <div className="learnings-grid">
          
          <div className="learning-card">
            <div className="learning-icon icon-blue">
              <ShieldCheck size={22} />
            </div>
            <h4 className="learning-title">Securities Sector Insights</h4>
            <p className="learning-desc">
              Gained practical new information about how Cambodia's securities sector is regulated and how the exchange functions.
            </p>
          </div>

          <div className="learning-card">
            <div className="learning-icon icon-green">
              <BookMarked size={22} />
            </div>
            <h4 className="learning-title">Industry Terminology</h4>
            <p className="learning-desc">
              Learned many new financial, statutory, and regulatory terms used every day in the securities industry.
            </p>
          </div>

          <div className="learning-card">
            <div className="learning-icon icon-purple">
              <Layers size={22} />
            </div>
            <h4 className="learning-title">Ecosystem Knowledge</h4>
            <p className="learning-desc">
              Got to know many of the companies, securities firms, and institutions that do business in Cambodia's securities sector.
            </p>
          </div>

          <div className="learning-card">
            <div className="learning-icon icon-amber">
              <Users size={22} />
            </div>
            <h4 className="learning-title">Mentorship and Connections</h4>
            <p className="learning-desc">
              Made valuable connections and learned directly from our supervisor and the helpful staff members at SERC.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
