import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Software = () => {
  useEffect(() => {
    if (window.AOS) window.AOS.init({ once: true });
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = '/software/Meeting_SUITS.JPG';
    document.head.appendChild(link);
    return () => { if (document.head.contains(link)) document.head.removeChild(link); };
  }, []);

  return (
    <div>
      <title>SUITS Software | Purdue SEARCH</title>
      <meta name="description" content="Purdue SEARCH's software team builds augmented-reality interfaces for NASA's SUITS challenge, tested at Johnson Space Center." />
      <Navbar />

      {/* ===== HERO ===== */}
      <div
        className="jumbotron jumbotron-single d-flex align-items-center"
        style={{ backgroundImage: 'url(/software/Meeting_SUITS.JPG)' }}
      >
        <div className="container text-center">
          <h1 className="display-2 mb-4">SUITS Software</h1>
          <p className="header-sub-title" style={{ fontWeight: 'bold', fontSize: '120%' }}>
            Building augmented-reality interfaces for NASA's Spacesuit User Interface Technologies
            for Students (SUITS) challenge — and testing them at Johnson Space Center.
          </p>
        </div>
      </div>

      {/* ===== THE CHALLENGE ===== */}
      <section id="suits-challenge">
        <div className="container">
          <div className="title-wrap mb-5" data-aos="fade-up">
            <h2 className="section-title">The <b>NASA SUITS Challenge</b></h2>
            <p className="section-sub-title">
              SUITS tasks student teams with designing and prototyping AR interfaces for use inside
              a spacesuit — then testing them at Johnson Space Center.
            </p>
          </div>
          <div className="mg-media-row" data-aos="fade-up">
            <div className="mg-media-text">
              <span className="about-section-label">AR + HoloLens</span>
              <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>
                Designing for the Suit
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                NASA SUITS challenges teams to create augmented-reality display interfaces for
                astronauts performing extravehicular activities. SEARCH's software team built an
                AR HUD providing real-time telemetry — suit pressure, O₂ levels, navigation waypoints,
                and task checklists — displayed inside a Microsoft HoloLens headset.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                The interface was designed around human factors principles: minimizing cognitive
                load during EVA tasks while keeping critical data immediately accessible. Iterative
                user testing with SEARCH members informed layout, color coding, and alert thresholds.
              </p>
            </div>
            <div className="mg-media-img" data-aos="fade-left">
              <img loading="lazy" src="/software/Swastik_SUITS.png" alt="NASA SUITS AR Interface" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== WINS & RESULTS ===== */}
      <section id="suits-wins" style={{ background: 'var(--color-bg-dark)', padding: 'var(--section-pad) 0' }}>
        <div className="container">
          <div className="title-wrap mb-5 text-center" data-aos="fade-up">
            <h2 className="section-title" style={{ color: 'var(--color-text-light)' }}>
              Results &amp; <b>Recognition</b>
            </h2>
            <p className="section-sub-title" style={{ color: 'rgba(245,239,230,0.6)' }}>
              Competing against top universities at Johnson Space Center.
            </p>
          </div>
          <div className="suits-wins-grid" data-aos="fade-up">
            <div style={{ borderRadius: '10px', overflow: 'hidden' }}>
              <img loading="lazy" src="/software/Data_Monitors_Suits.jpg" alt="SUITS Data Monitors" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ borderRadius: '10px', overflow: 'hidden' }}>
              <img loading="lazy" src="/software/Win_Photo_Suits.jpg" alt="SUITS Competition Win" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div className="row mt-5">
            <div className="col-lg-8 offset-lg-2 text-center" data-aos="fade-up">
              <p style={{ color: 'rgba(245,239,230,0.75)', lineHeight: '1.8' }}>
                SEARCH competed in the NASA SUITS challenge at Johnson Space Center, presenting
                our AR interface to NASA evaluators and space industry professionals. The team's
                work was recognized for its user-centered design approach and technical execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONFERENCE PRESENTATION ===== */}
      <section id="suits-conference">
        <div className="container">
          <div className="title-wrap mb-5" data-aos="fade-up">
            <h2 className="section-title">Presenting <b>Our Work</b></h2>
            <p className="section-sub-title">
              SEARCH members share their findings at conferences and internal review sessions,
              building communication skills alongside technical expertise.
            </p>
          </div>
          <div className="mg-media-row reverse" data-aos="fade-up">
            <div className="mg-media-text">
              <span className="about-section-label">Johnson Space Center</span>
              <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>
                Presenting to NASA Evaluators
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                Final presentations at JSC placed SEARCH members in front of NASA engineers,
                astronauts, and industry partners. Each team delivered a technical walkthrough
                of their interface design, implementation choices, and lessons learned from
                field testing.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                The experience of defending design decisions under technical scrutiny — and
                receiving feedback from active space program professionals — is one of the most
                valuable outcomes of the SUITS competition.
              </p>
            </div>
            <div className="mg-media-img" data-aos="fade-right">
              <img loading="lazy" src="/software/Presentation_SUITS.jpg" alt="SUITS Conference Presentation" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAST PROJECTS ===== */}
      <section id="blog" className="bg-grey">
        <div className="container">
          <div className="section-content">
            <div className="title-wrap mb-5" data-aos="fade-up">
              <h2 className="section-title">Past Projects</h2>
            </div>
            <div className="row">
              <div className="col-md-12 blog-holder">
                <h3><b>2023–24</b></h3><br />
                <div className="row">
                  <div className="col-md-4 blog-item-wrapper" data-aos="fade-up">
                    <div className="blog-item">
                      <div className="blog-img">
                        <Link to="/software/suits"><img loading="lazy" src="/software/2023_24/SUITS/bg.webp" alt="NASA SUITS 2024" /></Link>
                      </div>
                      <div className="blog-text">
                        <div className="blog-tag"><a href="#top"><h6><small>NASA</small></h6></a></div>
                        <div className="blog-title"><Link to="/software/suits"><h4>NASA SUITS 2024</h4></Link></div>
                        <div className="blog-meta"><p className="blog-date">30 May 2024</p></div>
                        <div className="blog-desc"><p>SUITS is NASA's VR space suit development challenge for students</p></div>
                        <div className="blog-author"><p>by Hrishikesh Viswanath</p></div>
                        <div className="blog-share-wrapper">
                          <a className="blog-share" href="https://www.instagram.com/purdue_search/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a>
                          <a className="blog-share" href="https://twitter.com/purduesearch" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter-square" /></a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Software;
