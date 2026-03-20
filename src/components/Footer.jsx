import React, { useEffect } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaDiscord } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  // Scroll reveal
  useEffect(() => {
    const footer = document.querySelector(".dk-footer");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footer.classList.add("reveal");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(footer);
  }, []);

  return (
    <>
      <style>{`

      /* ================= FOOTER ================= */

      .dk-footer{
        margin-top:80px;
        padding:70px 30px 30px;
        background:rgba(15,22,35,0.7);
        backdrop-filter:blur(18px);
        border-top:1px solid var(--border);
        position:relative;
        overflow:hidden;
        opacity:0;
        transform:translateY(40px);
        transition:all 0.9s ease;
      }

      .dk-footer.reveal{
        opacity:1;
        transform:translateY(0);
      }

      /* glowing animated line */

      .dk-footer::before{
        content:"";
        position:absolute;
        top:0;
        left:0;
        right:0;
        height:2px;

        background:linear-gradient(
          90deg,
          transparent,
          var(--accent),
          var(--accent2),
          transparent
        );

        background-size:200% 100%;
        animation:footerGlow 6s linear infinite;
      }

      @keyframes footerGlow{
        0%{background-position:0%}
        100%{background-position:200%}
      }

      /* floating particles */

      .footer-particles span{
        position:absolute;
        width:4px;
        height:4px;
        border-radius:50%;
        background:var(--accent);
        opacity:0.5;
        animation:floatParticle 12s linear infinite;
      }

      @keyframes floatParticle{
        from{
          transform:translateY(0) scale(1);
          opacity:0;
        }
        20%{
          opacity:0.6;
        }
        to{
          transform:translateY(-600px) scale(0.4);
          opacity:0;
        }
      }

      .footer-container{
        max-width:1300px;
        margin:auto;
        display:grid;
        grid-template-columns:2fr 1fr 1fr 1fr;
        gap:40px;
        position:relative;
        z-index:2;
      }

      /* logo */

      .footer-logo{
        font-family:'Syne',sans-serif;
        font-weight:800;
        font-size:1.5rem;
        background:linear-gradient(90deg,var(--accent),var(--accent2));
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
      }

      .footer-logo span{
        -webkit-text-fill-color:var(--gold);
      }

      .footer-desc{
        margin-top:10px;
        font-size:0.85rem;
        color:var(--muted);
        line-height:1.6;
        max-width:260px;
      }

      .footer-heading{
        font-family:'Syne';
        font-weight:700;
        margin-bottom:15px;
        font-size:0.9rem;
      }

      .footer-links{
        list-style:none;
      }

      .footer-links li{
        margin-bottom:8px;
        font-size:0.82rem;
        color:var(--muted);
      }

      .footer-links a{
        color:var(--muted);
        text-decoration:none;
        transition:all .25s;
      }

      .footer-links a:hover{
        color:var(--accent);
        transform:translateX(3px);
      }

      /* social icons */

      .footer-socials{
        display:flex;
        gap:12px;
        margin-top:15px;
      }

      .footer-socials a{
        width:34px;
        height:34px;
        display:flex;
        align-items:center;
        justify-content:center;
        border-radius:8px;
        border:1px solid var(--border);
        background:var(--surface);
        color:var(--muted);
        transition:all .25s;
      }

      .footer-socials a:hover{
        color:var(--accent);
        border-color:var(--accent);
        transform:translateY(-2px);
      }

      /* payment badges */

      .payment-badges{
        margin-top:15px;
        display:flex;
        flex-wrap:wrap;
        gap:6px;
      }

      .pay-badge{
        padding:4px 8px;
        font-size:0.7rem;
        border-radius:6px;
        border:1px solid var(--border);
        background:var(--surface);
        color:var(--muted);
      }

      .footer-bottom{
        text-align:center;
        margin-top:40px;
        padding-top:20px;
        border-top:1px solid var(--border);
        font-size:0.75rem;
        color:var(--muted);
      }

      @media(max-width:900px){
        .footer-container{
          grid-template-columns:1fr 1fr;
        }
      }

      @media(max-width:600px){
        .footer-container{
          grid-template-columns:1fr;
        }
      }

      `}</style>

      <footer className="dk-footer">

        {/* floating particles */}
        <div className="footer-particles">
          {[...Array(18)].map((_, i) => (
            <span
              key={i}
              style={{
                left: Math.random() * 100 + "%",
                bottom: "-10px",
                animationDelay: Math.random() * 10 + "s"
              }}
            />
          ))}
        </div>

        <div className="footer-container">

          <div>
            <div className="footer-logo">
              Digi<span>Kart</span> Nepal
            </div>

            <p className="footer-desc">
              Nepal's most trusted digital marketplace for streaming,
              gaming, software and gift cards with instant delivery.
            </p>

            <div className="footer-socials">
              <a href="#"><FaFacebookF/></a>
              <a href="#"><FaInstagram/></a>
              <a href="#"><FaWhatsapp/></a>
              <a href="#"><FaDiscord/></a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Products</h4>
            <ul className="footer-links">
              <li><a href="#">Streaming</a></li>
              <li><a href="#">PC Games</a></li>
              <li><a href="#">Gift Cards</a></li>
              <li><a href="#">Software</a></li>
              <li><a href="#">Udemy Courses</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li><a href="#">How It Works</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Refund Policy</a></li>
              <li><a href="#">Customer Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li>📱 Viber / WhatsApp</li>
              <li>💬 Messenger</li>
              <li>📧 support@digikart.com</li>
              <li>🕐 9AM – 9PM</li>
            </ul>

            <div className="payment-badges">
              <span className="pay-badge">eSewa</span>
              <span className="pay-badge">Khalti</span>
              <span className="pay-badge">IME Pay</span>
              <span className="pay-badge">ConnectIPS</span>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © {year} DigiKart Nepal — All rights reserved
        </div>

      </footer>
    </>
  );
}

export default Footer;