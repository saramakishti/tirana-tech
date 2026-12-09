"use client";

import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import type { Dictionary } from "@/lib/dictionaries";
import { Button } from "../ui/Button";
import styles from "./Remind.module.css";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** No real sending: validates, then shows the result on the page. */
export function RemindForm({ t }: { t: Dictionary["remind"] }) {
  const [error, setError] = useState("");
  const [email, setEmail] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const v = input.current?.value.trim() ?? "";
    if (!v) {
      setError(t.errEmpty);
      input.current?.focus();
      return;
    }
    if (!EMAIL.test(v)) {
      setError(t.errInvalid);
      input.current?.focus();
      return;
    }
    flushSync(() => {
      setError("");
      setEmail(v);
    });
    done.current?.focus();
  }

  return (
    <>
      <form className={styles.form} noValidate onSubmit={onSubmit} hidden={email !== null}>
        <label className="label" htmlFor="email">
          {t.emailLabel}
        </label>
        <div className={styles.field}>
          <input
            ref={input}
            className={styles.input}
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            placeholder={t.placeholder}
            aria-describedby="err"
            onInput={() => setError("")}
          />
          <Button type="submit">{t.button}</Button>
        </div>
        <p className={styles.err} id="err" role="alert">
          {error}
        </p>
      </form>
      <div className={styles.done} hidden={email === null} tabIndex={-1} ref={done}>
        <span className="label">{t.doneLabel}</span>
        <p>
          {t.doneBefore} <b>{email}</b> {t.doneAfter}
        </p>
        <span className="label">{t.doneCalendar}</span>
      </div>
    </>
  );
}
