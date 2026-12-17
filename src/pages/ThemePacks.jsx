import Layout from '../Layout.jsx';

export default function ThemePacks() {
  return (
    <Layout>
      <h1>Clear Fold Theme Packs — Privacy Policy</h1>
      <p className="meta">
        Applies to every Clear Fold theme-pack companion application published under
        the <code>com.clearfold.app.theme.*</code> package family. Effective 17
        December 2026.
      </p>

      <p className="lede">
        <strong>
          A theme pack is a cosmetic add-on. It contains colours and artwork,
          declares no permissions, and cannot read your ledger.
        </strong>
      </p>

      <h2>1. What a theme pack is</h2>
      <p>
        Each Clear Fold theme pack is a small companion app that supplies one or
        more colour palettes and optional background motifs to the Clear Fold main
        app. It has no launcher screen, no settings, and no interface of its own.
        You choose a theme inside Clear Fold; the pack simply makes that theme
        available.
      </p>

      <h2>2. What we collect</h2>
      <p>
        <strong>Nothing.</strong> Theme packs do not collect, transmit, store, sell
        or share any personal data.
      </p>
      <ul>
        <li>
          They request <strong>no Android permissions</strong> — not even internet
          access.
        </li>
        <li>
          They contain no analytics, crash reporting, advertising or tracking
          libraries.
        </li>
        <li>They do not create files, read files, or access storage.</li>
        <li>They cannot start on their own; there is no background work.</li>
      </ul>

      <h2>3. What the pack exposes to Clear Fold, and what it can see</h2>
      <p>
        A theme pack publishes its palette as a static, read-only description that
        Clear Fold can discover on your device. That description is limited to
        design data: identifiers, display names, colour values, motif names and a
        packaged image.
      </p>
      <p>
        The pack receives <strong>no financial information</strong>. It never sees
        accounts, balances, transactions, categories, budgets, goals, notes or
        attachments. It cannot open Clear Fold&apos;s database and has no code path
        that attempts to.
      </p>
      <p>
        Clear Fold verifies that a pack is signed by the same developer certificate
        as the main app before using it. That check is performed by Clear Fold, not
        by the pack, and involves no data leaving your device.
      </p>

      <h2>4. Purchases</h2>
      <p>
        If you buy a theme pack, the transaction is handled entirely by Google Play.
        We receive only the aggregate sales reporting that Google provides to
        developers — never your name, address, email, or payment details. Refunds
        and payment questions belong to Google Play support.
      </p>

      <h2>5. Children</h2>
      <p>
        Theme packs are cosmetic components of an adult personal-finance app. They
        are not directed at children and collect no data from anyone.
      </p>

      <h2>6. Your rights</h2>
      <p>
        Because theme packs hold no personal data, there is nothing to access,
        correct, export or delete. Uninstalling a pack removes it entirely; your
        ledger is unaffected.
      </p>

      <h2>7. Security</h2>
      <p>
        Theme packs run inside Android&apos;s application sandbox with no permissions
        and no storage access, which is the smallest possible attack surface for an
        installed app. Their only output is a static palette that Clear Fold
        validates and applies.
      </p>

      <h2>8. Changes to this policy</h2>
      <p>
        If a future theme pack ever needed broader capability, this policy would be
        updated before that pack shipped, and the effective date above would change.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about theme packs or this policy:{' '}
        <a href="mailto:deadtrix21@users.noreply.github.com">
          deadtrix21@users.noreply.github.com
        </a>
        .
      </p>
    </Layout>
  );
}
