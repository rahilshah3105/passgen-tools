import React, { useState } from 'react';
import usePasswordGenerator from './PasswordGenerator';
import PasswordStrength from './Strength';
import PasswordStorage from './PasswordStorage';
import PasswordHistory from './PasswordHistory';
import DeveloperApps from './DeveloperApps';
import {
  MintHeader,
  MintFooter,
  AdSlot,
  SponsorCard,
  // DonateCard, // Donate section temporarily disabled
  ToolGuide,
  CookieConsent,
  MINT_CONFIG,
} from '../mint-ui';

const GUIDE_SECTIONS = [
  {
    heading: 'What makes a password strong?',
    body: 'Strength comes from length and unpredictability, not from swapping letters for symbols. A 16-character password with mixed character types has far more possible combinations than an 8-character password, even if the short one looks complex. PassGen generates passwords with a cryptographically secure random number generator in your browser, so the output is not based on a pattern, a dictionary word or a date.',
  },
  {
    heading: 'Length vs complexity: what should you choose?',
    body: 'Use at least 12 characters for everyday accounts and 16 or more for email, banking and password-manager access. Enabling all four character types (uppercase, lowercase, numbers and symbols) increases the search space, but length still matters most. If a site limits symbols or length, generate the longest password it allows and enable two-factor authentication.',
  },
  {
    heading: 'How PassGen keeps your data private',
    body: 'Passwords are generated and checked locally. The optional vault stores entries in your browser localStorage, not on a server. That means there is no account to breach and no password database for us to lose. The trade-off is that clearing browser data or switching devices removes the vault, so export a backup if you rely on it.',
  },
  {
    heading: 'How to use the generator',
    body: 'Choose a length, tick the character types you need, then press Generate New Password. Copy the result into your password manager or the site you are signing up for. Use the strength meter as a sanity check, and avoid reusing the same password across accounts. If a service supports a passphrase, four to six random words is often easier to type and remember than a short random string.',
  },
  {
    heading: 'Passwords, passphrases and password managers',
    body: 'A password manager lets you use a unique long password for every account without memorising them. Protect the manager with a strong master passphrase and two-factor authentication. For accounts you must remember manually, a passphrase made of unrelated words plus a number and symbol is a practical compromise. Never store your master password in the same browser vault it protects.',
  },
  {
    heading: 'What to do after a breach',
    body: 'If a service reports a breach, change that password immediately, then change any other account that reused it. Check whether the breached account had recovery email or phone access, and review active sessions. Enable two-factor authentication where possible. A password generator helps most after a breach because it makes unique replacements quick to create.',
  },
];

const GUIDE_FAQS = [
  {
    q: 'Is PassGen free?',
    a: 'Yes. The generator, strength checker, history and local vault are free to use. The site may show clearly labelled ads or sponsor messages to cover hosting costs.',
  },
  {
    q: 'Does PassGen store my passwords on a server?',
    a: 'No. Generation and strength checks happen in your browser. Vault entries are saved in your browser localStorage and are not uploaded to us.',
  },
  {
    q: 'Can I export my vault?',
    a: 'Yes. The vault supports CSV and JSON export so you can move entries to another password manager or keep an offline backup. Treat exported files as sensitive.',
  },
  {
    q: 'Is it safe to use on a shared computer?',
    a: 'Generate and copy a password, then clear the history and vault before leaving. Avoid saving vault entries on a shared or public computer.',
  },
  {
    q: 'How often should I change a password?',
    a: 'Change it when a service reports a breach, when someone else may have seen it, or when you stop trusting a device. Routine forced rotation is less important than using a unique password everywhere and enabling two-factor authentication.',
  },
];

const Password = () => {
  const { password, errorMessage, generatePassword } = usePasswordGenerator();

  const [length, setLength] = useState(12);
  const [copyMessage, setCopyMessage] = useState(false);
  const [activeTab, setActiveTab] = useState('generator');
  const [passwordsGenerated, setPasswordsGenerated] = useState(0);
  const [checkboxData, setCheckboxData] = useState([
    { title: 'Include Uppercase Letters', status: true, icon: 'Aa' },
    { title: 'Include Lowercase Letters', status: true, icon: 'abc' },
    { title: 'Include Numbers', status: true, icon: '123' },
    { title: 'Include Special Characters', status: false, icon: '@#$' },
  ]);

  const checkClick = (i) => {
    const updateCheckbox = [...checkboxData];
    updateCheckbox[i].status = !updateCheckbox[i].status;
    setCheckboxData(updateCheckbox);
  };

  const handlCopy = () => {
    navigator.clipboard.writeText(password);
    setCopyMessage(true);
    setTimeout(() => setCopyMessage(false), 2000);
  };

  const handleGenerate = () => {
    generatePassword(checkboxData, length);
    setPasswordsGenerated((prev) => prev + 1);
  };

  const handleSelectAll = () => {
    const allSelected = checkboxData.every((cb) => cb.status);
    setCheckboxData(checkboxData.map((cb) => ({ ...cb, status: !allSelected })));
  };

  const handleQuickGenerate = (presetLength, presetName) => {
    const presets = {
      weak: [
        { title: 'Include Uppercase Letters', status: false, icon: 'Aa' },
        { title: 'Include Lowercase Letters', status: true, icon: 'abc' },
        { title: 'Include Numbers', status: true, icon: '123' },
        { title: 'Include Special Characters', status: false, icon: '@#$' },
      ],
      medium: [
        { title: 'Include Uppercase Letters', status: true, icon: 'Aa' },
        { title: 'Include Lowercase Letters', status: true, icon: 'abc' },
        { title: 'Include Numbers', status: true, icon: '123' },
        { title: 'Include Special Characters', status: false, icon: '@#$' },
      ],
      strong: [
        { title: 'Include Uppercase Letters', status: true, icon: 'Aa' },
        { title: 'Include Lowercase Letters', status: true, icon: 'abc' },
        { title: 'Include Numbers', status: true, icon: '123' },
        { title: 'Include Special Characters', status: true, icon: '@#$' },
      ],
    };
    setCheckboxData(presets[presetName]);
    setLength(presetLength);
    generatePassword(presets[presetName], presetLength);
    setPasswordsGenerated((prev) => prev + 1);
  };

  const tabs = [
    { key: 'generator', label: 'Generate' },
    { key: 'vault', label: 'My Passwords' },
    { key: 'apps', label: 'Apps' },
  ];

  const navLinks = tabs.map((tab) => ({
    label: tab.label,
    active: activeTab === tab.key,
    onClick: () => setActiveTab(tab.key),
  }));

  return (
    <div className="mint-app">
      <a className="mint-skip-link" href="#main">Skip to content</a>

      <MintHeader
        brand="PassGen"
        tagline="Password generator"
        links={navLinks}
        homeHref="/"
        actions={
          <a
            className="mint-btn mint-btn--secondary mint-btn--sm"
            href={MINT_CONFIG.suiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            All tools
          </a>
        }
      />

      <main className="mint-main" id="main">
        {/* Top AdSlot temporarily disabled
        <section className="mint-container" style={{ paddingTop: 22 }}>
          <AdSlot
            client={import.meta.env.VITE_ADSENSE_CLIENT_ID}
            slot={import.meta.env.VITE_ADSENSE_TOP_SLOT}
            minHeight={90}
            label="Advertisement"
          />
        </section>
        */}

        <section className="mint-container" style={{ paddingTop: 22, paddingBottom: 24 }}>
          <div className="mint-between" style={{ marginBottom: 22 }}>
            <div>
              <span className="mint-eyebrow">Security, without the sign-up</span>
              <h1 className="mint-h1">PassGen</h1>
              <p className="mint-lead">
                Generate strong, unique passwords locally, check their strength, and keep an optional
                vault in your browser. No account, no upload, no password database to breach.
              </p>
            </div>
            <div className="mint-row">
              <span className="mint-badge mint-badge--success">Runs in your browser</span>
              <span className="mint-badge">Free forever</span>
            </div>
          </div>

          {activeTab === 'generator' && (
            <div className="mint-grid mint-grid-3">
              <div className="mint-stack">
                <div className="mint-stat">
                  <div className="mint-stat-value">{passwordsGenerated}</div>
                  <div className="mint-stat-label">Passwords generated this session</div>
                </div>

                <div className="mint-card">
                  <h2 className="mint-card-title">Quick presets</h2>
                  <p className="mint-card-sub">Start with a sensible baseline, then fine-tune.</p>
                  <div className="mint-stack" style={{ gap: 8, marginTop: 14 }}>
                    <button type="button" className="mint-btn mint-btn--secondary mint-btn--block" onClick={() => handleQuickGenerate(8, 'weak')}>
                      Basic &middot; 8 characters
                    </button>
                    <button type="button" className="mint-btn mint-btn--secondary mint-btn--block" onClick={() => handleQuickGenerate(12, 'medium')}>
                      Standard &middot; 12 characters
                    </button>
                    <button type="button" className="mint-btn mint-btn--primary mint-btn--block" onClick={() => handleQuickGenerate(16, 'strong')}>
                      Secure &middot; 16 characters
                    </button>
                  </div>
                </div>

                <div className="mint-card">
                  <div className="mint-between" style={{ marginBottom: 12 }}>
                    <label className="mint-label" htmlFor="password-length" style={{ margin: 0 }}>Length</label>
                    <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--mint-accent)' }}>{length}</span>
                  </div>
                  <input
                    id="password-length"
                    type="range"
                    min={6}
                    max={32}
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    className="mint-range"
                    style={{ '--mint-range-value': `${((length - 6) / (32 - 6)) * 100}%` }}
                  />
                  <div className="mint-between mint-small" style={{ marginTop: 6 }}>
                    <span>6</span>
                    <span>32</span>
                  </div>
                </div>

                <div className="mint-card">
                  <div className="mint-between" style={{ marginBottom: 12 }}>
                    <h2 className="mint-card-title" style={{ margin: 0 }}>Include</h2>
                    <button type="button" className="mint-btn mint-btn--ghost mint-btn--sm" onClick={handleSelectAll}>
                      Toggle all
                    </button>
                  </div>
                  <div className="mint-stack" style={{ gap: 8 }}>
                    {checkboxData.map((checkbox, index) => (
                      <label
                        key={checkbox.title}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          padding: '10px 12px',
                          border: '1px solid var(--mint-border)',
                          borderRadius: 10,
                          cursor: 'pointer',
                          background: 'var(--mint-bg-soft)',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <input
                            type="checkbox"
                            checked={checkbox.status}
                            onChange={() => checkClick(index)}
                            className="mint-checkbox"
                          />
                          <span style={{ fontSize: '0.86rem', color: 'var(--mint-text-secondary)' }}>{checkbox.title}</span>
                        </span>
                        <span className="mint-mono mint-badge">{checkbox.icon}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mint-stack" style={{ gridColumn: 'span 2' }}>
                <div className="mint-card">
                  <h2 className="mint-card-title">Your password</h2>
                  <p className="mint-card-sub">Generated locally with the Web Crypto API.</p>

                  {password ? (
                    <div className="mint-stack" style={{ marginTop: 14 }}>
                      <div style={{ position: 'relative' }}>
                        <div
                          className="mint-mono"
                          style={{
                            padding: '18px 16px',
                            border: '1px solid rgba(59, 130, 246, 0.5)',
                            borderRadius: 12,
                            background: 'var(--mint-bg-soft)',
                            fontSize: '1.05rem',
                            wordBreak: 'break-all',
                            color: 'var(--mint-text)',
                          }}
                        >
                          {password}
                        </div>
                        <button
                          type="button"
                          onClick={handlCopy}
                          className={`mint-btn mint-btn--sm ${copyMessage ? 'mint-btn--success' : 'mint-btn--secondary'}`}
                          style={{ position: 'absolute', top: 8, right: 8 }}
                        >
                          {copyMessage ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <PasswordStrength password={password} />
                    </div>
                  ) : (
                    <div
                      style={{
                        marginTop: 14,
                        padding: '34px 16px',
                        border: '1px dashed var(--mint-border-strong)',
                        borderRadius: 12,
                        textAlign: 'center',
                        color: 'var(--mint-text-muted)',
                        fontSize: '0.9rem',
                      }}
                    >
                      Choose your options and generate a password.
                    </div>
                  )}

                  {errorMessage && (
                    <div
                      style={{
                        marginTop: 14,
                        padding: '10px 12px',
                        borderRadius: 10,
                        border: '1px solid rgba(239, 68, 68, 0.4)',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--mint-error)',
                        fontSize: '0.86rem',
                      }}
                    >
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleGenerate}
                    className="mint-btn mint-btn--primary mint-btn--lg mint-btn--block"
                    style={{ marginTop: 18 }}
                  >
                    Generate new password
                  </button>
                </div>

                <PasswordHistory currentPassword={password} />

                <div className="mint-card mint-card--flat">
                  <h2 className="mint-card-title">Pro tips</h2>
                  <ul style={{ margin: '10px 0 0', paddingLeft: 18, color: 'var(--mint-text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                    <li>Aim for 12+ characters minimum, 16+ for important accounts.</li>
                    <li>Enable every character type the site allows.</li>
                    <li>Never reuse a password across accounts.</li>
                    <li>Use a password manager for the long-term vault.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vault' && <PasswordStorage currentPassword={password} />}

          {activeTab === 'apps' && (
            <div className="mint-card">
              <DeveloperApps />
            </div>
          )}
        </section>

        {/* SponsorCard & DonateCard temporarily disabled
        <section className="mint-container" style={{ paddingBottom: 30 }}>
          <div className="mint-grid">
            <SponsorCard
              title="Reach password-conscious users"
              description="PassGen is used by people actively improving their account security. A relevant security or productivity sponsor fits naturally here."
              cta="Ask about placement"
            />
            <DonateCard />
          </div>
        </section>
        */}

        <ToolGuide
          eyebrow="Password guide"
          title="How to generate a strong password (and actually keep it safe)"
          intro="A strong password is long, unique and random. This guide explains how PassGen creates passwords, how the local vault works, and what to do when a service is breached."
          sections={GUIDE_SECTIONS}
          faqs={GUIDE_FAQS}
          related={[
            { label: 'DevMint developer tools', href: 'https://devmint-tools.vercel.app/' },
            { label: 'TaskMint todo list', href: 'https://taskmint-tools.vercel.app/' },
            { label: 'TextMint text utilities', href: 'https://textmint.netlify.app/' },
          ]}
        />

        {/* Bottom AdSlot temporarily disabled
        <section className="mint-container" style={{ paddingBottom: 28 }}>
          <AdSlot
            client={import.meta.env.VITE_ADSENSE_CLIENT_ID}
            slot={import.meta.env.VITE_ADSENSE_BOTTOM_SLOT}
            minHeight={90}
            label="Advertisement"
          />
        </section>
        */}
      </main>

      <MintFooter brand="PassGen" description="A free, local-first password generator and browser vault. Part of the Mint suite of privacy-friendly tools." />
      <CookieConsent />
    </div>
  );
};

export default Password;
