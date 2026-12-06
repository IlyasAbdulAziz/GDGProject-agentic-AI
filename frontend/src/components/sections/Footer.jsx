import twitterIcon from '../../assets/icon-twitter-x.svg';
import instagramIcon from '../../assets/icon-instagram.svg';
import facebookIcon from '../../assets/icon-facebook.svg';
import linkedinIcon from '../../assets/icon-linkedin.svg';

const FOOTER_COLUMNS = [
  {
    heading: 'PRIVACY',
    links: [
      { label: 'Terms of use', page: 'home', hash: '#newsletter' },
      { label: 'Privacy policy', page: 'home', hash: '#newsletter' },
      { label: 'Cookies', page: 'home', hash: '#newsletter' },
    ],
  },
  {
    heading: 'SERVICES',
    links: [
      { label: 'Shop', page: 'home', hash: '#categories' },
      { label: 'Saved Menu', page: 'favorites', hash: '#/favorites' },
      { label: 'Menu', page: 'home', hash: '#catalog' },
    ],
  },
  {
    heading: 'ABOUT US',
    links: [
      { label: 'Find a location', page: 'story', hash: '#/story' },
      { label: 'About us', page: 'story', hash: '#/story' },
      { label: 'Our story', page: 'story', hash: '#/story' },
    ],
  },
  {
    heading: 'INFORMATION',
    links: [
      { label: 'Plans & pricing', page: 'home', hash: '#catalog' },
      { label: 'Sell your products', page: 'home', hash: '#promo' },
      { label: 'Jobs', page: 'home', hash: '#newsletter' },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: 'X (Twitter)', href: '#footer', icon: twitterIcon },
  { label: 'Instagram', href: '#footer', icon: instagramIcon },
  { label: 'Facebook', href: '#footer', icon: facebookIcon },
  { label: 'LinkedIn', href: '#footer', icon: linkedinIcon },
];

export default function Footer({ onNavigate }) {
  const handleLinkClick = (event, link) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(link.page, link.hash);
  };

  return (
    <footer
      id="footer"
      className="w-full bg-espresso-dark py-16 text-surface-white lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:grid-cols-2 lg:grid-cols-6 lg:px-12">
        <div>
          <a
            href="#hero"
            onClick={(event) =>
              handleLinkClick(event, { page: 'home', hash: '#hero' })
            }
            className="font-display text-brand font-bold lowercase text-surface-white"
          >
            Coffea
          </a>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.heading} className="flex flex-col gap-4">
            <h3 className="font-display text-footer-heading font-medium uppercase text-surface-white">
              {column.heading}
            </h3>
            <ul className="flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.hash}
                    onClick={(event) => handleLinkClick(event, link)}
                    className="font-ui text-body font-normal text-surface-white/90 transition-opacity hover:opacity-75"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-5">
          <h3 className="font-display text-footer-heading font-medium uppercase text-surface-white">
            SOCIAL MEDIA
          </h3>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-8 w-8 items-center justify-center transition-opacity hover:opacity-75"
              >
                <img src={social.icon} alt="" className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
