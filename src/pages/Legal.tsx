import PageIntro from "../components/PageIntro";
import { branches } from "../data/branches";
import { email } from "../data/site";

// Plain-language policies describing how this website works. Have them reviewed before going live.

const phone = branches[0].phone;

export function PrivacyPolicy() {
  return (
    <>
      <PageIntro crumb="Privacy Policy" eyebrow="Legal" lines={["Privacy Policy"]} lede="How this website handles your information." />
      <section className="section">
        <div className="wrap post-wrap post-body">
          <div>
            <h2>What we collect</h2>
            <p>
              This website does not store personal data. When you use the enquiry or contact form, the details you type (name,
              phone, branch, interest and message) are placed into a WhatsApp message on your own device, which you choose
              whether to send to Evolution Fitness.
            </p>
          </div>
          <div>
            <h2>How we use it</h2>
            <p>
              Details you send us on WhatsApp, by phone or email are used only to reply to your enquiry, book a trial or manage
              your membership. We do not sell or share them with third parties for marketing.
            </p>
          </div>
          <div>
            <h2>Third-party services</h2>
            <p>
              Pages include embedded Google Maps and links to WhatsApp, Instagram, YouTube, Facebook and other social networks.
              Those services have their own privacy policies and may set cookies when you use them.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              For any privacy question, email <a href={`mailto:${email}`}>{email}</a> or call {phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageIntro crumb="Terms and Conditions" eyebrow="Legal" lines={["Terms and Conditions"]} lede="The terms for using this website." />
      <section className="section">
        <div className="wrap post-wrap post-body">
          <div>
            <h2>Website information</h2>
            <p>
              Timetables, programs, prices and offers on this website are for general information and may change. Please
              confirm current details with your branch before joining or attending a session.
            </p>
          </div>
          <div>
            <h2>Memberships</h2>
            <p>
              Memberships, payments, freezes and refunds are governed by the membership agreement you sign at the branch.
            </p>
          </div>
          <div>
            <h2>Health and safety</h2>
            <p>
              Exercise carries a risk of injury. Consult a doctor before starting a new program, especially if you have a medical
              condition, and follow your coach's guidance on the floor. Tools such as the BMI calculator are for information only
              and are not medical advice.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              Questions about these terms: <a href={`mailto:${email}`}>{email}</a> or {phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
