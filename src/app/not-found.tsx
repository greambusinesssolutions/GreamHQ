import Link from "next/link";
import Hero from "@/components/Hero";

export const metadata = { title: "Page not found · GREAM" };

export default function NotFound() {
  return <Hero title="This page has moved or never existed." notes={[{ label: "404", text: <Link href="/">Back to home</Link> }]} />;
}
