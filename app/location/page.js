'use client';

import { useState, useEffect } from 'react';

export default function LocationPage() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('/api/location')
            .then(res => res.json())
            .then(setData);
    }, []);

    if (!data) return <div className="loading">Loading location...</div>;

    return (
        <div className="location-page container">
            <h1>Our Location</h1>

            <div className="location-content">
                <div className="address-section">
                    <h2>Orchid Residency</h2>
                    <div className="address-text">{data.address}</div>

                    <div className="contact-details">
                        <p><strong>Phone:</strong> {data.phone}</p>
                        <p><strong>Email:</strong> {data.email}</p>
                    </div>

                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Orchid+Residency+Muvattupuzha"
                        target="_blank"
                        className="btn btn-primary"
                        rel="noopener noreferrer"
                    >
                        Get Directions
                    </a>
                </div>

                <div className="map-section">
                    <iframe
                        src={data.mapUrl}
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>

            <style jsx>{`
        /* Same styles as before */
        .location-page { padding: 2rem 1rem; }
        h1 { text-align: center; color: var(--primary); margin-bottom: 3rem; }
        .location-content { display: flex; flex-wrap: wrap; gap: 3rem; justify-content: center; }
        .address-section { flex: 1; min-width: 300px; max-width: 400px; background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); height: fit-content; }
        .address-section h2 { color: var(--accent); margin-bottom: 1rem; }
        .address-text { margin-bottom: 1rem; font-size: 1.1rem; line-height: 1.5; white-space: pre-line; }
        .contact-details { margin: 2rem 0; padding-top: 1rem; border-top: 1px solid #eee; }
        .map-section { flex: 2; min-width: 300px; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .btn { display: inline-block; margin-top: 1rem; width: 100%; text-align: center; }
        .loading { text-align: center; padding: 5rem; }
      `}</style>
        </div>
    );
}
