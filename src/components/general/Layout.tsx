import Icon from "@/components/Icon";
import Link from "next/link";
import { useRouter } from "next/router";
import { ReactNode } from "react";
import { service } from "@/content/directory";

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="React Native Belgium home">
      <svg
        viewBox="0 0 64 58"
        width="50"
        height="46"
        fill="none"
        strokeWidth="3.5"
        aria-hidden="true"
      >
        {[0, 60, -60].map((angle, i) => (
          <ellipse
            key={angle}
            cx="32"
            cy="29"
            rx="29"
            ry="11"
            stroke={["currentColor", "#f6ba00", "#ea3c31"][i]}
            transform={"rotate(" + angle + " 32 29)"}
          />
        ))}
        <circle cx="32" cy="29" r="4.8" fill="currentColor" />
      </svg>
      <span>
        React Native
        <br />
        Belgium
      </span>
    </Link>
  );
}
export const repository =
  "https://github.com/easystreet-be/reactnative.be_data";
export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useRouter();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="wrap">
        <Brand />
        <nav aria-label="Main">
          {["Projects", "Companies", "Guides"].map((name) => {
            const path = "/" + name.toLowerCase();
            return (
              <Link
                key={name}
                href={path}
                aria-current={
                  pathname === path
                    ? "page"
                    : pathname.startsWith(path + "/")
                    ? "true"
                    : undefined
                }
              >
                {name}
              </Link>
            );
          })}
        </nav>
        <Link className="button small" href="/contribute">
          Add a project <Icon name="add" />
        </Link>
      </header>
      <main id="main" className="wrap">
        {children}
      </main>
      <footer>
        <div className="wrap">
          <div className="foot-intro">
            <Brand />
            <p>
              Maintained by{" "}
              <a href={service("/", "maintainer")}>
                Easy Street <Icon name="external" />
              </a>
              , a listed studio in Hasselt. Listings are free and open to
              Belgian teams.
            </p>
          </div>
          <div className="foot-links">
            <Link href="/contribute">Suggest a correction</Link>
            <a href={repository}>
              GitHub <Icon name="external" />
            </a>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/cookie-policy">Cookies</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
