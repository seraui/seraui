"use client";

import { Orbit, type OrbitItem } from "../orbits";
import {
  GrayGridsLogo,
  LineIconsLogo,
  NextJsTemplatesLogo,
  PimjoLogo,
  StaticRunLogo,
  TailAdminLogo,
  TailgridsLogo,
  UideckLogo,
} from "./brand-icons";

const items: OrbitItem[] = [
  { id: "tailadmin", label: "TailAdmin", icon: <TailAdminLogo /> },
  { id: "tailgrids", label: "Tailgrids", icon: <TailgridsLogo /> },
  { id: "uideck", label: "UIdeck", icon: <UideckLogo /> },
  { id: "graygrids", label: "GrayGrids", icon: <GrayGridsLogo /> },
  { id: "staticrun", label: "StaticRun", icon: <StaticRunLogo /> },
  { id: "nextjs-templates", label: "Next.js Templates", icon: <NextJsTemplatesLogo /> },
  { id: "lineicons", label: "LineIcons", icon: <LineIconsLogo /> },
];

export default function OrbitSpiderExample() {
  return (
    <div className="flex w-full items-center justify-center py-4">
      <Orbit
        label="Orbiting spider web of product integrations"
        centerLabel="Pimjo"
        center={<PimjoLogo />}
        items={items}
        connections="web"
        motion="orbit"
        duration={40}
        pauseOnHover
        radius={150}
      />
    </div>
  );
}
