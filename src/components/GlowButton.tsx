import type { LucideIcon } from 'lucide-react';

// The glowing pill with sonar rings.
export default function GlowButton({ icon: Icon, label, href }: { icon: LucideIcon; label: string; href: string }) {
  const outside = href.startsWith('http');
  return (
    <a className="glow" href={href} {...(outside && { target: '_blank', rel: 'noreferrer' })}>
      <i /><i /><i />
      <Icon size={16} strokeWidth={2.4} aria-hidden="true" />
      {label}
    </a>
  );
}
