import type { Metadata } from "next";

import { IntroSplash } from "@/components/intro/intro-splash";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import { brush, display, montagu } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Republic of Sabjiwala",
    template: "%s · Republic of Sabjiwala",
  },
  description:
    "The Republic of Sabjiwala (ROS) is building a better society around the vegetables and fruit everyone eats — for the people, by the people, of the people.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montagu.variable} ${brush.variable} ${display.variable} antialiased`}
    >
      <body>
        <IntroSplash />
        <div className="site flex min-h-dvh flex-col overflow-x-clip">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
