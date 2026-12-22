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
        className={`${wrap} grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1.1fr_1fr]`}
      >
        <div>
          <Link to="/" className="inline-flex min-h-11 items-center">
            <Logo />
          </Link>
          <p className={`mt-4 text-base font-semibold ${gold}`}>Precision That Rises Above.</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#e0e6ef]">
            An aviation group bringing together education, workforce solutions and institutional
            development.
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
            Enquiry centre{" "}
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
          </div>
        </div>
      </div>
    </footer>
  );
}
