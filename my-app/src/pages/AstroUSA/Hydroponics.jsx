import React, { useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ReadingProgress from '../../components/ReadingProgress';

const AstroHydroponics = () => {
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
        { '@type': 'ListItem', 'position': 2, 'name': 'Astro-USA', 'item': 'https://purduesearch.github.io/astrousa' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Hydroponics System' },
      ],
    });
    document.head.appendChild(script);
    return () => { if (document.head.contains(script)) document.head.removeChild(script); };
  }, []);

  return (
    <div>
      <title>Astro-USA Hydroponics System | Purdue SEARCH</title>
      <meta name="description" content="Purdue SEARCH develops an autonomous hydroponics system at Purdue's greenhouse for integration into the ASTRO-USA habitat." />
      <Navbar />
      <ReadingProgress />
      <div className="jumbotron-post jumbotron-single d-flex align-items-center" style={{ backgroundImage: 'url(/software/2023_24/SUITS/bg.webp)' }}>
        <div className="container text-center" style={{ top: 30 }}>
          <h1 className="display-2 mb-4">Habitat Systems: Hydroponics</h1>
        </div>
      </div>

      <section style={{ top: 25 }}>
        <div className="shadow container" style={{ maxWidth: '83%', marginLeft: '8%', marginRight: '8%', paddingRight: 8, paddingTop: 8, marginBottom: '8%', paddingBottom: 8 }}>
          <div className="section-content blog-content">
            <div className="row" style={{ maxWidth: '100%' }}>
              <div className="col-md-25 offset-md-1 mt-1" style={{ maxWidth: '100%' }}>
                <h4>About the Project</h4>
                <p>The hydroponics team is working under Dr. Marshall Porterfield of the Agricultural and Biological Engineering Department at Purdue to develop a hydroponics system that is capable of
                  growing and harvesting nutrient rich plants. One of their main goals is to develop a way to automate almost all aspects of the cultivation and harvest of the plants. The objective is to make a universal
                  hydroponics system able to grow virtually any plant or grain to support analog astronauts in the ASTRO-USA habitat.
                </p>
                <p>Several sensors will be used for the hydroponics project, including PH, upper and lower bound water level, dissolved oxygen, electrical conductivity, and
                  water temperature. An Arduino Nano is used to control and monitor all of the sensors attached to the system. We are looking into installing grow lights on the hydroponics setup and connect it to the microcontroller so that they can also be automated.
                </p>
                <br />
                <figure style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto' }}>
                  <img loading="lazy"style={{ display: 'inline-block' }} width="50%" src="/astrousa/hydroponicsElectronics.png" alt="Hydroponics Electronics" />
                  <img loading="lazy"style={{ display: 'inline-block' }} width="26%" src="/astrousa/babyPlants.jpg" alt="Baby Plants" />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AstroHydroponics;
