"use client";

import { Footer, FooterCopyright, FooterLegal, FooterLink, FooterSocial } from "../footer";

export default function FooterCompact() {
  return (
    <Footer tone="muted" className="[&>div]:py-6 [&>div]:@2xl/footer:py-6">
      <div className="flex flex-col gap-4 @2xl/footer:flex-row @2xl/footer:items-center @2xl/footer:justify-between">
        <div className="flex flex-col gap-3 @2xl/footer:flex-row @2xl/footer:items-center @2xl/footer:gap-6">
          <FooterCopyright owner="Sera UI" className="text-muted-foreground" />
          <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
            All systems normal
          </p>
        </div>
        <div className="flex flex-col gap-4 @2xl/footer:flex-row @2xl/footer:items-center @2xl/footer:gap-6">
          <FooterLegal>
            <FooterLink href="#">Privacy</FooterLink>
            <FooterLink href="#">Terms</FooterLink>
            <FooterLink href="#">Status</FooterLink>
          </FooterLegal>
          <FooterSocial links={[{ network: "github", href: "#" }, { network: "x", href: "#" }]} />
        </div>
      </div>
    </Footer>
  );
}
