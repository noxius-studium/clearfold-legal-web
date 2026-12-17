import Layout from '../Layout.jsx';

export default function Privacy() {
  return (
    <Layout>
      <h1>Clear Fold — Privacy Policy</h1>
      <p className="meta">
        Applies to the Clear Fold Android application (<code>com.clearfold.app</code>).
        Effective 17 December 2026.
      </p>

      <p className="lede">
        <strong>
          Clear Fold keeps your financial data on your device. It has no user
          accounts, no cloud service, and no ability to send your data anywhere.
        </strong>
      </p>

      <h2>1. What we collect</h2>
      <p>
        <strong>Nothing.</strong> Clear Fold does not collect, transmit, sell, rent,
        or share personal data. We operate no server that receives data from the
        app, and the production app is built without the Android{' '}
        <code>INTERNET</code> permission, which means it is technically incapable of
        sending data off your device.
      </p>
      <p>
        We do not use analytics, crash reporting, advertising, tracking,
        fingerprinting, or third-party SDKs that collect data.
      </p>

      <h2>2. Data you create inside the app</h2>
      <p>
        The information you enter — accounts, transactions, categories, budgets,
        goals, recurring payments, notes and attachments — is stored in a local
        database inside the app&apos;s private storage area on your device. It is not
        uploaded anywhere.
      </p>
      <ul>
        <li>Other apps cannot read this storage on a modern Android device.</li>
        <li>Uninstalling Clear Fold deletes it, unless you have exported a backup.</li>
        <li>
          Anyone with access to your unlocked device and your app-lock credentials
          may be able to view it, exactly like any other app on your phone.
        </li>
      </ul>

      <h2>3. Backups and exports</h2>
      <p>
        Backups and exports are created only when you ask for them, and are written
        to a location you choose through the Android system file picker. If you
        export an encrypted backup, the file is protected by the password you set.
        Files you export leave the app&apos;s private storage and are then governed by
        wherever you put them — for example a cloud drive or email. We never receive
        a copy.
      </p>

      <h2>4. Device features the app may request</h2>
      <p>
        Each of these is optional and can be denied or revoked in Android settings
        without losing your ledger.
      </p>
      <ul>
        <li>
          <strong>Notifications</strong> — used only to show due-date and payment
          reminders you set up. Reminders are scheduled and delivered locally by
          Android.
        </li>
        <li>
          <strong>Run at startup</strong> — used only to restore your reminder
          schedule after the device reboots. It does not start any background data
          collection.
        </li>
        <li>
          <strong>Biometrics or device screen lock</strong> — used only to unlock
          the app when you enable app lock. Your fingerprint, face or PIN is
          verified by Android; Clear Fold never receives or stores it. If you set a
          Clear Fold PIN, pattern or password, only a salted, slow hash is stored in
          Android&apos;s keystore-protected storage.
        </li>
        <li>
          <strong>Screenshots and recent-apps preview</strong> — when you enable
          screenshot blocking, Android is told to hide the app&apos;s content from
          screenshots and the recents view.
        </li>
      </ul>

      <h2>5. Home-screen widgets</h2>
      <p>
        Widgets read a small summary that Clear Fold writes to private app storage
        on your device, such as a balance or an upcoming bill. By default widget
        content is hidden until you choose otherwise. Widget data is not transmitted
        anywhere, and widget buttons only open the app&apos;s transaction form — they
        never create a record without you.
      </p>

      <h2>6. Sharing</h2>
      <p>
        We do not share your data with anyone, because we never receive it. There
        are no advertising partners, data brokers, analytics providers, or
        affiliated companies with access to it.
      </p>

      <h2>7. Children</h2>
      <p>
        Clear Fold is a general-purpose personal finance tool intended for adults
        managing their own money. It is not directed at children, and we do not
        knowingly collect data from anyone — including children — because we do not
        collect data at all.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Data-protection laws such as the GDPR and South Africa&apos;s POPIA give people
        rights to access, correct, export and delete their personal data. Clear Fold
        satisfies these by design: you can view and edit everything in the app,
        export it at any time, and delete it by removing records or uninstalling the
        app. We cannot action a data request on your behalf because we hold no data
        about you.
      </p>

      <h2>9. Security</h2>
      <p>
        Your ledger lives in Android&apos;s app-private storage protected by the
        operating system&apos;s sandboxing and, where your device supports it,
        file-based encryption. Optional app lock adds a further barrier. No system is
        perfectly secure: if someone has your unlocked device or your device backup
        credentials, they may be able to reach the data.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        If a future version of Clear Fold changes how data is handled — for example
        if an optional feature ever needs network access — this policy will be
        updated before that version ships, and the effective date above will change.
        The current version of this page is always the authoritative one.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about this policy or about Clear Fold&apos;s data handling:{' '}
        <a href="mailto:deadtrix21@users.noreply.github.com">
          deadtrix21@users.noreply.github.com
        </a>
        .
      </p>
    </Layout>
  );
}
