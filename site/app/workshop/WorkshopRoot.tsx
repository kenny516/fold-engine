"use client";
import { useEffect, useState } from "react";
import { Workshop } from "./Workshop";
import { CardWorkshop } from "./CardWorkshop";
import { KindSwitch, type Kind } from "./KindSwitch";

/** Picks the box workshop or the pop-up card workshop from the URL (?kind=card). */
export function WorkshopRoot() {
  const [kind, setKind] = useState<Kind>("box");
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("kind") === "card") setKind("card");
  }, []);
  const change = (k: Kind) => {
    window.history.replaceState(null, "", k === "card" ? "?kind=card" : window.location.pathname);
    setKind(k);
  };
  const switcher = <KindSwitch kind={kind} onChange={change} />;
  return kind === "card" ? <CardWorkshop switcher={switcher} /> : <Workshop switcher={switcher} />;
}
