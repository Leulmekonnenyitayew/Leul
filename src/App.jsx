import React, { useState } from 'react';
import {
  ArrowUpRight, Menu, X, Mail, MapPin, Phone, Download, GraduationCap,
  BriefcaseBusiness, BrainCircuit, Code2, Database, Users, Languages,
  BookOpen, ExternalLink, FileText, ChevronRight
} from 'lucide-react';
import { profile } from './data';
import profilePhoto from './assets/leul-profile-blue.jpg';

const navItems = [
  ['About', 'about'], ['Education', 'education'], ['Experience', 'experience'],
  ['Research', 'research'], ['Skills', 'skills'], ['Contact', 'contact']
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);

  const downloadCV = () => {
    const cvText = `${profile.name}
${profile.headline}
${profile.location}
Phone: ${profile.phone}
Email: ${profile.email}
Alternate email: ${profile.alternateEmail}

PROFESSIONAL PROFILE
${profile.introduction}

ACADEMIC BACKGROUND
${profile.education.map(e => `${e.degree}\n${e.institution} | ${e.period}\n${e.detail}`).join('\n\n')}

WORK EXPERIENCE
${profile.experience.map(e => `${e.role}\n${e.organization} | ${e.period}\n${e.detail}`).join('\n\n')}

RESEARCH
${profile.research.map(r => `${r.title}\n${r.type}\n${r.description}\nTechnologies: ${r.technologies.join(', ')}`).join('\n\n')}

SKILLS
${profile.skills.join(' | ')}

LANGUAGES
${profile.languages.map(l => `${l.name}: ${l.level} — ${l.detail}`).join('\n')}

INTERESTS
${profile.interests.join(', ')}
`;
    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'Leul_Mekonnen_Yitayew_Profile.txt'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header className="header">
        <a href="#home" className="brand" aria-label="Leul Mekonnen home">
          <span className="brand-mark">LM</span>
          <span className="brand-name">LEUL MEKONNEN<small>IT PROFESSIONAL</small></span>
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Contact me <ArrowUpRight size={14}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-backdrop"></div>
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="availability"><span></span> CURRENTLY WORKING AT AMHARA INNOVATION AND TECHNOLOGY BUREAU</div>
              <p className="hero-greeting">Hello, welcome to my portfolio</p>
              <h1>{profile.name.split(' ').slice(0, 2).join(' ')}<br/><em>{profile.name.split(' ').slice(2).join(' ')}</em></h1>
              <h2>{profile.headline}</h2>
              <p className="hero-subtitle">{profile.subheadline}</p>
              <p className="hero-description">{profile.introduction}</p>
              <div className="hero-buttons">
                <a href="#research" className="button button-primary">Explore my work <ArrowUpRight size={17}/></a>
                <button onClick={downloadCV} className="button button-outline"><Download size={16}/> Download profile</button>
              </div>
              <div className="hero-contact">
                <span><MapPin size={15}/>{profile.location}</span>
                <a href={`mailto:${profile.email}`}><Mail size={15}/>{profile.email}</a>
              </div>
            </div>
            <div className="hero-visual" aria-label="Leul Mekonnen profile photograph">
              <div className="profile-orbit orbit-one"></div><div className="profile-orbit orbit-two"></div>
              <div className="profile-photo-frame">
                <img src={profilePhoto} alt="Leul Mekonnen Yitayew" className="profile-photo" />
                <div className="photo-glass-label"><span className="photo-status"></span><div><strong>Leul Mekonnen</strong><small>IT PROFESSIONAL · MSc</small></div></div>
              </div>
              <div className="visual-chip chip-one"><BrainCircuit/><span>Machine Learning</span></div>
              <div className="visual-chip chip-two"><Code2/><span>ICT & Software</span></div>
              <div className="visual-chip chip-three"><Users/><span>Capacity Building</span></div>
            </div>
          </div>
          <div className="hero-bottom-line"><span>LEARN</span><i></i><span>DEVELOP</span><i></i><span>INNOVATE</span></div>
        </section>

        <section className="quick-facts">
          <div><span className="fact-icon"><GraduationCap/></span><strong>MSc</strong><small>Information Technology</small></div>
          <div><span className="fact-icon"><BriefcaseBusiness/></span><strong>8+ Years</strong><small>Teaching & capacity building experience</small></div>
          <div><span className="fact-icon"><BrainCircuit/></span><strong>Research</strong><small>Machine learning & agriculture</small></div>
          <div><span className="fact-icon"><Languages/></span><strong>2 Languages</strong><small>Amharic & English</small></div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="section-heading-row">
            <h2>Professional profile<span>.</span></h2>
            <p className="section-intro">A combination of academic knowledge, practical experience and a passion for technology.</p>
          </div>
          <div className="about-content">
            <div className="about-main"><p>{profile.about}</p><p>{profile.introduction}</p></div>
            <aside className="focus-card">
              <div className="focus-symbol"><BrainCircuit/></div>
              <span className="small-label">MY PROFESSIONAL FOCUS</span>
              <h3>Turning technology into practical value.</h3>
              <p>Applied research, digital skills development, software solutions and institutional technology improvement.</p>
              <a href="#contact">Connect with me <ChevronRight size={15}/></a>
            </aside>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-label">02 / ACADEMIC BACKGROUND</div>
          <div className="section-heading-row"><h2>Education<span>.</span></h2><p className="section-intro">Academic foundations in information technology and applied research.</p></div>
          <div className="education-grid">
            {profile.education.map((item, i) => (
              <article className="education-card" key={item.degree}>
                <div className="card-topline"><span>0{i+1}</span><GraduationCap/></div>
                <div className="date-tag">{item.period}</div>
                <h3>{item.degree}</h3><h4>{item.institution}</h4><p>{item.detail}</p>
              </article>
            ))}
          </div>
          <div className="schooling-note"><BookOpen size={17}/><p><strong>Earlier education:</strong> Preparatory School — Dembecha Preparatory School (2002–2003 E.C.); High School — Dembecha Senior Secondary School (1998–1999 E.C.); Junior School — Dembecha Junior Secondary School (1997–1998 E.C.).</p></div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-label">03 / PROFESSIONAL EXPERIENCE</div>
          <div className="section-heading-row"><h2>Work experience<span>.</span></h2><p className="section-intro">Currently serving at the Amhara Innovation and Technology Bureau, with previous experience in ICT education and institutional capacity building.</p></div>
          <div className="experience-timeline">
            {profile.experience.map((item, i) => (
              <article className="experience-item" key={item.role}>
                <div className="experience-marker">{i+1}</div>
                <div className="experience-content">
                  <div className="experience-date">{item.period}</div>
                  <h3>{item.role}</h3><h4>{item.organization}</h4><p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="section-label">04 / RESEARCH & PROJECTS</div>
          <div className="section-heading-row"><h2>Research interests<span>.</span></h2><p className="section-intro">Applying information technology and machine learning to real-world challenges.</p></div>
          {profile.research.map((item) => (
            <article className="research-card" key={item.title}>
              <div className="research-icon"><BrainCircuit/></div>
              <div className="research-body">
                <span className="research-type">{item.type}</span>
                <h3>{item.title}</h3><p>{item.description}</p>
                <div className="tag-list">{item.technologies.map(t => <span key={t}>{t}</span>)}</div>
              </div>
              <div className="research-decoration"><Database/></div>
            </article>
          ))}
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-label">05 / SKILLS & LANGUAGES</div>
          <div className="section-heading-row"><h2>Professional capabilities<span>.</span></h2><p className="section-intro">Knowledge and capabilities developed through academic study and professional practice.</p></div>
          <div className="skills-layout">
            <div className="skills-panel">
              <h3><Code2 size={19}/> Technical & professional skills</h3>
              <div className="skills-list">{(showAllSkills ? profile.skills : profile.skills.slice(0, 8)).map((s, i) => <div className="skill-item" key={s}><span className="skill-number">0{i+1}</span><span>{s}</span><span className="skill-dot"></span></div>)}</div>
              <button className="text-button" onClick={() => setShowAllSkills(!showAllSkills)}>{showAllSkills ? 'Show less' : 'View all skills'} <ArrowUpRight size={15}/></button>
            </div>
            <div className="languages-panel">
              <h3><Languages size={19}/> Languages</h3>
              {profile.languages.map(l => <div className="language-item" key={l.name}><div><strong>{l.name}</strong><span>{l.level}</span></div><p>{l.detail}</p><div className="language-bar"><span></span></div></div>)}
              <div className="hobbies"><h3><BookOpen size={18}/> Personal interests</h3><div className="tag-list">{profile.interests.map(x=><span key={x}>{x}</span>)}</div></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-background"></div>
          <div className="contact-main">
            <div className="section-label light-label">06 / GET IN TOUCH</div>
            <h2>Let's connect<br/>and create <em>impact.</em></h2>
            <p>I welcome professional connections, research collaboration, technology projects and opportunities to contribute to meaningful digital transformation initiatives.</p>
            <a className="button button-light" href={`mailto:${profile.email}`}>Send me an email <ArrowUpRight size={17}/></a>
          </div>
          <div className="contact-card">
            <div className="contact-row"><span><Mail/></span><div><small>EMAIL</small><a href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
            <div className="contact-row"><span><Mail/></span><div><small>ALTERNATE EMAIL</small><a href={`mailto:${profile.alternateEmail}`}>{profile.alternateEmail}</a></div></div>
            <div className="contact-row"><span><Phone/></span><div><small>PHONE</small><a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a></div></div>
            <div className="contact-row"><span><MapPin/></span><div><small>LOCATION</small><strong>{profile.location}</strong></div></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand footer-brand"><span className="brand-mark">LM</span><span className="brand-name">LEUL MEKONNEN<small>IT PROFESSIONAL</small></span></a>
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
