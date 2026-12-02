import './Header.css';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function Header() {
  return (
    <header className="site-header">
      <a href="#home" className="site-logo" aria-label="Through My Lens - Home">
        Through My Lens<span>.</span>
      </a>

      <nav className="main-navigation" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <span className="header-caption">PHOTOGRAPHY JOURNAL</span>
    </header>
  );
}

export default Header;
