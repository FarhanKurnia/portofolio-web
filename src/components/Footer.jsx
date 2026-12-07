import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <span>© {new Date().getFullYear()} Farhan Kurnia</span>
        <span>Made thoughtfully, in Yogyakarta.</span>
      </div>
    </footer>
  );
};

export default Footer;