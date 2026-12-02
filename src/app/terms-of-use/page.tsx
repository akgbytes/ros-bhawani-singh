import type { Metadata } from "next";

import { PolicyPage, PolicySection } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the Republic of Sabjiwala website and its content.",
};

export default function TermsOfUsePage() {
  return (
    <PolicyPage title="Terms of Use" summary="These terms cover your use of the Republic of Sabjiwala website.">
      <PolicySection title="Using this website">
        <p>
          This website shares information about Republic of Sabjiwala and its initiatives. Plans and
          project descriptions may change as the work develops.
        </p>
        <p>
          Use the website lawfully and respect the rights of others. Do not disrupt its operation,
          attempt to access restricted systems, or misrepresent your affiliation with Republic of Sabjiwala.
        </p>
      </PolicySection>

      <PolicySection title="Using our content">
        <p>
          The text, branding, images, and design on this site may be protected by intellectual
          property rights. You may link to public pages. For copying or republishing beyond what
          applicable law allows, ask the relevant rights holder for permission.
        </p>
      </PolicySection>

      <PolicySection title="External links">
        <p>
          Other websites and services have their own terms. Review those terms when you follow a
          link from this website.
        </p>
      </PolicySection>

      <PolicySection title="Changes to the website and these terms">
        <p>
          We may update the website and these terms as the site changes. You can find the current
          terms on this page.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
