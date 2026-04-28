import { Phone, Mail, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useAbout } from "@/hooks/usePhone";
import { formatPhoneForDisplay, formatPhoneForTel } from "@/utils/phone";
import { useCallCount } from "@/services/modules/callcount";

const Footer = () => {
  const { about } = useAbout();

  const fallbackphone = "9941350646";
  const phoneRaw = about?.phone_no_one ?? fallbackphone;
  const phoneHref = formatPhoneForTel(phoneRaw) ?? `tel:+91${fallbackphone}`;
  const phoneText = formatPhoneForDisplay(phoneRaw) ?? `+91 ${fallbackphone}`;

  const phoneRaw2 = about?.phone_no_two ?? fallbackphone;
  const phoneHref2 = formatPhoneForTel(phoneRaw2) ?? `tel:+91${fallbackphone}`;
  const phoneText2 = formatPhoneForDisplay(phoneRaw2) ?? `+91${fallbackphone}`;

  const { increaseCallCount } = useCallCount();

  const handleCallClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    try {
      await increaseCallCount();
    } catch (err) {
      console.error("Error increasing call count:", err);
    }

    window.location.href = phoneHref;
  };

  return (
    <footer className="bg-foreground text-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 -translate-y-1">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path
            d="M0 60L1440 60L1440 30C1200 0 960 60 720 30C480 0 240 60 0 30L0 60Z"
            className="fill-foreground"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="rounded-xl flex items-center justify-center">
                <img src={logo} alt="Tiny Todds" className="w-34 h-14 rounded-sm" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-background">
                  Tiny Todds
                </h3>
                <p className="text-xs text-background/60">Therapy Care</p>
              </div>
            </div>

            <p className="text-background/70 text-sm leading-relaxed">
              Care with Compassion. Helping children with autism reach their full
              potential through early intervention.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-base text-background mb-5">
              Quick Links
            </h4>

            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/quiz"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Quiz
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/about-autism"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  About Autism
                </Link>
              </li>

              <li>
                <Link
                  to="/about-us"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/gallery"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Gallery
                </Link>
              </li>

              <li>
                <Link
                  to="/videos"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Videos
                </Link>
              </li>

              <li>
                <Link
                  to="/booking"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Book Appointment
                </Link>
              </li>

              <li>
                <Link
                  to="/branches"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Branches
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-base text-background mb-5">
              Our Services
            </h4>

            <ul className="space-y-2.5">
              {[
                "Speech Therapy",
                "Occupational Therapy",
                "Behavioral Therapy",
                "Special Education",
                "Parent Training",
                "Early Intervention",
              ].map((service) => (
                <li key={service} className="text-background/70 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-base text-background mb-5">
              Contact Us
            </h4>

            <div className="space-y-3">
              <a
                href={phoneHref}
                onClick={handleCallClick}
                className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                {phoneText}
              </a>

              <a
                href={phoneHref2}
                onClick={handleCallClick}
                className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                {phoneText2}
              </a>

              <a
                href="mailto:tinytoddstherapycare@gmail.com"
                className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                tinytoddstherapycare@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-background/10 text-center">
          <p className="text-background/50 text-sm flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-primary fill-current" /> for
            children everywhere
          </p>
          <p className="text-background/40 text-xs mt-2">
            © {new Date().getFullYear()} Tiny Todds Therapy Care. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;