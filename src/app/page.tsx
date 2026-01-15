import IpTracker from "@/components/IpTracker";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-white dark:bg-slate-950">
      <h1 className="text-3xl font-bold mb-8 text-black dark:text-white">IP Locator</h1>
      <IpTracker />
    </main>
  );
}