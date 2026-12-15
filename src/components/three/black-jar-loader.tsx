"use client";
import dynamic from "next/dynamic";
const Scene = dynamic(() => import("./black-jar-scene"), { ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-3xl bg-slate-100" /> });
export function BlackJarLoader() { return <Scene />; }
