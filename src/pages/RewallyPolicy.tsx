import { Link } from 'react-router-dom'
import PolicyLayout from '../components/PolicyLayout'

const LAST_UPDATED = 'August 28, 2026'
const APP_NAME = 'Rewally'
const ANDROID_PACKAGE = 'com.dreek.rewally'
const CONTACT_EMAIL = 'truongvq.se@gmail.com'

export default function RewallyPolicy() {
  return (
    <PolicyLayout appName={APP_NAME} androidPackage={ANDROID_PACKAGE} lastUpdated={LAST_UPDATED}>
      <section>
        <h2>What this app stores</h2>
        <p>
          Rewally helps you generate Shopee affiliate links and track the cashback commission
          earned on your purchases. To provide this service we collect and store, on our
          servers, the information described below. We do not sell this data, and we do not use
          it for advertising.
        </p>
      </section>

      <section>
        <h2>Account information</h2>
        <p>
          When you register, we store your phone number and a securely hashed password. Your
          password is never stored or transmitted in plain text. If you sign up using a friend&apos;s
          referral code, we store the link between your account and theirs so referral rewards can
          be credited correctly.
        </p>
      </section>

      <section>
        <h2>Authentication</h2>
        <p>
          After signing in, the app uses a signed access token to authenticate requests to our
          servers. This token is stored securely on your device and is used only to identify you
          to our own backend &mdash; it is never shared with third parties.
        </p>
      </section>

      <section>
        <h2>Affiliate links and order data</h2>
        <p>
          When you generate a product link, we store that link together with the order status and
          commission amount returned by Shopee&apos;s affiliate program, so we can show you accurate
          earnings and pay you the correct cashback. This data is tied to your account and is not
          shared with advertisers.
        </p>
      </section>

      <section>
        <h2>Bank and withdrawal information</h2>
        <p>
          To pay out your cashback, we ask for your bank account details (bank name, account
          number, and account holder name). This information is used solely to process your
          withdrawals and is not shared with any third party other than as necessary to complete
          the transfer.
        </p>
      </section>

      <section>
        <h2>Advertising</h2>
        <p>This app does not display any third-party ads and does not share your data with ad networks.</p>
      </section>

      <section>
        <h2>Data sharing</h2>
        <p>
          We do not sell your personal data. We share data with third parties only when required to
          operate the service (for example, verifying an order through Shopee&apos;s affiliate
          program) or when required by law.
        </p>
      </section>

      <section>
        <h2>Data retention &amp; deletion</h2>
        <p>
          You can request deletion of your account and associated data at any time. See{' '}
          <Link to="/rewally/delete-account">how to delete your account</Link> for the steps and
          what is deleted.
        </p>
      </section>

      <section>
        <h2>Children&apos;s Privacy</h2>
        <p>
          This app is not intended for children under the age of 13. We do not knowingly collect
          personal information from children under 13.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          If this policy changes, the updated version will be published at this same address with a
          revised &quot;Last updated&quot; date.
        </p>
      </section>

      <section>
        <h2>Contact Us</h2>
        <p>
          If you have any questions or suggestions about this Privacy Policy, you can reach us via
          email at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or through the contact
          details listed on this app&apos;s Google Play Store page.
        </p>
      </section>
    </PolicyLayout>
  )
}
