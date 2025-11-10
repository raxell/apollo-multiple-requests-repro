"use client";

import dynamic from "next/dynamic";

const DynamicHome = dynamic(() => import("./Home"));

export default function HomePage() {
  return <DynamicHome />;
}
