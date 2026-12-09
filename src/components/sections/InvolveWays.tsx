"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Dictionary } from "@/lib/dictionaries";
import { Button } from "../ui/Button";
import styles from "./GetInvolved.module.css";

type Way = Dictionary["involve"]["speak"];
type Props = {
  ways: Way[];
  contact: Dictionary["involve"]["contact"];
  email: string;
};

/** Speak / sponsor cards; each button reveals the contact panel with its subject line. */
export function InvolveWays({ ways, contact, email }: Props) {
  const [topic, setTopic] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  function pick(next: string) {
    flushSync(() => setTopic(next));
    panel.current?.focus();
  }

  return (
    <>
      {/* A ruled sign-up sheet: one row per way in, label · offer · button. */}
      <div className={styles.ways}>
        {ways.map((w) => (
          <article key={w.topic} className={styles.way}>
            <span className="label">{w.label}</span>
            <div>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </div>
            <Button aria-controls="contact" onClick={() => pick(w.topic)}>
              {w.button}
            </Button>
          </article>
        ))}
      </div>
      <div className={styles.contact} id="contact" hidden={topic === null} tabIndex={-1} ref={panel}>
        <span className="label">{contact.label}</span>
        <p>
          {contact.writeTo} <b>{email}</b> {contact.withSubject}{" "}
          <b>
            {contact.quoteOpen}
            {topic}
            {contact.quoteClose}
          </b>
          . {contact.end}
        </p>
      </div>
    </>
  );
}
