"use client";

import { Orbit, type OrbitItem } from "../orbits";
import {
  FormBoldLogo,
  GrayGridsLogo,
  LineIconsLogo,
  NextJsTemplatesLogo,
  PimjoLogo,
  SaasBoldLogo,
  StaticRunLogo,
  TailAdminLogo,
  TailgridsLogo,
  UideckLogo,
} from "./brand-icons";

const items: OrbitItem[] = [
  { id: "tailadmin", label: "TailAdmin", icon: <TailAdminLogo /> },
  { id: "graygrids", label: "GrayGrids", icon: <GrayGridsLogo /> },
  { id: "tailgrids", label: "Tailgrids", icon: <TailgridsLogo /> },
  { id: "uideck", label: "UIdeck", icon: <UideckLogo /> },
  { id: "nextjs-templates", label: "Next.js Templates", icon: <NextJsTemplatesLogo /> },
  { id: "staticrun", label: "StaticRun", icon: <StaticRunLogo /> },
  { id: "lineicons", label: "LineIcons", icon: <LineIconsLogo /> },
  { id: "saasbold", label: "SaasBold", icon: <SaasBoldLogo /> },
  { id: "formbold", label: "FormBold", icon: <FormBoldLogo /> },
];

export default function OrbitMeshExample() {
  return (
    <div className="flex w-full items-center justify-center py-4">
      <Orbit
        label="Auto-cycling mesh of interconnected integrations"
        centerLabel="Pimjo"
        center={<PimjoLogo />}
        items={items}
        connections="mesh"
        motion="float"
        nodeSize="sm"
        autoCycle={2200}
        radius={154}
      />
    </div>
  );
}
