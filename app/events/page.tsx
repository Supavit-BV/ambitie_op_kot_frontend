import SiteHeader from "@/components/map/SiteHeader";

export default function EventsPage() {
  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <SiteHeader />
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
        <h1 className="text-2xl font-semibold text-foreground">Events</h1>
        <p className="text-foreground/70">Binnenkort beschikbaar.</p>
      </div>
    </main>
  );
}
