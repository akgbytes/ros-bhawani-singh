import type { Metadata } from "next";
import Link from "next/link";

import { PolicyPage, PolicySection } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Republic of Sabjiwala handles information when you visit this website or contact us.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy" summary="How Republic of Sabjiwala handles information when you visit this website or contact us.">
      <PolicySection title="Website visits">
        <p>
          We use a first-party cookie containing a randomly generated browser identifier to count visits.
          The counter uses that identifier to count the same browser at most once in a rolling 24-hour
          period. It does not use your name, email address, or IP address to identify repeat visits.
        </p>
        <p>
          The marker for your last counted visit expires after 24 hours. The total shown in the
          footer is a combined count for all browsers. See our{" "}
          <Link href="/cookie-policy" className="text-ros-forest underline underline-offset-4">Cookie Policy</Link>
          {" "}for how long the cookie stays in your browser and how to remove it.
        </p>
      </PolicySection>

      <PolicySection title="Technical information">
        <p>
          When you request a page, the services that deliver this website receive technical data such
          as your IP address, browser details, and the requested URL. Hosting services may keep
          request logs to operate, secure, and troubleshoot the site.
        </p>
      </PolicySection>

      <PolicySection title="Information you send us">
        <p>
          If you email us, we receive your email address and any information you choose to include.
          We use that information to respond to your enquiry and follow up where needed. You can
          contact us to ask about the information you shared or to request a correction or deletion.
        </p>
      </PolicySection>

      <PolicySection title="External websites">
        <p>
          The site links to external services, including social media. Those services handle data
          under their own privacy policies when you visit them.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
