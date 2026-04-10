import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

const PROFESSIONALS = [
  {
    name: 'Dr. Marshall Porterfield',
    title: 'Professor, Biological Engineering & Space Biophysics',
    photo: '/research/Porterfield_Mugshot.jpg',
    linkedin: 'https://www.linkedin.com/in/d-marshall-porterfield-b19a1929/',
  },
  {
    name: 'Dr. Richard Barker',
    title: 'Research Scientist, Plant Space Biology',
    photo: '/research/Barker_Mugshot.png',
    hoverPhoto: '/research/Barker_Breakdown.gif',
    linkedin: 'https://www.linkedin.com/in/richard-barker-40b90530/',
  },
  {
    name: 'Manisha Dagar',
    title: 'Research Collaborator, Controlled-Environment Agriculture',
    photo: '/research/Manisha_Mugshot.jpg',
    linkedin: 'https://www.linkedin.com/in/manishadagar/',
  },
];

const Research = () => {
  const rootRailRef = useRef(null);

  useEffect(() => {
    if (window.AOS) window.AOS.init({ once: true });
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = '/research/Research_Hero.jpg';
    document.head.appendChild(link);
    return () => { if (document.head.contains(link)) document.head.removeChild(link); };
  }, []);

  // GSAP ScrollTrigger — plant root path draws as user scrolls through page
  useEffect(() => {
    const rail = rootRailRef.current;
    if (!rail) return;
    const path = rail.querySelector('.root-path');
    if (!path) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDashoffset = '0';
      return;
    }

    const wrapper = rail.closest('.plant-root-wrapper');
    if (!wrapper) return;

    path.style.strokeDashoffset = '2000';

    const st = gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
      },
    });

    return () => {
      if (st.scrollTrigger) st.scrollTrigger.kill();
    };
  }, []);

  return (
    <div>
      <title>Microgreen Research | Purdue SEARCH</title>
      <meta name="description" content="Purdue SEARCH is designing and testing a microgreen growth chamber for NASA's LEAF initiative, providing astronauts with a compact, nutrient-dense food source for long-duration missions." />
      <Navbar />

      {/* ===== HERO ===== */}
      <div
        className="jumbotron jumbotron-single d-flex align-items-center"
        style={{ backgroundImage: 'url(/research/Research_Hero.jpg)' }}
      >
        <div className="container text-center">
          <h1 className="display-2 mb-4">Microgreen Microwaves</h1>
          <p className="header-sub-title" style={{ fontWeight: 'bold', fontSize: '120%' }}>
            Designing, building, and qualifying a microgreen growth chamber for NASA's LEAF initiative —
            providing astronauts on long-duration missions with a rapid, nutrient-dense food source that
            uses minimal resources.
          </p>
        </div>
      </div>

      {/* Wrapper positions the plant root rail relative to the new sections */}
      <div className="plant-root-wrapper">

        {/* Plant root SVG rail — desktop only */}
        <div className="plant-root-rail d-none d-lg-block" ref={rootRailRef} aria-hidden="true">
          <svg
            width="48"
            height="900"
            viewBox="0 0 48 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="root-path"
              d="M24 0
                 C24 60 24 180 24 300
                 C24 360 10 390 8 430
                 M24 300
                 C24 360 38 390 40 430
                 M24 430
                 C24 520 24 610 24 680
                 C24 720 10 745 7 775
                 M24 680
                 C24 720 38 745 41 775
                 M24 775
                 C24 830 24 900 24 900"
              stroke="#4a7c3f"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="300" r="4" fill="#4a7c3f" opacity="0.7" />
            <circle cx="24" cy="550" r="4" fill="#4a7c3f" opacity="0.7" />
            <circle cx="24" cy="775" r="4" fill="#4a7c3f" opacity="0.7" />
          </svg>
        </div>

        {/* ===== CONFERENCES (ICES) ===== */}
        <section id="mg-conferences">
          <div className="container">
            <div className="title-wrap mb-5" data-aos="fade-up">
              <h2 className="section-title">Presenting at <b>International Conferences</b></h2>
              <p className="section-sub-title">
                SEARCH members present validated research findings to the global space science community.
              </p>
            </div>
            <div className="mg-media-row" data-aos="fade-up">
              <div className="mg-media-text">
                <span className="about-section-label">ICES 2025</span>
                <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>
                  International Conference on Environmental Systems
                </h3>
                <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                  [Placeholder] SEARCH has the opportunity to submit and present peer-reviewed research
                  at ICES — one of the premier venues for space life sciences and environmental systems
                  engineering. Presenting here connects our microgreen chamber work to the broader
                  international community working on closed-loop life support for long-duration missions.
                </p>
                <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                  [Placeholder] Research outputs from our substrate optimization and LED lighting
                  experiments are candidates for submission. Members gain experience writing technical
                  papers, preparing oral presentations, and engaging with NASA and ESA scientists.
                </p>
              </div>
              <div className="mg-media-img" data-aos="fade-left">
                <img loading="lazy" src="/research/ICES2025_Research.jpeg" alt="ICES 2025 Conference" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== RESEARCH TRIPS ===== */}
        <section id="mg-trips">
          <div className="container">
            <div className="title-wrap mb-5" data-aos="fade-up">
              <h2 className="section-title">Field Research <b>&amp; Site Visits</b></h2>
              <p className="section-sub-title">
                Hands-on experience at world-class research facilities deepens our understanding of
                closed-loop life support systems.
              </p>
            </div>
            <div className="mg-media-row reverse" data-aos="fade-up">
              <div className="mg-media-text">
                <span className="about-section-label">Arizona Biosphere 2</span>
                <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>
                  Biosphere 2 Research Trip
                </h3>
                <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                  [Placeholder] The Biosphere 2 facility in Oracle, Arizona is one of the world's most
                  significant closed ecological systems. SEARCH members traveled to the site to study
                  how large-scale contained biospheres manage nutrient cycling, plant growth, and
                  atmospheric regulation — directly informing our own chamber design approach.
                </p>
                <p style={{ color: 'var(--color-muted)', lineHeight: '1.8' }}>
                  [Placeholder] Observations from Biosphere 2's controlled growth bays have influenced
                  our substrate layering strategy, particularly the use of porous growing media to
                  balance moisture retention with root aeration. The trip also provided context for
                  scaling our chamber from laboratory prototype to mission-ready hardware.
                </p>
              </div>
              <div className="mg-media-img" data-aos="fade-right">
                <img loading="lazy" src="/research/Biosphere_Chamber.jpg" alt="Biosphere 2 Research Chamber" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== ACADEMIC PROFESSIONALS ===== */}
        <section id="mg-professionals">
          <div className="container">
            <div className="title-wrap mb-5 text-center" data-aos="fade-up">
              <h2 className="section-title">Working with <b>Academic Professionals</b></h2>
              <p className="section-sub-title">
                Our research is guided by faculty and scientists at the forefront of space biology
                and controlled-environment agriculture.
              </p>
            </div>
            <div className="row" data-aos="fade-up">
              {PROFESSIONALS.map((prof) => (
                <div key={prof.name} className="col-md-4 col-sm-12 mb-4">
                  <div className="prof-card">
                    {prof.hoverPhoto ? (
                      <div className="prof-img-container">
                        <img loading="lazy" className="prof-img-default" src={prof.photo} alt={prof.name} />
                        <img loading="lazy" className="prof-img-hover" src={prof.hoverPhoto} alt={`${prof.name} research`} />
                      </div>
                    ) : (
                      <img loading="lazy" src={prof.photo} alt={prof.name} />
                    )}
                    <h4>{prof.name}</h4>
                    <p className="prof-title">{prof.title}</p>

                    <div className="prof-placeholder">
                      <h6>Specializations</h6>
                      <div className="prof-placeholder-line long" />
                      <div className="prof-placeholder-line mid" />
                      <div className="prof-placeholder-line short" />
                    </div>

                    <div className="prof-placeholder">
                      <h6>SEARCH Talking Points</h6>
                      <div className="prof-placeholder-line mid" />
                      <div className="prof-placeholder-line long" />
                      <div className="prof-placeholder-line short" />
                      <div className="prof-placeholder-line mid" />
                    </div>

                    <a
                      href={prof.linkedin}
                      className="btn-linkedin"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-linkedin" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>{/* end plant-root-wrapper */}

      {/* ===== EXISTING PROJECT CARDS ===== */}
      <section id="blog" className="bg-grey">
        <div className="container">
          <div className="section-content">
            <div className="title-wrap mb-5" data-aos="fade-up">
              <h2 className="section-title">Research <b>Projects</b></h2>
              <p className="section-sub-title">
                An overview of SEARCH's research projects and NASA design competitions
              </p>
            </div>
            <h3><b>2023–24</b></h3><br />
            <div className="row">
              <div className="col-md-12 blog-holder">
                <div className="row">
                  <div className="col-md-4 blog-item-wrapper" data-aos="fade-up">
                    <div className="blog-item">
                      <div className="blog-img">
                        <Link to="/research/rascal">
                          <img loading="lazy" src="/research/2023_24/rascal/astros-pup-pr-hab-horizontal4.png" alt="NASA Rasc-AL 2024" />
                        </Link>
                      </div>
                      <div className="blog-text">
                        <div className="blog-tag"><a href="#top"><h6><small>NASA</small></h6></a></div>
                        <div className="blog-title"><Link to="/research/rascal"><h4>NASA Rasc-AL 2024</h4></Link></div>
                        <div className="blog-meta"><p className="blog-date">3 Mar 2024</p></div>
                        <div className="blog-desc"><p>Rasc-AL is NASA's design challenge for university students. SEARCH has competed multiple times in this prestigious national competition.</p></div>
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
            <h3><b>2022–23</b></h3><br />
            <div className="row">
              <div className="col-md-12 blog-holder">
                <div className="row">
                  <div className="col-md-4 blog-item-wrapper" data-aos="fade-up">
                    <div className="blog-item">
                      <div className="blog-img">
                        <Link to="/research/rascal">
                          <img loading="lazy" src="/research/2022_23/mars_mission.jpg" alt="NASA Rasc-AL 2023" />
                        </Link>
                      </div>
                      <div className="blog-text">
                        <div className="blog-tag"><a href="#top"><h6><small>NASA</small></h6></a></div>
                        <div className="blog-title"><Link to="/research/rascal"><h4>NASA Rasc-AL 2023</h4></Link></div>
                        <div className="blog-meta"><p className="blog-date">3 Mar 2023</p></div>
                        <div className="blog-desc"><p>Rasc-AL is NASA's design challenge for university students. SEARCH has competed multiple times in this prestigious national competition.</p></div>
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

export default Research;
