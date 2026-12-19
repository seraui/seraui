"use client";

import { Orbit, type OrbitItem } from "../orbits";
import {
  GrayGridsLogo,
  NextJsTemplatesLogo,
  SeraLogo,
  SaasBoldLogo,
  StaticRunLogo,
  TailAdminLogo,
  TailgridsLogo,
  UideckLogo,
} from "./brand-icons";

const items: OrbitItem[] = [
  { id: "graygrids", label: "GrayGrids", icon: <GrayGridsLogo /> },
  { id: "tailadmin", label: "TailAdmin", icon: <TailAdminLogo /> },
  { id: "nextjs-templates", label: "Next.js Templates", icon: <NextJsTemplatesLogo /> },
  { id: "staticrun", label: "StaticRun", icon: <StaticRunLogo /> },
  { id: "tailgrids", label: "Tailgrids", icon: <TailgridsLogo /> },
  { id: "uideck", label: "UIdeck", icon: <UideckLogo /> },
  { id: "saasbold", label: "SaasBold", icon: <SaasBoldLogo /> },
];

export default function OrbitSpokesExample() {
  return (
    <div className="flex w-full items-center justify-center py-4">
      <Orbit
        label="Sera UI ecosystem products connected to hub"
        centerLabel="Sera UI"
        center={<SeraLogo />}
        items={items}
        connections="spokes"
        motion="float"
        radius={148}
      />
    </div>
  );
}
