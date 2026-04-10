import React, { useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ReadingProgress from '../../components/ReadingProgress';

const Suits = () => {
  useEffect(() => {
    if (window.AOS) window.AOS.init({ once: true });
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://purduesearch.github.io/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'SUITS Software', 'item': 'https://purduesearch.github.io/software' },
        { '@type': 'ListItem', 'position': 3, 'name': 'NASA SUITS 2024' },
      ],
    });
    document.head.appendChild(script);
    return () => { if (document.head.contains(script)) document.head.removeChild(script); };
  }, []);

  return (
    <div>
      <title>NASA SUITS 2024 | Purdue SEARCH</title>
      <meta name="description" content="Purdue SEARCH competed in the NASA SUITS 2024 challenge, designing and prototyping AR spacesuit interfaces tested at Johnson Space Center." />
      <Navbar />
      <ReadingProgress />
      <div className="jumbotron-post jumbotron-single d-flex align-items-center" style={{ backgroundImage: 'url(/software/2023_24/SUITS/bg.webp)' }}>
        <div className="container text-center" style={{ top: 30 }}>
          <h1 className="display-2 mb-4">NASA SUITS 2024 Competition</h1>
        </div>
      </div>

      <section id="single-content" className="bg-white">
        <div className="row" style={{ top: 25 }}>
          <div className="col-md-10 offset-md-1 features-holder" style={{ top: 25 }}>
            <div className="row" style={{ top: 25 }}>
              <div className="col-md-4 col-sm-12 text-center mt-4">
                <div className="shadow rounded feature-item p-4 mb-4" data-aos="fade-up">
                  <div className="my-4"><img loading="lazy"src="/officers/singh.png" width="150px" style={{ borderRadius: '50%' }} alt="Gurmehar Singh" /></div>
                  <h4>Gurmehar Singh</h4><h5>SUITS Lead</h5><p>Computer Science</p>
                </div>
                <div className="shadow rounded feature-item p-4 mb-4" data-aos="fade-up">
                  <div className="my-4"><img loading="lazy"src="/software/2023_24/SUITS/patil.jpeg" width="150px" style={{ borderRadius: '50%' }} alt="Mihir Patil" /></div>
                  <h4>Mihir Patil</h4><h5>Hardware Interfaces</h5><p>Computer Science</p>
                </div>
              </div>
              <div className="col-md-4 col-sm-12 text-center">
                <div className="shadow rounded feature-item p-4 mb-4" data-aos="fade-up">
                  <div className="my-4"><img loading="lazy"src="/software/2023_24/SUITS/marupeddi.jpeg" width="150px" style={{ borderRadius: '50%' }} alt="Vinitha Marupeddi" /></div>
                  <h4>Vinitha Marupeddi</h4><h5>Communications</h5><p>Computer Science</p>
                </div>
                <div className="shadow rounded feature-item p-4 mb-4" data-aos="fade-up">
                  <div className="my-4"><img loading="lazy"src="/software/2023_24/SUITS/patel.jpeg" width="150px" style={{ borderRadius: '50%' }} alt="Dipam Patel" /></div>
                  <h4>Dipam Patel</h4><h5>Unity UI</h5><p>Computer Science</p>
                </div>
              </div>
              <div className="col-md-4 col-sm-12 text-center mt-4">
                <div className="shadow rounded feature-item p-4 mb-4" data-aos="fade-up">
                  <div className="my-4"><img loading="lazy"src="/officers/viswanath.png" width="150px" style={{ borderRadius: '50%' }} alt="Hrishikesh Viswanath" /></div>
                  <h4>Hrishikesh Viswanath</h4><h5>UI and Design</h5><p>Computer Science</p>
                </div>
                <div className="shadow rounded feature-item p-4 mb-4" data-aos="fade-up">
                  <div className="my-4"><img loading="lazy"src="/software/2023_24/SUITS/puepi.jpeg" width="150px" style={{ borderRadius: '50%' }} alt="Jason Fotso-Puepi" /></div>
                  <h4>Jason Fotso-Puepi</h4><h5>Mentor</h5><p>Computer Science</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ top: 25 }}>
        <div className="shadow container" style={{ maxWidth: '83%', marginLeft: '8%', marginRight: '8%', paddingRight: 8, paddingTop: 8, marginBottom: '8%', paddingBottom: 8 }}>
          <div className="section-content blog-content">
            <div className="row" style={{ maxWidth: '100%' }}>
              <div className="col-md-25 offset-md-1 mt-1" style={{ maxWidth: '100%' }}>
                <div style={{ marginLeft: '1%', marginRight: '10%', textAlign: 'justify' }}>
                  <h4>About the Challenge</h4>
                  <img loading="lazy"className="float-left" width="320px" src="/software/2023_24/SUITS/teams.webp" alt="SUITS Teams" />
                  <i>"NASA Spacesuit User Interface Technologies for Students (NASA SUITS) is a design challenge in which college students from across the country help
                    design user interface solutions for future spaceflight needs. NASA's Artemis missions seek to land the first woman and first person on the moon
                    and build to a sustained human presence on the Moon and ultimately, Mars."</i>
                  <br /><br />
                  <h4>The Team</h4>
                  <h5>Purdue University's JARVIS team was recently named one of the 11 finalists in NASA's Spacesuit User Interface Technologies for Students (SUITS) challenge.
                    Their mission: design user interfaces, software for spacesuits, and, a mission control console for use on the surface of Mars.
                  </h5>
                  <br /><br />
                  "The ability to contribute to work related to the Artemis missions is a dream come true for me and anyone who imagined humans living elsewhere besides Earth," says Gurmehar Singh, the lead for the project.
                  <br /><br />
                  Associate Professor Aniket Bera is the faculty advisor for JARVIS. "I am incredibly proud of our students for advancing to the finals in NASA SUITS."
                  <br /><br />
                  The Purdue JARVIS team will fulfill outreach components of the challenge in the form of events around campus in the spring semester. JARVIS will move on to NASA's Johnson Space Center in Houston, TX in May 2024 for the final event.<br /><br />
                  <iframe
                    width="75%"
                    height={480}
                    style={{ display: 'block', alignSelf: 'center' }}
                    src="https://www.youtube.com/embed/nD3Otpz2MaY?si=522m0iHku5-9g_Nh"
                    title="YouTube video player"
                    frameBorder={0}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  /><br /><br />
                  <b>JARVIS Team Members </b><br />
                  Gurmehar Singh (Computer Science &amp; Mathematics) — Team Lead<br />
                  Sharvari Deshpande (First-year Engineering)<br />
                  Benjamin Emini (Computer Science)<br />
                  Paul Greenberg (Math &amp; Physics)<br />
                  Michel Ladekan (Aeronautical Engineering Technology)<br />
                  Michael Li (Computer Science, Marketing)<br />
                  Chawin Mingsuwan (Game Development &amp; Visual Effects)<br />
                  Swastik Patel (Computer Information &amp; Technology)<br />
                  Mihir Patil (Computer Science)<br />
                  Rodrigo Schmitt (PhD, Aeronautics and Astronautics)<br />
                  Hrishikesh Viswanath (PhD, Computer Science)<br />
                  Madeline Willey (Electrical and Computer Engineering)<br />
                  Peter Zakariya (Computer Science &amp; Data Science)<br />
                  Jason Alexander Fotso-Puepi (PhD, Computer Science)<br />
                  Dipam Patel (PhD, Computer Science)<br />
                  Vinitha Marupeddi (MS, Computer Science)<br />
                  Ilina Adhikari (Mechanical Engineering)<br />
                  Nathanael Herman (Computer Science and Creative Writing)<br />
                  Faculty Advisor: Aniket Bera, Associate Professor of Computer Science<br />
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

export default Suits;
