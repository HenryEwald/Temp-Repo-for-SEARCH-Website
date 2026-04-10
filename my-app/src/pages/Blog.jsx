import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Blog = () => {
  useEffect(() => {
    if (window.AOS) window.AOS.init({ once: true });
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = '/Purdue_Sky.jpg';
    document.head.appendChild(link);
    return () => { if (document.head.contains(link)) document.head.removeChild(link); };
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      'name': 'Purdue SEARCH Blog',
      'url': 'https://purduesearch.github.io/blog',
      'description': 'Latest news and updates from Purdue SEARCH — student-led space analog research at Purdue University.',
      'publisher': {
        '@type': 'Organization',
        'name': 'Purdue SEARCH',
        'url': 'https://purduesearch.github.io/',
      },
    });
    document.head.appendChild(script);
    return () => { if (document.head.contains(script)) document.head.removeChild(script); };
  }, []);

  return (
    <div>
      <title>Blog | Purdue SEARCH</title>
      <meta name="description" content="Latest news and updates from Purdue SEARCH — student-led space analog research at Purdue University." />
      <Navbar />
      <div className="jumbotron jumbotron-single d-flex align-items-center" style={{ backgroundImage: 'url(/Purdue_Sky.jpg)' }}>
        <div className="container text-center">
          <h1 className="display-2 mb-4">Blog</h1>
        </div>
      </div>

      <section id="blog" className="bg-grey">
        <div className="container">
          <div className="section-content">
            <div className="title-wrap mb-5" data-aos="fade-up">
              <h2 className="section-title">Latest <b>news</b></h2>
              <p className="section-sub-title">Stay up to date with the latest from SEARCH.</p>
            </div>
            <div className="row">
              <div className="col-md-12 blog-holder">
                <div className="row">
                  <div className="col-md-4 blog-item-wrapper" data-aos="fade-up">
                    <div className="blog-item">
                      <div className="blog-img"><a href="#top"><img loading="lazy" src="/blog-1.jpg" alt="Blog Post 1" /></a></div>
                      <div className="blog-text">
                        <div className="blog-tag"><a href="#top"><h6><small>NEWS</small></h6></a></div>
                        <div className="blog-title"><a href="#top"><h4>SEARCH Blog</h4></a></div>
                        <div className="blog-meta"><p className="blog-date">2024</p></div>
                        <div className="blog-desc"><p>Check our social media pages and project pages for the latest updates from SEARCH.</p></div>
                        <div className="blog-author"><p>by SEARCH</p></div>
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

export default Blog;
