import type { Metadata, ResolvingMetadata } from "next";
import { Page } from "@/components/elorro/page";
import { Contact } from "@/components/elorro/contact";
import { FilmDoor } from "@/components/elorro/film/film";

/**
 * /film: "How we work", the short film narrated by Elora, on a page of its
 * own. Every visit opens on the way in, over the whole page: the home
 * page's intro, then a door, whose tap starts the film. (It keeps nothing
 * between visits, and reads nothing the home page keeps: the home page's
 * intro shows once a session, this one every time.) Nothing on the site
 * links here yet, and search engines are asked to leave it out. The film's
 * "Book a call" puts the film away and brings the visitor down to this
 * page's contact section; the button here brings the door back.
 */
const TITLE = "How we work, a short film | Elorro";
const DESCRIPTION =
  "A two-minute film on how Ashan and Jordan help your business with your website, photo and video, and the calls and bookings that come in.";
const FILM_URL = "https://elorro.com/film";

/**
 * Its own link preview, not the home page's. Its openGraph and twitter
 * replace the root layout's whole, share image and all, so the image is put
 * back from the root's own (app/opengraph-image.png and app/twitter-image.png,
 * with their alt text and size), exactly as the home page gives it.
 */
export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const root = await parent;
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: FILM_URL },
    robots: { index: false, follow: false },
    openGraph: { url: FILM_URL, title: TITLE, description: DESCRIPTION, siteName: "Elorro", type: "website", images: root.openGraph?.images },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: root.twitter?.images },
  };
}

/**
 * Runs as the page is parsed, before its first paint: unless the link opens
 * the film straight away for review (?at=, without &play), the page stays
 * dark (film.css, html.way-boot) until the way in is up over it, as the home
 * page's intro is there from its first paint. FilmWay takes the class off,
 * however long the page's script takes to arrive (a slow phone connection),
 * so the page under the way in never shows first. Only should that script
 * never get that far (it failed, or was blocked) does the cover go by
 * itself: a few seconds after everything has loaded, or at 30 seconds.
 * It comes first in the page, ahead of the site's header, so no frame of
 * the page can be drawn before the cover is on.
 */
const WAY_BOOT = `(function(){var q=location.search;if(/[?&]at=/.test(q)&&!/[?&]play(=|&|$)/.test(q))return;var h=document.documentElement,off=function(){h.classList.remove("way-boot")};h.classList.add("way-boot");addEventListener("load",function(){setTimeout(off,4000)});setTimeout(off,30000)})();`;

export default function FilmPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: WAY_BOOT }} />
      <Page local={["#contact"]}>
        <header className="cs-head">
          <div className="wrap">
            <div className="cs-intro">
              <p className="cs-eyebrow label">A short film</p>
              <h1 className="cs-title">How we work.</h1>
              <p className="cs-sub">
                See how Ashan and Jordan can help your business with your website, photos and video, and the calls and
                bookings that come in. About two minutes, with sound.
              </p>
              <FilmDoor label="Watch the film" />
            </div>
          </div>
        </header>
        <Contact source="elorro.com/film" />
      </Page>
    </>
  );
}
