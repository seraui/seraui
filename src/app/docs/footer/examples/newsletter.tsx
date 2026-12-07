"use client";

import { Footer, FooterBottom, FooterBrand, FooterColumn, FooterColumns, FooterCopyright, FooterGrid, FooterLegal, FooterLink, FooterNewsletter, FooterSocial } from "../footer";

export default function FooterNewsletterDemo() {
  return (
    <Footer tone="inverted">
      <div className="flex flex-col gap-8 border-b pb-10 @3xl/footer:flex-row @3xl/footer:items-center @3xl/footer:justify-between">
        <div className="max-w-md">
          <div role="heading" aria-level={2} className="text-balance text-2xl font-bold tracking-tight @2xl/footer:text-3xl">
            Build your next page faster
          </div>
          <p className="mt-2 text-muted-foreground">New components and tips, once a month.</p>
        </div>
        <FooterNewsletter
          title="Email address"
          description="We send one short email a month."
          onSubscribe={() => new Promise((r) => setTimeout(r, 600))}
        />
      </div>

      <FooterGrid>
        <FooterBrand logo={<><span aria-hidden="true" className="inline-flex size-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">S</span>Sera UI</>} description="Components you own.">
          <FooterSocial links={[{ network: "github", href: "#" }, { network: "x", href: "#" }, { network: "linkedin", href: "#" }]} />
        </FooterBrand>
        <FooterColumns>
          <FooterColumn title="Product">
            <FooterLink href="#">Components</FooterLink>
            <FooterLink href="#">Templates</FooterLink>
            <FooterLink href="#">Changelog</FooterLink>
          </FooterColumn>
          <FooterColumn title="Resources">
            <FooterLink href="#">Docs</FooterLink>
            <FooterLink href="#">Guides</FooterLink>
            <FooterLink href="#">Support</FooterLink>
          </FooterColumn>
          <FooterColumn title="Company">
            <FooterLink href="#">About</FooterLink>
            <FooterLink href="#">Careers</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
          </FooterColumn>
        </FooterColumns>
      </FooterGrid>

      <FooterBottom>
        <FooterCopyright owner="Sera UI" />
        <FooterLegal>
          <FooterLink href="#">Privacy</FooterLink>
          <FooterLink href="#">Terms</FooterLink>
        </FooterLegal>
      </FooterBottom>
    </Footer>
  );
}
