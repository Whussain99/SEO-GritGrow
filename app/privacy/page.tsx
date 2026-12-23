import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How GritGrow collects, uses, stores and protects your personal information, and your rights under UK GDPR.",
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <h1>Privacy policy.</h1>
          <p className="lead">Last updated: 23 December 2026</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap legal">
          <h2>1. Who we are</h2>
          <p>
            GritGrow (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a marketing agency for
            tradespeople, based in the United Kingdom. We are the controller of the
            personal information described on this page. Our contact details are:
          </p>
          <p>
            [Registered business name and legal status] <br />
            [Registered or trading address] <br />
            Email: {site.email} <br />
            [Company number, if registered] <br />
            [ICO registration number, once registered]
          </p>

          <h2>2. What information we collect</h2>
          <p>We only collect information you give us through our enquiry form:</p>
          <ul>
            <li>Your name</li>
            <li>Your phone number and email address</li>
            <li>Your trade, and the town or area you cover</li>
            <li>The services you are interested in, if you tick any</li>
            <li>Anything you write in the message box</li>
          </ul>
          <p>
            We do not use cookies or tracking tools on this website, and we do not
            collect information about your browsing.
          </p>

          <h2>3. Why we use it, and our legal basis</h2>
          <ul>
            <li>
              <strong>To reply to your enquiry and arrange a call or proposal.</strong>{" "}
              This is based on your consent, which you give by ticking the box on the
              enquiry form. You can withdraw consent at any time (see section 7).
            </li>
            <li>
              <strong>If you become a client,</strong> we use your details to deliver
              the agreed services and keep the records we are required to keep. This
              is based on taking steps at your request before a contract, and on the
              contract itself.
            </li>
          </ul>
          <p>
            We do not use your information for marketing unless you separately ask us
            to. We do not sell your information.
          </p>

          <h2>4. Who we share it with</h2>
          <p>
            We share your information only with the service providers we need to run
            the business, and only as far as necessary:
          </p>
          <ul>
            <li>
              <strong>Hosting:</strong> Vercel, Inc., which hosts this website. Vercel
              may process data in the United States under appropriate safeguards.
            </li>
            <li>
              <strong>Email delivery:</strong> Resend, Inc., which sends each enquiry
              from our website to our inbox. Resend keeps a copy of these emails for
              [number] days.
            </li>
          </ul>
          <p>We do not share your information with anyone else for their own purposes.</p>

          <h2>5. How long we keep it</h2>
          <p>
            If your enquiry does not lead to work, we delete your details [12 months]
            after our last contact with you. If you become a client, we keep your
            details for the length of the working relationship and for [6 years] after
            it ends, so we can meet our legal and accounting obligations.
          </p>

          <h2>6. How we keep it safe</h2>
          <p>
            The website is served over HTTPS. Access to enquiry information is limited to
            people at GritGrow who need it to reply to you. We do not store enquiry
            details on the website itself.
          </p>

          <h2>7. Your rights</h2>
          <p>Under UK data protection law you have the right to:</p>
          <ul>
            <li>ask for a copy of the information we hold about you</li>
            <li>ask us to correct information that is wrong</li>
            <li>ask us to delete your information</li>
            <li>ask us to limit how we use it</li>
            <li>object to our use of it, and ask for your information in a portable format</li>
            <li>withdraw your consent at any time, without affecting anything done before</li>
          </ul>
          <p>
            To use any of these rights, email {site.email}. We will reply within one
            month. We may need to check your identity first.
          </p>

          <h2>8. Complaints</h2>
          <p>
            If you are unhappy with how we handle your information, please contact us
            first so we can put it right. You also have the right to complain to the
            Information Commissioner&apos;s Office (ICO) at{" "}
            <a className="text-link" href="https://ico.org.uk" rel="noopener noreferrer">
              ico.org.uk
            </a>
            .
          </p>

          <h2>9. Changes to this policy</h2>
          <p>
            We may update this page from time to time. The date at the top shows when
            it last changed.
          </p>
        </div>
      </section>
    </main>
  );
}
