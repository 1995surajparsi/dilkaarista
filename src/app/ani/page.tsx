import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ani",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AniPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white text-gray-900 p-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Ani</h1>
        <p className="text-sm text-gray-500">
          Personal page ready to be customized.
        </p>
      </div>
    </main>
  );
}
