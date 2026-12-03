import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { fill, paths } from "@/content";
import {
  BRIEF_KEYS,
  emptyBrief,
  isEmail,
  type BriefFields,
  type BriefKey,
  type ChatAdapter,
} from "@/lib/chat/adapter";
import { track } from "@/lib/track";
import { useSite } from "../site/SiteContext";

export function ConsentBox({
  checked,
  onChange,
  id,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  id: string;
}) {
  const { d, locale } = useSite();
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-indigo-700"
      />
      <label htmlFor={id} className="text-[14px] text-ink">
        <Link
          to={paths[locale].privacy}
          target="_blank"
          className="underline decoration-violet-500 underline-offset-4"
        >
          {d.chat.consent}
        </Link>
      </label>
    </div>
  );
}

const OPTIONAL: BriefKey[] = ["website"];
const MULTILINE: BriefKey[] = ["project_summary"];

export function BriefFieldsEditor({
  fields,
  setFields,
  idPrefix,
  errors,
}: {
  fields: BriefFields;
  setFields: (f: BriefFields) => void;
  idPrefix: string;
  errors?: Partial<Record<BriefKey, string>>;
}) {
  const { d } = useSite();
  return (
    <div className="grid gap-3">
      {BRIEF_KEYS.map((k, i) => {
        const id = `${idPrefix}-${k}`;
        const common = {
          id,
          value: fields[k],
          onChange: (e: { target: { value: string } }) =>
            setFields({ ...fields, [k]: e.target.value }),
          required: !OPTIONAL.includes(k),
          "aria-invalid": errors?.[k] ? true : undefined,
          "aria-describedby": errors?.[k] ? `${id}-err` : undefined,
          className:
            "w-full rounded-[16px] border border-hairline bg-background/80 px-3 py-2.5 text-[15px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-indigo-700",
        };
        return (
          <div key={k}>
            <label htmlFor={id} className="mb-1 block text-[13px] font-medium text-ink">
              {d.brief.labels[i]}
              {OPTIONAL.includes(k) && (
                <span className="font-normal text-muted-foreground"> ({d.form.optional})</span>
              )}
            </label>
            {MULTILINE.includes(k) ? (
              <textarea rows={3} {...common} />
            ) : (
              <input
                type={k === "email" ? "email" : "text"}
                autoComplete={
                  k === "email"
                    ? "email"
                    : k === "name"
                      ? "name"
                      : k === "brand"
                        ? "organization"
                        : "off"
                }
                {...common}
              />
            )}
            {errors?.[k] && (
              <p id={`${id}-err`} className="mt-1 text-[13px] text-destructive">
                {errors[k]}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function validateBrief(f: BriefFields, msgs: { required: string; invalid_email: string }) {
  const e: Partial<Record<BriefKey, string>> = {};
  for (const k of BRIEF_KEYS) if (!OPTIONAL.includes(k) && !f[k].trim()) e[k] = msgs.required;
  if (f.email.trim() && !isEmail(f.email)) e.email = msgs.invalid_email;
  return e;
}

export function BriefFormDialog({ adapter }: { adapter: ChatAdapter }) {
  const { d, locale, formOpen, setFormOpen, plan } = useSite();
  const [hp, setHp] = useState("");
  const [fields, setFields] = useState<BriefFields>(emptyBrief);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<BriefKey, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateBrief(fields, d.form);
    setErrors(errs);
    if (Object.keys(errs).length || !consent) return;
    setState("sending");
    track("lead_submit", { source: "form", plan });
    try {
      const r = await adapter.submitBrief(fields, [], consent, {
        lang: locale,
        plan,
        source: "form",
        hp,
      });
      if (!r.ok) throw new Error("fail");
      track("lead_submit_success", { source: "form" });
      setState("ok");
    } catch {
      setState("error");
    }
  };

  return (
    <Dialog.Root open={formOpen} onOpenChange={setFormOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-indigo-900/25" />
        <Dialog.Content className="glass fixed left-1/2 top-1/2 z-[91] max-h-[92svh] w-[min(94vw,560px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[28px] p-6 outline-none md:p-8">
          <div className="flex items-start justify-between gap-4">
            <Dialog.Title className="text-[26px] font-semibold tracking-[-0.02em]">
              {d.form.title}
            </Dialog.Title>
            <Dialog.Close
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full"
              aria-label={d.form.close}
            >
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-1 text-[14px] text-muted-foreground">
            {d.chat.disclosure}
          </Dialog.Description>
          {state === "ok" ? (
            <div role="status" className="mt-6">
              <p className="text-[17px]">{fill(d.chat.success, { email: fields.email })}</p>
              {adapter.isDemo && (
                <p className="mt-2 text-[14px] text-muted-foreground">{d.chat.demo_note}</p>
              )}
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-6 grid gap-5">
              <BriefFieldsEditor
                fields={fields}
                setFields={setFields}
                idPrefix="ff"
                errors={errors}
              />
              <input
                type="text"
                name="company_url"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                className="absolute -left-[9999px] size-px opacity-0"
              />
              <ConsentBox id="ff-consent" checked={consent} onChange={setConsent} />
              {state === "error" && (
                <p role="alert" className="text-[14px] text-destructive">
                  {d.chat.error_send}
                </p>
              )}
              <button
                type="submit"
                className="btn-primary justify-self-start disabled:opacity-50"
                disabled={!consent || state === "sending"}
              >
                {d.form.submit}
              </button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
