// src/app/page.js
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default async function Page() {
  const client = createClient();

  // Ajuste o ID se o seu Custom Type tiver outro API ID
  const page = await client.getSingle("profile_page");

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen">
        <SliceZone slices={page.data.slices} components={components} />
      </main>

      <SiteFooter />
    </>
  );
}
