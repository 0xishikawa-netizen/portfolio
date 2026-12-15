import { FooterCat } from '@/components/cat/FooterCat'
import { Icon } from '@/components/ui/Icon'
import { profileLinks } from '@/content/site'
import type { SiteContent } from '@/content/types'

export function SiteFooter({ content }: { content: SiteContent }) {
  return (
    <footer className="print:hidden">
      <div className="container-page">
        {/* ページの終わりの罫線で黒猫が眠っている。 */}
        <div className="flex items-end justify-end border-b border-line-strong pt-10">
          <FooterCat label={content.ui.catFooter} />
        </div>
        <div className="flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {content.home.name}
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            {content.footer.note}
          </p>
          <ul className="flex items-center gap-5">
            {profileLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
                >
                  {link.label}
                  <Icon name="arrow-up-right" size={14} />
                </a>
              </li>
            ))}
            <li>
              <a
                href="#top"
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                {content.ui.backToTop}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
