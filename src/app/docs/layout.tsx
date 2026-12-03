import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { appVersion } from '@/lib/shared';

function VersionBadge() {
  return (
    <span className="ms-2 inline-flex items-center rounded-md border border-[#ff2d20]/25 bg-[#ff2d20]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#ff2d20] dark:text-[#ff6b61]">
      {appVersion}
    </span>
  );
}

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const base = baseOptions();

  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...base}
      nav={{
        ...base.nav,
        mode: 'top',
        children: <VersionBadge />,
      }}
      sidebar={{
        defaultOpenLevel: 1,
        collapsible: true,
      }}
    >
      {children}
    </DocsLayout>
  );
}
