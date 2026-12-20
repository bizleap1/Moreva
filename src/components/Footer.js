import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/images/logo.png" alt="MOREVA" width="544" height="120" loading="lazy" />
          <p>{site.company}<br />{site.address}</p>
          <p>FSSAI Lic. No. {site.fssai}</p>
        </div>
        <nav aria-label="Explore">
          <h2>Explore</h2>
          <a href="/collections/products">Shop</a>
          <a href="/pages/about-us">Our Story</a>
          <a href="/pages/information-corner">Journal</a>
          <a href="/pages/jivanti">Jivanti wholesale</a>
        </nav>
        <nav aria-label="Help">
          <h2>Help</h2>
          <a href="/policies/shipping-policy">Shipping</a>
          <a href="/policies/refund-policy">Refunds</a>
          <a href="/policies/privacy-policy">Privacy</a>
          <a href="/policies/terms-of-service">Terms</a>
        </nav>
        <div className="footer-contact">
          <h2>Talk to us</h2>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
      <p className="wrap copyright">© {new Date().getFullYear()} MOREVA</p>
    </footer>
  );
}
