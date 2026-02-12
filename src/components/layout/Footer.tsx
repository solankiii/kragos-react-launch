import { Link } from "react-router-dom";
import { companyInfo, products } from "@/data/siteData";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-secondary pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <span className="font-heading text-2xl font-bold tracking-wider text-secondary">
              KR<span className="text-primary">A</span>GOS
            </span>
            <p className="mt-4 text-sm text-secondary/60 leading-relaxed">
              {companyInfo.description}
            </p>
            <p className="mt-3 text-xs text-secondary/40">Partner in growth stories since {companyInfo.founded}</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-secondary/80">Products</h4>
            <ul className="space-y-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="text-sm text-secondary/60 hover:text-primary transition-colors">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-secondary/80">Company</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-sm text-secondary/60 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-sm text-secondary/60 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-sm text-secondary/60 hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-secondary/80">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="text-sm text-secondary/60 hover:text-primary transition-colors">{companyInfo.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="text-sm text-secondary/60 hover:text-primary transition-colors">{companyInfo.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span className="text-sm text-secondary/60">{companyInfo.offices[0].address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-secondary/40">© {new Date().getFullYear()} Kragos Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-secondary/40 hover:text-primary text-xs transition-colors">LinkedIn</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-secondary/40 hover:text-primary text-xs transition-colors">Facebook</a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-secondary/40 hover:text-primary text-xs transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
