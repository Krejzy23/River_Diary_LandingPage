import type { ReactNode } from "react";

type BackgroundLayoutProps = {
  children: ReactNode;
};

function BackgroundLayout({ children }: BackgroundLayoutProps) {
  return (
    <div className="min-h-screen overflow-hidden bg-foam text-ink">
      <div className="river-grid fixed inset-0 opacity-80" />
      <div className="fixed inset-x-0 top-0 h-80 bg-gradient-to-b from-mist via-foam to-transparent" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default BackgroundLayout;
