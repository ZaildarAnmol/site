import React from 'react';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-[#111111] text-gray-300 font-sans selection:bg-[#c1ff72] selection:text-black scroll-smooth">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-[#111111]/90 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-xl text-white">anmol<span className="text-[#c1ff72]">.</span></div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            <a href="#work" className="hover:text-white transition-colors">work</a>
            <a href="#projects" className="hover:text-white transition-colors">projects</a>
            <a href="#stack" className="hover:text-white transition-colors">stack</a>
            <a href="#certs" className="hover:text-white transition-colors">certs</a>
            <a href="#contact" className="hover:text-white transition-colors">contact</a>
          </div>
          <a href="#contact" className="bg-[#c1ff72] text-black px-5 py-2 rounded-full font-semibold text-sm hover:bg-[#a6e555] transition-colors">
            Get in touch ↗
          </a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 space-y-40">
        
        {/* Hero Section */}
        <section id="hero" className="pt-10">
          <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-gray-500 mb-8">
            <div className="w-2 h-2 rounded-full bg-[#c1ff72]"></div>
            <p>AVAILABLE FOR OPPORTUNITIES • NYC</p>
          </div>

          <h1 className="text-7xl md:text-9xl font-extrabold text-white leading-none tracking-tight mb-8">
            Anmol<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c1ff72] to-[#ffb84d]">
              Singh.
            </span>
            <span className="inline-block w-16 h-3 bg-[#c1ff72] ml-4 mb-4"></span>
          </h1>

          <p className="max-w-2xl text-xl md:text-2xl text-gray-400 leading-relaxed mb-12">
            Computer Science graduate from <span className="text-white font-semibold">St. John's University</span>, building scalable, high-performance systems. Fluent in <span className="text-[#c1ff72]">Java</span>, <span className="text-[#c1ff72]">Python</span> and <span className="text-[#c1ff72]">SQL</span> — obsessed with clean code and real-world impact.
          </p>

          <div className="flex space-x-4">
            <a href="#work" className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors">
              View my work ↗
            </a>
            <a href="https://github.com/ZaildarAnmol" target="_blank" rel="noreferrer" className="border border-gray-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center space-x-2">
              <span>GitHub</span>
            </a>
          </div>
        </section>

        {/* Experience Section */}
        <section id="work" className="scroll-mt-32">
          <div className="mb-12">
            <p className="text-[#c1ff72] font-mono text-sm font-semibold tracking-wider mb-2">[ 01 / EXPERIENCE ]</p>
            <div className="flex justify-between items-end">
              <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">Where I've been.</h2>
              <p className="text-gray-400 max-w-sm text-right hidden md:block">Hands-on programs and analyst experiences with global financial & tech leaders.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8 flex flex-col md:flex-row gap-8 hover:border-gray-700 transition-colors">
              <div className="md:w-1/3">
                <p className="text-gray-500 font-mono text-sm mb-4">01</p>
                <h3 className="text-3xl font-bold text-white mb-2">J.P. Morgan</h3>
                <p className="text-gray-400 font-mono text-sm mb-2">Forage Virtual Program</p>
                <p className="text-gray-500 text-sm flex items-center gap-1">
                  <span className="w-3 h-3 block border border-gray-500 rounded-full"></span> New York, NY
                </p>
              </div>
              <div className="md:w-2/3">
                <h4 className="text-xl font-bold text-white mb-4">Software Engineer</h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex gap-3"><span className="text-[#c1ff72] mt-1">•</span> Repaired broken modules to ensure correct web application output.</li>
                  <li className="flex gap-3"><span className="text-[#c1ff72] mt-1">•</span> Leveraged JPMorgan Chase's Perspective library for live graph generation.</li>
                  <li className="flex gap-3"><span className="text-[#c1ff72] mt-1">•</span> Engineered a clean data feed display for traders to monitor markets efficiently.</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8 flex flex-col md:flex-row gap-8 hover:border-gray-700 transition-colors">
              <div className="md:w-1/3">
                <p className="text-gray-500 font-mono text-sm mb-4">02</p>
                <h3 className="text-3xl font-bold text-white mb-2">Citi</h3>
                <p className="text-gray-400 font-mono text-sm mb-2">Forage Virtual Experience</p>
                <p className="text-gray-500 text-sm flex items-center gap-1">
                  <span className="w-3 h-3 block border border-gray-500 rounded-full"></span> New York, NY
                </p>
              </div>
              <div className="md:w-2/3">
                <h4 className="text-xl font-bold text-white mb-4">Technology Analyst</h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex gap-3"><span className="text-orange-400 mt-1">•</span> Designed a UML state diagram visualizing Citi's loan management workflow.</li>
                  <li className="flex gap-3"><span className="text-orange-400 mt-1">•</span> Researched ML integration in credit risk prediction; drafted automation proposal.</li>
                  <li className="flex gap-3"><span className="text-orange-400 mt-1">•</span> Built an internal Java tool consuming an external API for real-time stock data.</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8 flex flex-col md:flex-row gap-8 hover:border-gray-700 transition-colors">
              <div className="md:w-1/3">
                <p className="text-gray-500 font-mono text-sm mb-4">03</p>
                <h3 className="text-3xl font-bold text-white mb-2">IBM</h3>
                <p className="text-gray-400 font-mono text-sm mb-2">Coursera</p>
                <p className="text-gray-500 text-sm flex items-center gap-1">
                  <span className="w-3 h-3 block border border-gray-500 rounded-full"></span> Remote
                </p>
              </div>
              <div className="md:w-2/3">
                <h4 className="text-xl font-bold text-white mb-4">Agile and Scrum</h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex gap-3"><span className="text-[#c1ff72] mt-1">•</span> Studied software methodologies: Waterfall, XP, Kanban, Agile.</li>
                  <li className="flex gap-3"><span className="text-[#c1ff72] mt-1">•</span> Applied Agile practices to manage and ship projects efficiently.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-32">
          <div className="mb-12">
            <p className="text-[#c1ff72] font-mono text-sm font-semibold tracking-wider mb-2">[ 02 / PROJECTS ]</p>
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">Things I've built.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8 hover:border-gray-700 transition-colors">
              <div className="text-[#c1ff72] mb-6 text-3xl">{'</>'}</div>
              <h3 className="text-2xl font-bold text-white mb-2">Mini Netflix</h3>
              <p className="text-orange-400 text-sm font-mono mb-6">Java • SQL • Git</p>
              <p className="text-gray-400 leading-relaxed">
                Built a Mini Netflix web application that allows users to browse, search, and manage favorite movies. Java backend handles auth, data and API communication; SQL stores profiles, lists and history efficiently.
              </p>
            </div>
            
            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8 hover:border-gray-700 transition-colors">
              <div className="text-[#c1ff72] mb-6 text-3xl">☁️</div>
              <h3 className="text-2xl font-bold text-white mb-2">Mini Click Counter</h3>
              <p className="text-orange-400 text-sm font-mono mb-6">React • Firebase • GCP</p>
              <p className="text-gray-400 leading-relaxed">
                React (Vite) + Firebase Auth/Firestore on the front; Node/Express API on Google Cloud Run. Implemented email/password auth and per-user click tracking with Firestore scoped reads/writes.
              </p>
            </div>
          </div>
        </section>

        {/* Stack & Education Section */}
        <section id="stack" className="scroll-mt-32">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-[#c1ff72] font-mono text-sm font-semibold tracking-wider mb-2">[ 03 / TOOLBOX ]</p>
              <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">My daily<br/>drivers.</h2>
              <p className="text-gray-400 text-lg mb-12 max-w-sm">
                A blend of languages, frameworks and platforms I reach for when shipping reliable software.
              </p>
              
              <div className="flex gap-4 mb-8">
                <div className="border border-gray-800 rounded-xl p-4 flex-1 text-center bg-[#161616]">
                  <p className="text-[#c1ff72] text-xl mb-2">{'</>'}</p>
                  <p className="text-xs font-mono text-gray-500">Backend</p>
                </div>
                <div className="border border-gray-800 rounded-xl p-4 flex-1 text-center bg-[#161616]">
                  <p className="text-[#c1ff72] text-xl mb-2">🛢️</p>
                  <p className="text-xs font-mono text-gray-500">Databases</p>
                </div>
                <div className="border border-gray-800 rounded-xl p-4 flex-1 text-center bg-[#161616]">
                  <p className="text-[#c1ff72] text-xl mb-2">☁️</p>
                  <p className="text-xs font-mono text-gray-500">Cloud</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap content-center gap-3">
              {['Java', 'Python', 'JavaScript', 'SQL', 'React.js', 'AWS', 'Backend', 'Agile', 'Git', 'REST APIs', 'Firebase', 'Node.js'].map(skill => (
                <span key={skill} className="px-5 py-2 rounded-full border border-gray-800 bg-[#161616] text-gray-300 text-sm hover:border-[#c1ff72] transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8">
              <p className="text-[#c1ff72] font-mono text-xs font-bold tracking-wider mb-4">EDUCATION</p>
              <h3 className="text-2xl font-bold text-white mb-2">St. John's University</h3>
              <p className="text-gray-500 text-sm mb-6">Jamaica, NY</p>
              <p className="text-white font-medium">B.S. in Computer Science</p>
            </div>
            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8">
              <p className="text-orange-400 font-mono text-xs font-bold tracking-wider mb-4">EXTRACURRICULAR</p>
              <ul className="space-y-4 text-gray-300">
                <li className="flex gap-3">🏆 <span>Hackathon Finalist, St. John's '23 — RESTful news summarizer.</span></li>
                <li className="flex gap-3">🤝 <span>ACM Student Chapter — Peer mentor, coding interview prep (2022–2024).</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certs" className="scroll-mt-32">
          <div className="mb-12">
            <p className="text-[#c1ff72] font-mono text-sm font-semibold tracking-wider mb-2">[ 04 / CERTIFICATIONS ]</p>
            <div className="flex justify-between items-end">
              <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">Verified credentials.</h2>
              <p className="text-gray-400 max-w-sm text-right hidden md:block">Industry-recognized certifications backing the craft.</p>
            </div>
          </div>

          <div className="border border-[#c1ff72]/40 bg-[#111111] rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <div>
                <span className="inline-block px-3 py-1 bg-[#1a2e05] text-[#c1ff72] text-xs font-mono font-bold rounded-md mb-6 border border-[#c1ff72]/20">
                  🏅 GOOGLE
                </span>
                <h3 className="text-4xl font-bold text-white mb-2">Google AI</h3>
                <h3 className="text-4xl font-bold text-[#ffb84d] mb-6">Professional Certificate</h3>
                <p className="text-gray-500 font-mono text-sm mb-8">ISSUED • MAY 8, 2026 • 7 COURSES</p>
                <a href="https://coursera.org/verify/professional-cert/D4C7ZBXXEYEO" target="_blank" rel="noreferrer" className="text-[#c1ff72] font-semibold hover:underline">
                  Verify credential ↗
                </a>
              </div>
              <div>
                <p className="text-gray-300 leading-relaxed mb-8">
                  Fluent in applying AI across brainstorming, research, communication, content creation, data analysis, and coding. Built 20+ artifacts and vibe-coded a custom AI solution — prompting effectively and evaluating outputs responsibly.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm text-white">
                  <div className="flex items-center gap-2"><span className="text-[#c1ff72]">✓</span> AI Fundamentals</div>
                  <div className="flex items-center gap-2"><span className="text-[#c1ff72]">✓</span> Brainstorming & Planning</div>
                  <div className="flex items-center gap-2"><span className="text-[#c1ff72]">✓</span> Research & Insights</div>
                  <div className="flex items-center gap-2"><span className="text-[#c1ff72]">✓</span> Writing & Communicating</div>
                  <div className="flex items-center gap-2"><span className="text-[#c1ff72]">✓</span> Content Creation</div>
                  <div className="flex items-center gap-2"><span className="text-[#c1ff72]">✓</span> Data Analysis</div>
                  <div className="flex items-center gap-2"><span className="text-[#c1ff72]">✓</span> App Building</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="pb-32 scroll-mt-32">
          <div className="mb-12">
            <p className="text-[#c1ff72] font-mono text-sm font-semibold tracking-wider mb-2">[ 05 / CONTACT ]</p>
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">Get in <span className="text-[#c1ff72]">touch</span>.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8 hover:border-gray-700 transition-colors cursor-pointer" onClick={() => window.location.href='mailto:anmolzaildar4@gmail.com'}>
              <div className="text-[#c1ff72] mb-6 text-2xl">✉️</div>
              <p className="text-gray-500 font-mono text-xs tracking-wider mb-2">EMAIL</p>
              <p className="text-white font-medium break-all">anmolzaildar4@gmail.com</p>
            </div>
            <div className="bg-[#161616] border border-gray-800 rounded-3xl p-8 hover:border-gray-700 transition-colors cursor-pointer" onClick={() => window.location.href='tel:3475815916'}>
              <div className="text-[#c1ff72] mb-6 text-2xl">📞</div>
              <p className="text-gray-500 font-mono text-xs tracking-wider mb-2">PHONE</p>
              <p className="text-white font-medium">(347) 581-5916</p>
            </div>
            <a href="https://github.com/ZaildarAnmol" target="_blank" rel="noreferrer" className="block bg-[#161616] border border-gray-800 rounded-3xl p-8 hover:border-gray-700 transition-colors">
              <div className="text-[#c1ff72] mb-6 text-2xl">⌨️</div>
              <p className="text-gray-500 font-mono text-xs tracking-wider mb-2">GITHUB</p>
              <p className="text-white font-medium">ZaildarAnmol</p>
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-8 border-t border-gray-800 text-gray-500 font-mono text-sm">
        <p>© 2026 Anmol Singh.</p>
      </footer>
    </div>
  );
};

export default Portfolio;