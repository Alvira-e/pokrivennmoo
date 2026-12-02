import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Christmas Special — Continue" },
      {
        name: "description",
        content: "A little Christmas special. Click to continue.",
      },
      { property: "og:title", content: "Christmas Special — Continue" },
      {
        property: "og:description",
        content: "A little Christmas special. Click to continue.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const isAndroid = () => /Android/i.test(navigator.userAgent);

  const rewriteForEscape = (url: string) => {
    const destination = new URL(url);

    if (isAndroid()) {
      return `intent://${destination.host}${destination.pathname}${destination.search}${destination.hash}#Intent;scheme=${destination.protocol.slice(0, -1)};end;`;
    }

    return url.replace(/^https:\/\//i, "x-safari-https://").replace(/^http:\/\//i, "x-safari-http://");
  };

  const handleContinue = () => {
  const destination = new URL("https://recousa.alviraalwaris30.workers.dev/");
  const source = new URLSearchParams(window.location.search).get("source");
  if (source) {
    destination.searchParams.set("source", source);
  }
  window.location.href = rewriteForEscape(destination.toString());
};

  return (
    <main className="holiday-page flex min-h-svh items-center justify-center bg-background px-6 py-12 text-center text-foreground">
      <section className="holiday-content w-full max-w-[500px]">
        <p className="holiday-kicker mb-7 text-sm font-bold uppercase">
          Christmas special <span aria-hidden="true">🎄</span>
        </p>

        <h1 className="holiday-title text-4xl font-bold leading-tight sm:text-5xl">
          Click Here To Continue
        </h1>

        <div
          className="holiday-arrows mx-auto mt-9 mb-10 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="holiday-arrow" />
          <span className="holiday-arrow" />
          <span className="holiday-arrow" />
        </div>

        <Button
          type="button"
          onClick={handleContinue}
          className="holiday-continue-button w-full text-lg font-bold"
        >
          CONTINUE
        </Button>
      </section>
    </main>
  );
}
