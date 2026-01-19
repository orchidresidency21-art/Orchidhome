'use client';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Orchid Homes, Muvattupuzha</p>
        <div className="contact-info">
          <p>Phone: 80751 96723</p>
          <p>Address: Opp. SABINE Hospital, Pezhakkapilly</p>
        </div>
      </div>
      <style jsx>{`
        .footer {
          background-color: var(--text-main);
          color: var(--text-light);
          padding: 2rem 0;
          margin-top: auto;
          text-align: center;
        }
        .contact-info {
          margin-top: 1rem;
          font-size: 0.9rem;
          opacity: 0.8;
        }
      `}</style>
    </footer>
  );
}
