import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type Props =
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>);

/** Ink rectangle with the off-register shadow. Renders <a> with href, <button> otherwise. */
export function Button({ className, ...props }: Props) {
  const cls = className ? `${styles.btn} ${className}` : styles.btn;
  if (props.href !== undefined) {
    return <a className={cls} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  }
  const { type = "button", ...rest } = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button className={cls} type={type} {...rest} />;
}
