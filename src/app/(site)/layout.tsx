import {
  getProjects,
  getServices,
  getSiteSettings,
} from "@/sanity/lib/data";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, services, projects] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getProjects(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar
        enabled={settings.announcementEnabled}
        badge={settings.announcementBadge}
        text={settings.announcementText}
        href={settings.announcementHref}
      />
      <Navbar
        services={services}
        projects={projects}
        contactEmail={settings.contactEmail}
      />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
