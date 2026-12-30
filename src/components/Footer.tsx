import { nav, divisions, divisionPath } from "@/data/site";
import { wrap, gold } from "@/lib/styles";
import { Link } from "./Link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";

export function Footer() {
  const footerLink =
    "inline-flex min-h-11 items-center text-sm text-[#e0e6ef] hover:text-[#e0bd76]";
  return (
    <footer className="bg-[#0b1729] text-white">
      <div
        className={`${wrap} grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1.15fr_1fr]`}
      >
        <div>
          <Link to="/" className="inline-flex min-h-11 items-center">
            <Logo />
          </Link>
          <p className={`mt-4 text-base font-semibold ${gold}`}>Precision That Rises Above.</p>
          <p className="mt-1 text-xs italic text-[#cfd7e4]">
            L’excellence prend son envol. — Excellence takes flight.
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#e0e6ef]">
            Royal Garud Aviation Ventures Pvt. Ltd. — bridging education, aviation and industry
            under one unified corporate identity.
          </p>
        </div>
        <div>
          <h2 className="mb-1 text-base font-bold">Quick Links</h2>
          <ul>
            {nav.slice(1).map(([name, to]) => (
              <li key={to}>
                <Link to={to} className={footerLink}>
                  {name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/admin" className={footerLink}>
                Admin Dashboard
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-1 text-base font-bold">Our Divisions</h2>
          <ul>
            {divisions.map((d) => (
              <li key={d.id}>
                <Link to={divisionPath(d.id)} className={footerLink}>
                  {d.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/partnerships" className={footerLink}>
                Institutional Partnerships
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-1 text-base font-bold">Contact</h2>
          <Link to="/contact" className={footerLink}>
            Enquiry Centre{" "}
            <span className="ml-2">
              <Icon name="arrow" size={15} />
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-[#e0e6ef]">
            Royal Garud Aviation Ventures Pvt. Ltd.
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 py-3`}>
          <p className="py-2 text-sm text-[#e0e6ef]">
            © {new Date().getFullYear()} Royal Garud Aviation Ventures Pvt. Ltd.
          </p>
          <div className="flex flex-wrap gap-x-5">
            <Link to="/privacy" className={footerLink}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={footerLink}>
              Terms & Conditions
            </Link>
            <Link to="/refund-policy" className={footerLink}>
              Refund & Cancellation
            </Link>
            <Link to="/delivery-policy" className={footerLink}>
              Delivery Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
