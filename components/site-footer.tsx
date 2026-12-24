import { contractor } from "@/lib/site-config"
import { SiteBrand } from "@/components/site-brand"
import { BackToTop } from "@/components/back-to-top"

export function SiteFooter() {
  const { business, location } = contractor
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <SiteBrand />
            <p>{location.serviceAreaLabel}</p>
            <BackToTop />
          </div>
          <div>
            <b>Contact</b>
            <a href={business.phoneHref}>{business.phone}</a>
            {business.email && <a href={"mailto:" + business.email}>{business.email}</a>}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {year} {business.name}</p>
          <a href="https://contractor.murdockops.com/" target="_blank" rel="noopener noreferrer">Website by MurdockOps</a>
        </div>
      </div>
    </footer>
  )
}
