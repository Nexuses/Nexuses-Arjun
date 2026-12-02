import fs from "fs";
import path from "path";
import ProfilesPage from "@/components/ProfilesPage";

export default function Home() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content", "profiles-body.html"),
    "utf8"
  );

  return <ProfilesPage html={html} />;
}
