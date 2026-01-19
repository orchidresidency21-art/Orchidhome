'use client';

import { useState, useEffect } from 'react';
import { Loader } from 'lucide-react';

export default function GalleryPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/gallery')
            .then(res => res.json())
            .then(data => {
                setItems(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="gallery-page container">
            <h1>Photo & Video Gallery</h1>

            {loading ? (
                <div className="loading"><Loader className="spin" /> Loading gallery...</div>
            ) : (
                <div className="gallery-grid">
                    {items.map((item) => (
                        <div key={item.id} className="gallery-item">
                            {item.type === 'video' ? (
                                <div className="video-placeholder">
                                    Video: {item.title}
                                    {/* Real video tag would go here if URL was a real video file */}
                                </div>
                            ) : (
                                <img src={item.url} alt={item.title} />
                            )}
                            <div className="caption">{item.title}</div>
                        </div>
                    ))}
                    {items.length === 0 && <p>No images found in gallery.</p>}
                </div>
            )}

            <style jsx>{`
        .gallery-page {
          padding: 2rem 1rem;
        }

        h1 {
          color: var(--primary);
          text-align: center;
          margin-bottom: 2rem;
        }

        .loading {
          text-align: center;
          padding: 2rem;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        
        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .gallery-item {
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          background: white;
          transition: transform 0.2s;
        }

        .gallery-item:hover {
          transform: translateY(-5px);
        }

        .gallery-item img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          display: block;
        }
        
        .video-placeholder {
          width: 100%;
          height: 250px;
          background-color: #333;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .caption {
          padding: 1rem;
          text-align: center;
          font-weight: 500;
          color: var(--primary);
        }
      `}</style>
        </div>
    );
}
