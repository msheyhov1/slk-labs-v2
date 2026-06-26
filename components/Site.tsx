"use client";

import { useEdition } from "@/lib/theme";
import { NocturneSite } from "@/components/nocturne/NocturneSite";
import { LightSite } from "@/components/light/LightSite";
import { EditionSwitcher } from "@/components/EditionSwitcher";

export function Site() {
  const { edition } = useEdition();
  return (
    <>
      {edition === "nocturne" ? <NocturneSite /> : <LightSite />}
      <EditionSwitcher />
    </>
  );
}
