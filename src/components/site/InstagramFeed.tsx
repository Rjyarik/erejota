import { Instagram } from "lucide-react";
import { useSite } from "./SiteContext";

const PROFILES = ["erejotta.tech", "rjyarik"] as const;

/** Two Instagram profile embeds (studio + founder); iframes load lazily near the viewport. */
export function InstagramFeed({ className = "mt-20" }: { className?: string }) {
  const { d } = useSite();
  return (
    <section className={className} aria-labelledby="instagram-h">
      <h3 id="instagram-h" className="mb-6 text-[24px] font-semibold">{d.instagram.h2}</h3>
      <div className="grid gap-6 md:grid-cols-2">
        {PROFILES.map((handle) => {
          const url = `https://www.instagram.com/${handle}/`;
          return (
            <div key={handle} className="min-w-0">
              <a href={url} target="_blank" rel="noopener noreferrer" className="btn-secondary mb-3 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[14px]">
                <Instagram className="size-4" aria-hidden="true" />@{handle}
              </a>
              <div className="overflow-hidden rounded-[28px] border border-hairline bg-background">
                <iframe src={`${url}embed`} title={`Instagram @${handle}`} loading="lazy" className="h-[640px] w-full border-0" scrolling="no" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
