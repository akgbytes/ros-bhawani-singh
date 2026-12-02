import type { Metadata } from "next";
import Link from "next/link";

import { PolicyPage, PolicySection } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How the Republic of Sabjiwala website uses a cookie to count visits.",
};

export default function CookiePolicyPage() {
  return (
    <PolicyPage title="Cookie Policy" summary="This website uses a first-party cookie to identify repeat visits in the same browser.">
      <PolicySection title="Visit counter cookie">
        <p>
          The <code className="rounded bg-ros-lime px-1 py-0.5 text-sm text-ros-forest">ros_visitor</code>
          {" "}cookie contains a random browser identifier. It lets us count a visit once from that
          browser, even when you refresh or open another page during the same 24-hour window.
        </p>
        <p>
          The cookie can stay in your browser for up to 365 days and its expiry is refreshed when
          the counter responds successfully. The server uses a separate 24-hour record to decide
          when the browser can count again.
        </p>
      </PolicySection>

      <PolicySection title="Managing cookies">
        <p>
          You can delete or block the cookie through your browser settings. The site content remains
          available if you block it. If you delete it and later allow it again, the browser may be
          counted as a new visit.
        </p>
      </PolicySection>

      <PolicySection title="External websites">
        <p>
          If you follow a link to another website, that website may set its own cookies. See our{" "}
          <Link href="/privacy-policy" className="text-ros-forest underline underline-offset-4">Privacy Policy</Link>
          {" "}for more about how this website handles information.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
