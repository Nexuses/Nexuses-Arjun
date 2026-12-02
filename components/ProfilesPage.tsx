"use client";

import { useEffect } from "react";
import { initProfilesPage } from "@/lib/profiles-init";

type ProfilesPageProps = {
  html: string;
};

export default function ProfilesPage({ html }: ProfilesPageProps) {
  useEffect(() => {
    initProfilesPage();
  }, []);

  return <div className="profiles-root" dangerouslySetInnerHTML={{ __html: html }} />;
}
