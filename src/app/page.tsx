import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import { getModrinthDownloads } from "@/lib/modrinth";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ProFlare — Minecraft Mod & Plugin Developer",
  description:
    "Minecraft Fabric mod and Paper plugin developer. Creator of AutoTotem+ and other open-source tools, plus small Cloudflare-native projects.",
  path: "/",
  absoluteTitle: true,
});


export default async function Home() {
  const featured = projects.slice(0, 4);
  const liveDownloads =
    (await getModrinthDownloads(
      projects.find((p) => p.slug === "autototem-plus")?.modrinthProjectId
    )) ?? "140k+";

  const stats = [
    { label: "downloads", value: liveDownloads },
    { label: "shipped projects", value: String(projects.length) },
    { label: "primary stack", value: "Java / Rust / TS" },
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10">
      <section className="pt-12 pb-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-11 h-11 rounded-md border border-line-strong bg-bg-raised overflow-hidden">
            <Image
              src="/icons/icon.png"
              alt="ProFlare"
              width={44}
              height={44}
              className="block"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-ink">
            ProFlare
          </h1>
        </div>

        <p className="text-lg text-ink-dim leading-relaxed max-w-md mb-8">
          I build Fabric mods, Paper plugins, and small Cloudflare-native
          tools — most started as things I needed for my own servers, then
          worth sharing on their own.
        </p>

        <dl className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-3 border-y border-line py-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
              <dt className="font-mono text-xs text-ink-faint">
                {stat.label}
              </dt>
              <dd className="font-medium text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pb-20">
        <h2 className="text-sm font-medium text-ink-dim mb-4">Featured</h2>
        <div className="flex flex-col">
          {featured.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              highlight={project.stats?.[0]?.label === "Downloads"}
            />
          ))}
        </div>
        <div className="mt-10 flex items-center gap-6 font-mono text-xs">
          <Link
            href="/projects"
            className="text-ink-dim hover:text-ink transition-colors"
          >
            All projects →
          </Link>
          <Link
            href="/contact"
            className="text-ink-faint hover:text-ink transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
