import { useEffect, useState } from 'react';
import './Header.css';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function Header() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.history.replaceState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <a
        href="#home"
        className="site-logo"
        aria-label="Through My Lens - Home"
        onClick={handleHomeClick}
      >
        <img src="/images/logo.svg" alt="" />
      </a>

      <nav className="main-navigation" aria-label="Main navigation">
        {navigation.map((item) => {
          const sectionId = item.href.slice(1);
          const isActive = activeSection === sectionId;

          return (
            <a
              key={item.label}
              href={item.href}
              aria-current={isActive ? 'location' : undefined}
              onClick={item.href === '#home' ? handleHomeClick : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <span className="header-caption">PHOTOGRAPHY JOURNAL</span>
    </header>
  );
}

export default Header;
