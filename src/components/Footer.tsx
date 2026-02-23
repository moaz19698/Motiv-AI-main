import { Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";
import { useLanguage } from "@/i18n";

const Footer = () => {
  const { t, isRTL } = useLanguage();

  const footerLinks = {
    support: {
      title: t("footer.sections.support"),
      links: [

        { name: t("footer.links.contact"), href: "/contact" },
      ]
    },
    company: {
      title: t("footer.sections.company"),
      links: [
        { name: t("footer.links.about"), href: "/about" },
        { name: t("footer.links.blog"), href: "/blog" },
      ]
    },
    legal: {
      title: t("footer.sections.legal"),
      links: [
        { name: t("footer.links.terms"), href: "/terms" },
        { name: t("footer.links.privacy"), href: "/privacy" },
      ]
    }
  };

  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-3">
            <BrandLogo className="mb-6" size="lg" />
            <p className="text-muted-foreground space-arabic leading-relaxed mb-6 max-w-md">
              {t("footer.description")}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""} hover:text-primary transition-colors duration-200 group`}>
                <Mail className="h-4 w-4 text-primary group-hover:scale-110 transition-transform duration-200" />
                <span className="text-sm">motivai@gmail.com</span>
              </div>
      
              <div className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""} hover:text-primary transition-colors duration-200 group`}>
                <MapPin className="h-4 w-4 text-primary group-hover:scale-110 transition-transform duration-200" />
                <span className="text-sm">{t("footer.location")}</span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className={`flex items-center space-x-4 ${isRTL ? "space-x-reverse" : ""} mt-6`}>
              <a href="#" className="h-8 w-8 bg-background rounded-full flex items-center justify-center border border-border hover:bg-primary hover:text-white hover:border-primary transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="h-8 w-8 bg-background rounded-full flex items-center justify-center border border-border hover:bg-primary hover:text-white hover:border-primary transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="h-8 w-8 bg-background rounded-full flex items-center justify-center border border-border hover:bg-primary hover:text-white hover:border-primary transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
              </a>
              <a href="#" className="h-8 w-8 bg-background rounded-full flex items-center justify-center border border-border hover:bg-primary hover:text-white hover:border-primary transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-semibold text-foreground mb-4 space-arabic">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm space-arabic"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border flex justify-center items-center">
          <p className="text-muted-foreground text-sm space-arabic text-center">
            {t("footer.copyright", { year: new Date().getFullYear() })}
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
