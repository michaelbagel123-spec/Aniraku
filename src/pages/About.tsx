import styled from 'styled-components';
import { useState } from 'react';
import { FaCheckCircle, FaCopy } from 'react-icons/fa';
import {
  BINANCE_PAY_LABEL,
  BINANCE_PAY_UID,
  BINANCE_PAY_USERNAME,
  BINANCE_QR_SRC,
  PATREON_URL,
} from '../lib/support';
import { useSeo, breadcrumbLd } from '../utils/seo';
const SplashContainer = styled.div`
  margin-top: -2rem;
`;

const Keyword = styled.span`
  font-weight: bold;
  color: var(--primary-accent);
  margin-right: 0.2rem;
`;

const Paragraph = styled.p`
  font-size: 1rem;
  margin-bottom: 1rem;
  line-height: 1.6;
  color: var(--global-text);
`;

const MainContent = styled.div`
  max-width: 50rem;
  margin: 0 auto;
  padding: 1rem;
  color: var(--global-text);
  font-size: 1rem;
  line-height: 1.6;
`;

const DonateCard = styled.div`
  display: grid; gap: 12px; justify-items: center; margin: 1rem 0; padding: 1.25rem;
  text-align: center; background: var(--global-div); border: 1px solid var(--global-border-color);
  border-radius: var(--global-border-radius);
`;

const DonateQr = styled.div`
  width: min(100%, 220px); overflow: hidden; border-radius: var(--global-border-radius); background: #fff;
  img { display: block; width: 100%; height: auto; }
`;

const DonateUid = styled.div`
  display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: .8rem;
  code { color: var(--global-text-muted); letter-spacing: .05em; }
  button { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; color: var(--global-text); background: var(--global-secondary-bg); border: 1px solid var(--global-border-color); border-radius: var(--global-border-radius); cursor: pointer; font-size: .72rem; }
  button:hover { border-color: var(--primary-accent); color: var(--primary-accent); }
`;

const DonateLink = styled.a`
  color: var(--primary-accent); font-weight: 700;
`;

function DonateBlock() {
  const [copied, setCopied] = useState(false);
  const [qrOk, setQrOk] = useState(true);
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(BINANCE_PAY_UID);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <DonateCard>
      {qrOk && (
        <DonateQr>
          <img
            src={BINANCE_QR_SRC}
            alt='Binance Pay QR — SHO_WAIB21'
            loading='lazy'
            decoding='async'
            onError={() => setQrOk(false)}
          />
        </DonateQr>
      )}
      <Paragraph style={{ marginBottom: 0 }}>
        <strong>{BINANCE_PAY_LABEL} · {BINANCE_PAY_USERNAME}</strong>
      </Paragraph>
      <DonateUid>
        <code>UID {BINANCE_PAY_UID}</code>
        <button type='button' onClick={() => void copy()}>
          <FaCopy /> {copied ? 'UID COPIED' : 'COPY UID'}
        </button>
      </DonateUid>
      <Paragraph style={{ marginBottom: 0 }}>
        Open Binance &gt; Pay &gt; scan the QR or enter the UID. Prefer
        Patreon? <DonateLink href={PATREON_URL} target='_blank' rel='noreferrer'>Support us there</DonateLink>.
      </Paragraph>
      <Paragraph style={{ marginBottom: 0 }}>
        Have a suggestion or spotted incorrect anime information? Email us at{' '}
        <DonateLink href='mailto:sho.islam0311@proton.me'>sho.islam0311@proton.me</DonateLink>{' '}
        and we will take a look.
      </Paragraph>
    </DonateCard>
  );
}

const sections = [
  {
    title: 'About',
    title2: "What's AlfAnime?",
    content: (
      <Paragraph>
        AlfAnime is a free, open-source anime discovery and playback website.
        It uses AniList for titles, artwork, descriptions, scores, genres and
        airing schedules. Video playback comes from third-party sources when
        available, so subtitle and dub options, resolution and availability can
        vary by title, episode and source.
      </Paragraph>
    ),
  },
  {
    title2: 'Is AlfAnime safe?',
    content: (
      <Paragraph>
        AlfAnime does not intentionally run pop-up or redirect advertising.
        Some playback options use external providers, whose availability and
        behaviour we cannot control. Please let us know if you notice anything
        suspicious.
      </Paragraph>
    ),
  },
  {
    title2: 'Why AlfAnime?',
    content: (
      <>
        <Paragraph>
          <strong>
            <FaCheckCircle /> Content Library:
          </strong>{' '}
          Browse anime across seasons, genres and decades using catalog
          metadata from AniList.
        </Paragraph>
        <Paragraph>
          <strong>
            <FaCheckCircle /> Streaming Experience:
          </strong>{' '}
          The player offers source and quality controls where the selected
          playback provider supports them. Playback speed and reliability depend
          on that provider and your internet connection.
        </Paragraph>
        <Paragraph>
          <strong>
            <FaCheckCircle /> Quality/Resolution:
          </strong>{' '}
          Available resolutions depend on the selected source and may differ
          between episodes.
        </Paragraph>
        <Paragraph>
          <strong>
            <FaCheckCircle /> Frequent Updates:
          </strong>{' '}
          Catalog and airing metadata refresh as the upstream data changes.
          Playback sources can update independently.
        </Paragraph>
        <Paragraph>
          <strong>
            <FaCheckCircle /> User-Friendly Interface:
          </strong>{' '}
          We focus on <Keyword>simplicity and ease of use</Keyword>.
        </Paragraph>
        <Paragraph>
          <strong>
            <FaCheckCircle /> Device Compatibility:
          </strong>{' '}
          AlfAnime is designed for modern browsers on desktop and mobile
          devices.
        </Paragraph>
        <Paragraph>
          <strong>
            <FaCheckCircle /> Community:
          </strong>{' '}
          Create a profile, rate titles, leave comments and follow updates
          from the AlfAnime community.
        </Paragraph>
      </>
    ),
  },
  {
    title2: 'Support Us',
    content: (
      <>
        <Paragraph>
          Hosting, backend services and ongoing development have real costs.
          If you would like to help keep AlfAnime maintained, please consider
          donating. Every contribution helps support the services behind the
          site.
        </Paragraph>
        <DonateBlock />
      </>
    ),
  },
];

function About() {
  // Canonical + social tags via the shared SEO helper (replaces the old
  // document.title-only effect).
  useSeo({
    title: 'About AlfAnime — Open-Source Anime Streaming',
    description:
      'What AlfAnime is, how it works, and the open-source project behind it. A free anime discovery and playback client powered by AniList metadata.',
    canonicalPath: '/about',
    jsonLd: breadcrumbLd('About', '/about'),
  });

  return (
    <SplashContainer>
      <MainContent>
        <br />
        {sections.map((section, index) => (
          <span key={index}>
            {section.title && <h1 className='title-style'>{section.title}</h1>}
            {section.title2 && (
              <h3 className='title-style'>{section.title2}</h3>
            )}
            {section.content}
          </span>
        ))}
      </MainContent>
    </SplashContainer>
  );
}

export default About;
