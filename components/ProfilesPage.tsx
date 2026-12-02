"use client";

import { useEffect, useRef } from "react";
import { initProfilesPage } from "@/lib/profiles-init";

type ProfilesPageProps = {
  html: string;
};

export default function ProfilesPage({ html }: ProfilesPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanup = initProfilesPage(root);
    return typeof cleanup === "function" ? cleanup : undefined;
  }, []);

  return (
    <div
      ref={rootRef}
      className="profiles-root"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
