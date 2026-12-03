import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { getDict, paths, type Dict, type Locale, type PageKey } from "@/content";
import type { PlanId } from "@/content/pricing";
import { track } from "@/lib/track";

interface SiteCtx {
  locale: Locale;
  d: Dict;
  page: PageKey;
  plan: PlanId | null;
  setPlan: (p: PlanId | null) => void;
  /** Scroll to the chat (or open the mobile sheet), optionally preselecting a plan. */
  openChat: (plan?: PlanId) => void;
  chatSignal: number;
  formOpen: boolean;
  setFormOpen: (v: boolean) => void;
}

/** Link to the home chat, optionally with a preselected plan: /{locale}?plan=<id>#chat */
export const homeChatHref = (locale: Locale, plan?: PlanId | null) =>
  `${paths[locale].home}${plan ? `?plan=${plan}` : ""}#chat`;

const Ctx = createContext<SiteCtx | null>(null);

export function SiteProvider({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: PageKey;
  children: ReactNode;
}) {
  const [plan, setPlan] = useState<PlanId | null>(null);
  const [chatSignal, setChatSignal] = useState(0);
  const [formOpen, setFormOpenState] = useState(false);

  const openChat = useCallback(
    (p?: PlanId) => {
      if (p) {
        setPlan(p);
        track("package_selected", { plan: p });
      }
      track("chat_open");
      if (!document.getElementById("chat")) {
        window.location.href = homeChatHref(locale, p);
        return;
      }
      setChatSignal((n) => n + 1);
    },
    [locale],
  );

  const setFormOpen = useCallback((v: boolean) => {
    if (v) track("fallback_form_open");
    setFormOpenState(v);
  }, []);

  const value = useMemo(
    () => ({
      locale,
      d: getDict(locale),
      page,
      plan,
      setPlan,
      openChat,
      chatSignal,
      formOpen,
      setFormOpen,
    }),
    [locale, page, plan, openChat, chatSignal, formOpen, setFormOpen],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSite outside SiteProvider");
  return c;
}
