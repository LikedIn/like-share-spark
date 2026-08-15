import { type FC } from "react";
import { Link } from "react-router-dom";

const Privacy: FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-gray-500">Last updated: August 15, 2026</p>
            <p>
              This Privacy Policy explains how LikedIn.shop ("LikedIn," "we,"
              "us," or "our") collects, uses, and protects information when you
              visit likedin.shop or use our services.
            </p>

            <h2>1. Information We Collect</h2>
            <p>We may collect:</p>
            <ul>
              <li>
                <strong>Account data</strong>, such as your name, email address,
                account identifiers, plan, and information you provide when
                creating or managing an account.
              </li>
              <li>
                <strong>Service data</strong>, such as the LinkedIn post or
                profile information you choose to provide and records needed to
                deliver and support the service. We do not ask for your
                LinkedIn password.
              </li>
              <li>
                <strong>Contact data</strong>, including the name, email
                address, and message you submit through our contact form.
              </li>
              <li>
                <strong>Payment data</strong>. Payments are processed by our
                payment providers. We receive transaction and subscription
                details but do not store full payment-card numbers.
              </li>
              <li>
                <strong>Technical and usage data</strong>, such as IP address,
                browser and device information, referring pages, pages viewed,
                and timestamps.
              </li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use information to:</p>
            <ul>
              <li>provide, maintain, secure, and improve the service;</li>
              <li>authenticate accounts and manage subscriptions;</li>
              <li>respond to support requests and other communications;</li>
              <li>understand site usage and measure marketing performance;</li>
              <li>detect abuse, fraud, and security incidents; and</li>
              <li>comply with applicable legal obligations.</li>
            </ul>

            <h2>3. Cookies and Analytics</h2>
            <p>
              We use cookies and similar technologies for essential site
              functionality, preferences, analytics, and marketing measurement.
              The marketing site uses Google Tag Manager and Google advertising
              tags, which may collect device and usage information and set their
              own cookies. You can limit cookies through your browser settings;
              disabling them may affect some site features.
            </p>

            <h2>4. When We Share Information</h2>
            <p>
              We may share information with vendors that help us provide the
              service, including hosting, analytics, email, support, and payment
              providers. We may also disclose information when required by law,
              to protect rights and safety, or as part of a merger, financing,
              acquisition, or sale of assets. We do not sell personal
              information for money.
            </p>

            <h2>5. Data Retention and Protection</h2>
            <p>
              We keep personal information only as long as reasonably necessary
              for the purposes described above, including legal, accounting,
              and security requirements. We use reasonable administrative,
              technical, and organizational safeguards, but no internet service
              can guarantee absolute security.
            </p>

            <h2>6. Your Choices and Rights</h2>
            <p>
              Depending on where you live, you may have rights to access,
              correct, delete, restrict, or receive a copy of your personal
              information, or to object to certain processing. You may also opt
              out of marketing communications using the instructions in those
              messages. Contact us to submit a privacy request.
            </p>

            <h2>7. International Processing</h2>
            <p>
              Our providers may process information in countries other than
              your own. Where required, we use appropriate safeguards for those
              transfers.
            </p>

            <h2>8. Children</h2>
            <p>
              The service is not directed to children under 13, and we do not
              knowingly collect personal information from children under 13.
            </p>

            <h2>9. LinkedIn Disclaimer</h2>
            <p>
              LikedIn.shop is an independent service. It is not affiliated
              with, endorsed by, or sponsored by LinkedIn Corporation or its
              affiliates. LinkedIn is a trademark of its respective owner.
            </p>

            <h2>10. Changes to This Policy</h2>
            <p>
              We may update this policy from time to time. We will post the
              updated policy here and revise the date above.
            </p>

            <h2>11. Contact Us</h2>
            <p>
              For privacy questions or requests, email{" "}
              <a href="mailto:support@likedin.shop">support@likedin.shop</a> or
              use our <Link to="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
