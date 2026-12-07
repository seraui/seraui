"use client";

import { Footer, FooterBottom, FooterColumn, FooterColumns, FooterCopyright, FooterLegal, FooterLink, FooterSocial } from "../footer";

export default function FooterBig() {
  return (
    <Footer tone="muted" className="overflow-hidden">
      <div className="flex flex-col gap-10 @3xl/footer:flex-row @3xl/footer:justify-between">
        <div className="flex max-w-xs flex-col gap-4">
          <p className="text-balance text-xl font-semibold tracking-tight">Make something people love to use.</p>
          <FooterSocial links={[{ network: "github", href: "#" }, { network: "x", href: "#" }, { network: "youtube", href: "#" }, { network: "instagram", href: "#" }]} />
        </div>
        <FooterColumns className="@3xl/footer:grid-cols-3 @4xl/footer:grid-cols-3 @3xl/footer:gap-16">
          <FooterColumn title="Product">
            <FooterLink href="#">Components</FooterLink>
            <FooterLink href="#">Templates</FooterLink>
            <FooterLink href="#" badge="New">Blocks</FooterLink>
          </FooterColumn>
          <FooterColumn title="Resources">
            <FooterLink href="#">Docs</FooterLink>
            <FooterLink href="#">Guides</FooterLink>
            <FooterLink href="#">Support</FooterLink>
          </FooterColumn>
          <FooterColumn title="Company">
            <FooterLink href="#">About</FooterLink>
            <FooterLink href="#">Blog</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
          </FooterColumn>
        </FooterColumns>
      </div>

      {/* A very large word mark. It is decoration, so screen readers skip it. */}
      <div aria-hidden="true" className="-mb-4 select-none text-center text-[clamp(4rem,22cqw,12rem)] font-black leading-[0.8] tracking-tighter text-foreground/10 @2xl/footer:-mb-8">
        Sera UI
      </div>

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
