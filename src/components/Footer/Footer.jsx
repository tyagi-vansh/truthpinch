import {
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

import "./Footer.css";

function IconThreads() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.474 12.01v-.02c.024-3.579 1.23-6.43 3.583-8.476C7.106 1.567 9.59.637 12.593.5h.16c2.304.05 4.405.82 6.07 2.232 1.73 1.463 2.83 3.534 3.267 6.155l-2.044.333c-.323-1.958-1.09-3.469-2.332-4.554-1.188-1.038-2.778-1.621-4.593-1.664h-.13c-2.4.116-4.342.874-5.924 2.307-1.527 1.385-2.395 3.47-2.414 6.291v.02c.02 2.76.678 4.889 2.014 6.501 1.337 1.605 3.264 2.419 5.731 2.437h.006c1.98-.014 3.517-.516 4.694-1.536.86-.742 1.453-1.78 1.77-3.087a5.3 5.3 0 0 1-1.97.375c-2.336 0-3.91-1.255-4.07-3.273-.1-1.267.38-2.401 1.34-3.196.87-.72 2.08-1.107 3.41-1.107.247 0 .494.013.738.04 1.167.13 2.11.577 2.749 1.303.74.845 1.079 2.017.978 3.39-.18 2.49-1.16 4.367-2.826 5.43-1.33.843-2.93 1.275-4.752 1.288Zm2.602-8.993c-.16-.018-.32-.027-.479-.027-.786 0-1.46.218-1.953.63-.426.352-.643.84-.593 1.452.086 1.073.818 1.554 2.026 1.554.518 0 1.002-.112 1.43-.334.57-.295.989-.77 1.194-1.364a3.43 3.43 0 0 0 .106-.55c.066-.718-.107-1.254-.457-1.607a2.44 2.44 0 0 0-1.274-.754Z"/>
    </svg>
  );
}

function Footer() {
  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://www.facebook.com/share/19WdAQkYLo/",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/truthpinch_news/",
    },
    {
      name: "Threads",
      icon: IconThreads,
      url: "https://www.threads.com/@truthpinch_news",
    },
    {
      name: "X",
      icon: Twitter,
      url: "https://x.com/TRUTHPINCHNEWS",
    },
  ];

  return (
    <footer className="site-footer">

      <div className="container footer-inner">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <h2>Truth Pinch</h2>

            <p>
              निर्भीक निष्पक्ष विश्वसनीय
            </p>
          </div>


          {/* Social */}
          <div className="footer-social">

            <span className="footer-social-label">
              हमसे जुड़ें
            </span>

            <div className="footer-social-icons">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-social-link"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <Icon size={17} />
                  </a>
                );
              })}

            </div>

          </div>

        </div>


        {/* Copyright */}
        <div className="footer-bottom">

          <span>
            © 2026 Truth Pinch. All rights reserved.
          </span>

          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Disclaimer</a>
            <a href="#">About Us</a>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;