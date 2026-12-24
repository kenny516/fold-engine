import type { Metadata } from "next";
import { WorkshopRoot } from "./WorkshopRoot";

export const metadata: Metadata = {
  title: "Workshop: fold-engine",
  description: "Pick a box or a pop-up card, set its size, watch it fold or open in 3D and download the cut files.",
};

export default function Page() {
  return <WorkshopRoot />;
}
