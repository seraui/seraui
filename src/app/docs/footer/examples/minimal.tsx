"use client";

import { Footer, FooterCopyright, FooterLegal, FooterLink, FooterSocial } from "../footer";

export default function FooterMinimal() {
  return (
    <Footer>
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex items-center gap-2 text-lg font-bold tracking-tight"><><span aria-hidden="true" className="inline-flex size-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">S</span>Sera UI</></div>
        <FooterLegal label="Main" className="">
          <FooterLink href="#">Components</FooterLink>
          <FooterLink href="#">Docs</FooterLink>
          <FooterLink href="#">Blog</FooterLink>
          <FooterLink href="#">Contact</FooterLink>
        </FooterLegal>
        <FooterSocial
          links={[
            { network: "github", href: "#" },
            { network: "x", href: "#" },
            { network: "youtube", href: "#" },
            { network: "instagram", href: "#" },
          ]}
        />
        <FooterCopyright owner="Sera UI" />
      </div>
    </Footer>
  );
}
