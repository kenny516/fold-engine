import type { Metadata } from "next";
import { Workshop } from "./Workshop";

export const metadata: Metadata = {
  title: "Workshop: fold-engine",
  description: "Pick a box, set its inside size, watch it fold in 3D and download the cut files.",
};

export default function Page() {
  return <Workshop />;
}
