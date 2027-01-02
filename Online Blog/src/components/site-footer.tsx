import Link from "next/link";
import { ArrowUpRight, Instagram, Facebook, Youtube, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/content";
import { site } from "@/lib/site";

export function SiteFooter({ locale, messages }: { locale: Locale; messages: Messages }) {
  const year = new Date().getFullYear();
  const socials = [
    { name: "Instagram", href: site.socials.instagram, Icon: Instagram },
    { name: "Facebook", href: site.socials.facebook, Icon: Facebook },
    { name: "YouTube", href: site.socials.youtube, Icon: Youtube },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-orb footer-orb-one" />
      <div className="footer-orb footer-orb-two" />
      <div className="shell footer-main">
        <div className="footer-brand-block">
          <Link href={`/${locale}`} className="brand footer-brand">
            <span className="brand-mark">J<span>A</span></span>
            <span className="brand-copy"><strong>Joyce Akré</strong><small>{messages.brandDescriptor}</small></span>
          </Link>
          <p>{messages.footerLine}</p>
          <span className="footer-spark"><Sparkles size={17} /> {messages.footer.faithLine}</span>
        </div>
        <div className="footer-links">
          <span className="footer-label">{messages.footer.explore}</span>
          <Link href={`/${locale}/about`}>{messages.nav.about}<ArrowUpRight size={13} /></Link>
          <Link href={`/${locale}/blog`}>{messages.nav.journal}<ArrowUpRight size={13} /></Link>
          <Link href={`/${locale}/contact`}>{messages.nav.contact}<ArrowUpRight size={13} /></Link>
        </div>
        <div className="footer-socials">
          <span className="footer-label">{messages.footer.follow}</span>
          <div className="social-row">
            {socials.map(({ name, href, Icon }) => href ? (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="social-icon"><Icon size={18} /></a>
            ) : (
              <span key={name} aria-label={`${name} — ${messages.footer.linkPendingTitle}`} title={messages.footer.linkPendingTitle} className="social-icon social-disabled"><Icon size={18} /></span>
            ))}
          </div>
          <small>{messages.footer.linksPending}</small>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {year} Joyce Akré. {messages.rights}</span>
        <span>{messages.footer.bottomLine}</span>
      </div>
    </footer>
  );
}
