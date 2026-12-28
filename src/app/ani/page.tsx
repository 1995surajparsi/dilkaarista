import type { Metadata } from "next";
import AniClient from "./AniClient";

export const metadata: Metadata = {
  title: "Ani",
  robots: { index: false, follow: false },
};

export default function AniPage() {
  return <AniClient />;
}