import type { Metadata } from "next";
<<<<<<< HEAD
=======
import Script from "next/script";
>>>>>>> 2925126 (Resolve errors)
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajeev Portfolio",
  description: "Created By Rajeev Patel",
  generator: "Rajeev Patel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
<<<<<<< HEAD
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
=======
          html {
            font-family: ${GeistSans.style.fontFamily};
            --font-sans: ${GeistSans.variable};
            --font-mono: ${GeistMono.variable};
          }
        `}</style>

        <Script id="spa-github-pages-fix" strategy="beforeInteractive">
          {`
            (function (l) {
              if (l.search[1] === "/") {
                var decoded = l.search
                  .slice(1)
                  .split("&")
                  .map(function (s) {
                    return s.replace(/~and~/g, "&");
                  })
                  .join("?");

                window.history.replaceState(
                  null,
                  null,
                  l.pathname.slice(0, -1) + decoded + l.hash
                );
              }
            })(window.location);
          `}
        </Script>
      </head>

      <body>{children}</body>
    </html>
  );
}
>>>>>>> 2925126 (Resolve errors)
