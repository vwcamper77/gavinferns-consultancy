"use client";

import Link from "next/link";
import { blogConsentText } from "@/lib/blog-consent";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type Props = {
  source: string;
  resource: string;
  title: string;
  summary: string;
  button: string;
  exit: string;
  signup: boolean;
};

function OfferLinks({ offer, placement }: { offer: Props; placement: "inline" | "exit" }) {
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const consent = useId();
  const resource = "/blog/resources/" + offer.resource;
  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "saving") return;
    const fields = new FormData(event.currentTarget);
    setState("saving");
    try {
      const response = await fetch("/api/acquisition/blog-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fields.get("email"),
          consent: fields.get("consent") === "on",
          source: offer.source,
          placement,
          website: fields.get("website"),
        }),
      });
      setState(response.ok ? "saved" : "error");
    } catch {
      setState("error");
    }
  }

  return <>
    <p>{offer.summary}</p>
    {offer.signup && state !== "saved" ? <>
      <form onSubmit={subscribe} className="blog-signup">
        <label>Email address
          <input type="email" name="email" autoComplete="email" maxLength={254} required />
        </label>
        <div hidden>
          <label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label>
        </div>
        <label className="blog-consent" htmlFor={consent}>
          <input type="checkbox" id={consent} name="consent" required />
          <span>{blogConsentText}</span>
        </label>
        <button className="button" type="submit" disabled={state === "saving"}>{state === "saving" ? "Saving…" : "Sign up for Business Explained"}</button>
        {state === "error" && <p role="alert">We couldn’t save your preference. You can still open the resource below.</p>}
      </form>
      <p className="fine-print"><Link href="/privacy-policy">Privacy policy</Link></p>
    </> : state === "saved" && <p role="status">Thanks. Your resource is ready below.</p>}
    <Link prefetch={false} className={offer.signup && state !== "saved" ? "text-link" : "button"} href={resource}>{offer.button}</Link>
  </>;
}

export default function BlogOffer(offer: Props) {
  const [show, setShow] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const seen = useRef(false);
  const mountedAt = useRef(0);
  const heading = useId();

  useEffect(() => {
    if (!offer.exit) return;
    mountedAt.current = performance.now();
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    function handleExit(event: MouseEvent) {
      if (!mouse.matches || event.relatedTarget || event.clientY > 8 || seen.current) return;
      if (performance.now() - mountedAt.current < 12000) return;
      if (document.activeElement instanceof HTMLElement && document.activeElement.closest("form, dialog")) return;
      seen.current = true;
      setShow(true);
    }
    document.documentElement.addEventListener("mouseleave", handleExit);
    return () => document.documentElement.removeEventListener("mouseleave", handleExit);
  }, [offer.exit]);

  useEffect(() => {
    if (show && !dialog.current?.open) dialog.current?.showModal();
  }, [show]);

  return <>
    <aside className="blog-offer" aria-label={offer.title}>
      <p className="eyebrow">Free resource</p>
      <h2>{offer.title}</h2>
      <OfferLinks offer={offer} placement="inline" />
    </aside>
    {offer.exit && <dialog className="blog-exit" ref={dialog} aria-labelledby={heading} onClose={() => setShow(false)}>
      {show && <>
        <button type="button" className="blog-exit-close text-link" aria-label="Close offer" onClick={() => dialog.current?.close()}>Close</button>
        <p className="eyebrow">Free resource</p>
        <h2 id={heading}>{offer.title}</h2>
        <p className="blog-exit-intro">{offer.exit}</p>
        <OfferLinks offer={offer} placement="exit" />
      </>}
    </dialog>}
  </>;
}
