"use client";

import { Footer, FooterBottom, FooterBrand, FooterColumn, FooterColumns, FooterCopyright, FooterGrid, FooterLegal, FooterLink, FooterSocial } from "./footer";

export default function FooterView() {
  return (
    <Footer>
      <FooterGrid>
        <FooterBrand
          logo={<><span aria-hidden="true" className="inline-flex size-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">S</span>Sera UI</>}
          description="Copy-and-paste React components built with Tailwind CSS. Clear code you own and can change."
        >
          <FooterSocial
            links={[
              { network: "github", href: "#" },
              { network: "x", href: "#" },
              { network: "linkedin", href: "#" },
            ]}
          />
        </FooterBrand>

        <FooterColumns>
          <FooterColumn title="Product">
            <FooterLink href="#">Components</FooterLink>
            <FooterLink href="#">Templates</FooterLink>
            <FooterLink href="#" badge="New">Blocks</FooterLink>
            <FooterLink href="#">Changelog</FooterLink>
          </FooterColumn>
          <FooterColumn title="Resources">
            <FooterLink href="#">Documentation</FooterLink>
            <FooterLink href="#">Installation</FooterLink>
            <FooterLink href="#">Guides</FooterLink>
            <FooterLink href="#">Support</FooterLink>
          </FooterColumn>
          <FooterColumn title="Company">
            <FooterLink href="#">About</FooterLink>
            <FooterLink href="#">Blog</FooterLink>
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
          <FooterLink href="#">Cookies</FooterLink>
        </FooterLegal>
      </FooterBottom>
    </Footer>
  );
}
