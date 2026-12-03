import { useState, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "../ui/Logo";
import { Container } from "./Container";
import { scrollToId } from "../../lib/scrollToId";
import styles from "./Header.module.css";

const NAV = [
  { label: "Career Paths", to: "/career-paths" },
  { label: "Why SkipperX", to: "/why-skipperx" },
  { label: "Community", hash: "community" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function onHash(id: string) {
    setOpen(false);
    scrollToId(id);
  }

  function onEnquire(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) {
    event.preventDefault();
    setOpen(false);
    if (pathname === "/contact") {
      scrollToId("enquiry");
      return;
    }
    if (document.getElementById("contact")) {
      scrollToId("contact");
      return;
    }
    navigate("/contact#enquiry");
  }

  return (
    <header className={styles.header}>
      <Container as="div" className={styles.inner}>
        <div className={styles.bar}>
          <Link
            to="/"
            className={styles.brand}
            aria-label="SkipperX home"
            onClick={() => setOpen(false)}
          >
            <Logo size={24} />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
          {NAV.map((item) =>
            "to" in item ? (
              <Link
                key={item.label}
                className={`${styles.navLink}${pathname === item.to ? ` ${styles.navCurrent}` : ""}`}
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                className={styles.navLink}
                href={`#${item.hash}`}
                onClick={(event) => {
                  event.preventDefault();
                  onHash(item.hash);
                }}
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className={styles.desktopCta}>
          <a href="#contact" className={styles.enquire} onClick={onEnquire}>
            Enquire Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-nav" className={styles.mobilePanel}>
          <nav className={styles.mobileNav} aria-label="Mobile">
            {NAV.map((item) =>
              "to" in item ? (
                <Link
                  key={item.label}
                  className={styles.mobileLink}
                  to={item.to}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  className={styles.mobileLink}
                  href={`#${item.hash}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onHash(item.hash);
                  }}
                >
                  {item.label}
                </a>
              ),
            )}
            <a href="#contact" className={styles.mobileEnquire} onClick={onEnquire}>
              Enquire Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

