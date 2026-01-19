'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HeroSlider() {
  const [slides, setSlides] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch('/api/hero')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setSlides(data);
        }
      })
      .catch(err => console.error('Failed to load hero slides', err));
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex(current => (current + 1) % slides.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const getPositionStyles = (position) => {
    // Flex Direction is COLUMN
    // justifyContent = Vertical Axis
    // alignItems = Horizontal Axis
    switch (position) {
      case 'top-left':
        return { justifyContent: 'flex-start', alignItems: 'flex-start', textAlign: 'left' };
      case 'top-center':
        return { justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' };
      case 'top-right':
        return { justifyContent: 'flex-start', alignItems: 'flex-end', textAlign: 'right' };

      case 'center-left':
        return { justifyContent: 'center', alignItems: 'flex-start', textAlign: 'left' };
      case 'center-right':
        return { justifyContent: 'center', alignItems: 'flex-end', textAlign: 'right' };

      case 'bottom-left':
        return { justifyContent: 'flex-end', alignItems: 'flex-start', textAlign: 'left' };
      case 'bottom-center':
        return { justifyContent: 'flex-end', alignItems: 'center', textAlign: 'center' };
      case 'bottom-right':
        return { justifyContent: 'flex-end', alignItems: 'flex-end', textAlign: 'right' };

      default: // center
        return { justifyContent: 'center', alignItems: 'center', textAlign: 'center' };
    }
  };

  if (slides.length === 0) {
    // Fallback static hero if no slides
    return (
      <section className="hero static-hero">
        <div className="hero-content">
          <h1>Welcome to Orchid Residency</h1>
          <p>Experience comfort and luxury in the heart of Muvattupuzha.</p>
          <Link href="/booking" className="btn btn-accent btn-lg">
            Book Your Stay <ArrowRight size={20} />
          </Link>
        </div>
        <style jsx>{`
            .static-hero {
                background: linear-gradient(rgba(0,0,0,0.5), rgba(70,0,0,0.7)), url('https://placehold.co/1920x1080/800000/FFF?text=Orchid+Residency');
                background-size: cover;
                background-position: center;
            }
            .hero-content {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 100%;
                width: 100%;
            }
        `}</style>
      </section>
    );
  }

  return (
    <section className="hero slider-hero">
      {slides.map((slide, index) => {
        const posStyle = getPositionStyles(slide.textPosition);
        return (
          <div
            key={slide.id}
            className={`slide ${index === currentIndex ? 'active' : ''}`}
            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url('${slide.url}')` }}
          >
            <div className="hero-content container" style={posStyle}>
              <div>
                <h1 className="hero-title">{slide.title || 'Orchid Homes'}</h1>
                <Link href="/booking" className="btn btn-accent btn-lg">
                  Book Your Stay <ArrowRight size={20} />
                </Link>
              </div>
            </div>

            <div className="hero-bottom-info">
              <p className="subtitle">HOME STAY / IVF CARE</p>
              <p className="address">Opp. SABINE Hospital, Pezhakkapilly, Muvattupuzha</p>
            </div>
          </div>
        );
      })}

      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      <style jsx>{`
        .hero {
          height: 80vh;
          position: relative;
          overflow: hidden;
          margin-bottom: 4rem;
        }

        .slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }

        .slide.active {
          opacity: 1;
          z-index: 1;
        }

        .hero-content {
          z-index: 2;
          padding: 2rem;
          height: 100%;
          width: 100%;
          display: flex;
          flex-direction: column;
          color: white;
        }

        .hero-content h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }

        .hero-content p {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          text-shadow: 1px 1px 3px rgba(0,0,0,0.7);
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-bottom-info {
            position: absolute;
            bottom: 30px;
            left: 0;
            width: 100%;
            text-align: center;
            color: white;
            z-index: 3;
            text-shadow: 1px 1px 3px rgba(0,0,0,0.8);
            padding: 1rem;
            background: linear-gradient(transparent, rgba(0,0,0,0.7));
        }

        .hero-bottom-info .subtitle {
            font-size: 1.5rem;
            font-weight: bold;
            color: #ffecd1; /* Light accent color */
            margin-bottom: 0.5rem;
            letter-spacing: 1px;
        }

        .hero-bottom-info .address {
            font-size: 1.1rem;
            opacity: 0.9;
        }

        .btn-lg {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.2rem;
          padding: 1rem 2rem;
        }

        .dots {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 10px;
          z-index: 10;
        }

        .dot {
          width: 12px;
          height: 12px;
          background: rgba(255,255,255,0.5);
          border-radius: 50%;
          cursor: pointer;
          transition: background 0.3s;
        }

        .dot.active {
          background: white;
        }

        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}
