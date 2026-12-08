/* eslint-disable @typescript-eslint/no-explicit-any -- runtime for generated, untyped design logic */
// Tiny runtime for the generated studio components (src/components/studio/gen/*).
// Each design file compiles to a logic class (state + renderVals) and JSX that reads its values.
import { useEffect, useReducer, useRef, type CSSProperties } from "react";

export type Tr = (s: string) => string;

/** Base class of the generated logic: React-like state with a renderVals() view model. */
export class DCLogic<P = any, S = any> {
  props: P;
  state: S = {} as S;
  /** Set by useDC; re-renders the component. */
  __force?: () => void;
  constructor(props: P) {
    this.props = props;
  }
  setState(patch: Partial<S> | ((s: S) => Partial<S>)) {
    const p = typeof patch === "function" ? patch(this.state) : patch;
    this.state = { ...this.state, ...p };
    this.__force?.();
  }
  renderVals(): any {
    return {};
  }
}

/** Creates the logic instance once, wires lifecycle hooks, returns the current view values. */
export function useDC(Logic: new (p: any) => any, props: any) {
  const ref = useRef<any>(null);
  if (!ref.current) ref.current = new Logic(props);
  const inst = ref.current;
  inst.props = props;
  const [, force] = useReducer((x: number) => x + 1, 0);
  inst.__force = force;
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) inst.componentDidUpdate?.();
  });
  useEffect(() => {
    mounted.current = true;
    inst.__force = force; // StrictMode runs mount, cleanup, mount: restore the hook after the cleanup
    inst.componentDidMount?.();
    return () => {
      mounted.current = false;
      inst.__force = undefined;
      inst.componentWillUnmount?.();
    };
  }, [inst, force]);
  return inst.renderVals();
}

const styleCache = new Map<string, CSSProperties>();

/** Turns an inline CSS string into a React style object (cached by string). */
export function sx(css: string | undefined | null): CSSProperties | undefined {
  if (!css) return undefined;
  let o = styleCache.get(css);
  if (o) return o;
  const out: Record<string, string> = {};
  let depth = 0,
    start = 0;
  const decls: string[] = [];
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (c === ";" && depth === 0) {
      decls.push(css.slice(start, i));
      start = i + 1;
    }
  }
  decls.push(css.slice(start));
  for (const d of decls) {
    const k = d.indexOf(":");
    if (k < 0) continue;
    const prop = d.slice(0, k).trim();
    let val = d.slice(k + 1).trim();
    if (!prop || !val) continue;
    val = val.replace(/\s*!important\s*$/, "");
    const key = prop.startsWith("--")
      ? prop
      : prop
          .replace(
            /^-(webkit|moz|ms)-/,
            (_, v: string) => v.charAt(0).toUpperCase() + v.slice(1) + "-",
          )
          .replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    // a later shorthand must not wipe an earlier !important longhand (pill font-size)
    if (/!important/.test(d)) out[key] = val;
    else if (!(key in out) || !importantKeys(decls).has(key)) out[key] = val;
  }
  o = out as CSSProperties;
  if (styleCache.size > 4000) styleCache.clear();
  styleCache.set(css, o);
  return o;
}

function importantKeys(decls: string[]) {
  const s = new Set<string>();
  for (const d of decls)
    if (/!important/.test(d)) {
      const prop = d.slice(0, d.indexOf(":")).trim();
      s.add(prop.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()));
    }
  return s;
}

/** Text value of a hole. */
export const txt = (v: unknown) => (v === undefined || v === null || v === false ? "" : String(v));

/** Attribute value of a hole: empty values drop the attribute. */
export const av = (v: unknown) =>
  v === undefined || v === null || v === "" || v === false ? undefined : (v as any);
