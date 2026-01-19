'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Wifi, Car, Coffee } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <HeroSlider />

      {/* About Section */}
      <section className="about container">
        <h2>About Us</h2>
        <p>
          Orchid Residency offers a perfect blend of modern amenities and traditional hospitality.
          Whether you are visiting for business or leisure, our residency ensures a comfortable and memorable stay.
          Located conveniently in Muvattupuzha, we provide easy access to major attractions and transport hubs.
        </p>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Our Facilities</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3>Lift Facility</h3>
              <p>Easy access for all floors.</p>
            </div>
            <div className="feature-card">
              <h3>Free WiFi</h3>
              <p>High-speed internet connectivity.</p>
            </div>
            <div className="feature-card">
              <h3>Power Backup</h3>
              <p>24/7 Generator support.</p>
            </div>
            <div className="feature-card">
              <h3>Hot Water</h3>
              <p>Available in all rooms.</p>
            </div>
            <div className="feature-card">
              <h3>Car Parking</h3>
              <p>Spacious parking area.</p>
            </div>
            <div className="feature-card">
              <h3>TV</h3>
              <p>Entertainment in every room.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about {
          padding-bottom: 4rem;
          text-align: center;
        }

        .about h2 {
          color: var(--primary);
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
        }

        .about > p {
          max-width: 800px;
          margin: 0 auto 3rem;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          padding: 2rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }

        .feature-card:hover {
          transform: translateY(-5px);
        }

        .feature-card h3 {
          margin: 1rem 0 0.5rem;
          color: var(--primary);
        }

        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
}
