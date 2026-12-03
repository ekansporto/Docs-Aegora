import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName } from './shared';

export function AegoraLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="28"
        height="28"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
          stroke="#FF2D20"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M18 3V18M18 18L31 10.5M18 18L5 10.5M18 18V33"
          stroke="#FF2D20"
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
        <circle cx="18" cy="18" r="3" fill="#FF2D20" />
      </svg>
      <span className="font-bold tracking-tight text-base text-fd-foreground">
        {appName}
      </span>
    </span>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <AegoraLogo />,
      url: '/',
    },
    links: [
      {
        text: 'Documentation',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Architecture',
        url: '/docs/architecture/system-overview',
        active: 'nested-url',
      },
      {
        text: 'API Reference',
        url: '/docs/api/overview',
        active: 'nested-url',
      },
      {
        text: 'Database',
        url: '/docs/database/schema',
        active: 'nested-url',
      },
    ],
  };
}
