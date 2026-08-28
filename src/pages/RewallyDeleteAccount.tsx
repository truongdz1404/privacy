import PolicyLayout from '../components/PolicyLayout'

const LAST_UPDATED = 'August 28, 2026'
const APP_NAME = 'Rewally'
const ANDROID_PACKAGE = 'com.dreek.rewally'
const CONTACT_EMAIL = 'truongvq.se@gmail.com'

export default function RewallyDeleteAccount() {
  return (
    <PolicyLayout
      title="Delete Your Account"
      appName={APP_NAME}
      androidPackage={ANDROID_PACKAGE}
      lastUpdated={LAST_UPDATED}
    >
      <section>
        <h2>How to request account deletion</h2>
        <p>
          To request deletion of your Rewally account and its associated data, send an email to{' '}
          <a href={`mailto:${CONTACT_EMAIL}?subject=Delete my Rewally account`}>{CONTACT_EMAIL}</a> from
          any address, including the phone number registered on your account in the message body.
          We verify the request against that phone number and process it within 30 days.
        </p>
      </section>

      <section>
        <h2>What gets deleted</h2>
        <p>
          Once your request is verified, we permanently delete your phone number, password hash,
          bank account details, referral links, and your saved product links from our systems.
        </p>
      </section>

      <section>
        <h2>What we may retain</h2>
        <p>
          We may keep a record of cashback amounts already paid out to you, with personal
          identifiers removed where possible, for as long as required by applicable financial
          record-keeping and accounting laws. This retained data cannot be used to identify you
          and is not used for any other purpose.
        </p>
      </section>

      <section>
        <h2>Questions</h2>
        <p>
          If you have any questions about this process, contact us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>
    </PolicyLayout>
  )
}
