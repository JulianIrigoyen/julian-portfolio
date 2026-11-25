import Portfolio from "../portfolio/Portfolio";
import type { Metadata } from "next";

// The home page before 2026-11-20, kept for comparison and rollback.
export const metadata: Metadata = { title: "Julian Irigoyen — Engineer & cofounder (previous site)", robots: { index: false } };

export default function Classic() {
  return <Portfolio />;
}
