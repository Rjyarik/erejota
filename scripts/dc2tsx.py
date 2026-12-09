#!/usr/bin/env python3
"""Compile the studio design files (design/studio/*.dc.html) into React components.

Each design file holds: a <helmet> with fonts and CSS, a markup tree with {{ holes }},
<sc-for>/<sc-if> blocks and <dc-import> components, and a logic class (renderVals + state).
The output keeps the logic class as-is (wrapped so every human-readable string goes through
the translator T) and turns the markup into JSX, so the page renders on the server for SEO.

Usage: python3 scripts/dc2tsx.py   (writes src/components/studio/gen/* and design/studio/strings.json)
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "design", "studio")
OUT = os.path.join(ROOT, "src", "components", "studio", "gen")
FILES = {"Main": "Main.dc.html", "Mobile": "Mobile.dc.html", "Precios": "Precios.dc.html", "Character": "Character.dc.html"}
BLOBS = json.load(open(os.path.join(SRC, "blobs.json")))  # /_blob/<id> -> public path

VOID = {"img", "input", "br", "hr", "meta", "link", "source", "use", "stop", "feFlood", "feComposite", "feTile", "feMorphology", "path", "rect", "circle", "ellipse", "line", "polygon", "polyline"}
STRINGS = {}  # source string -> first file


def add_str(s, where):
    STRINGS.setdefault(s, where)


# ---------------------------------------------------------------- markup parsing
TAG_RE = re.compile(r"<(/?)([a-zA-Z][\w:-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s>]+))?)*)\s*(/?)>", re.S)
ATTR_RE = re.compile(r"([^\s=>/]+)(?:\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s>]+))?")


class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.children, self.parent = tag, attrs, [], parent


def parse(markup):
    root = Node("#root", [])
    cur = root
    pos = 0
    for m in TAG_RE.finditer(markup):
        if m.start() > pos:
            cur.children.append(markup[pos:m.start()])
        pos = m.end()
        closing, tag, rawattrs, selfclose = m.group(1), m.group(2), m.group(3), m.group(4)
        if closing:
            if tag in VOID:
                continue
            n = cur
            while n is not root and n.tag != tag:
                n = n.parent
            if n is root:
                raise SystemExit(f"unbalanced </{tag}>")
            cur = n.parent
            continue
        attrs = []
        for am in ATTR_RE.finditer(rawattrs or ""):
            k, v = am.group(1), am.group(2)
            if v is None:
                v = ""
            elif v[0] in "\"'":
                v = v[1:-1]
            attrs.append((k, v))
        node = Node(tag, attrs, cur)
        cur.children.append(node)
        if not selfclose and tag not in VOID:
            if tag in ("style", "script"):
                end = markup.index(f"</{tag}>", pos)
                node.children.append(markup[pos:end])
                pos = end + len(f"</{tag}>")
                continue
            cur = node
        elif tag in VOID and not selfclose:
            # tolerate explicit close tags for void-ish svg elements
            pass
    if pos < len(markup):
        cur.children.append(markup[pos:])
    return root


# ---------------------------------------------------------------- helpers
HOLE = re.compile(r"\{\{\s*([\w.$]+)\s*\}\}")
LETTER = re.compile(r"[A-Za-zÀ-ÿĀ-žА-я¡¿]")


def unescape(s):
    return s.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", '"').replace("&#39;", "'").replace("&nbsp;", " ")


def blob(s):
    def r(m):
        k = m.group(0)
        if k not in BLOBS:
            print("WARN unmapped blob", k, file=sys.stderr)
            return k
        return BLOBS[k]
    return re.sub(r"/_blob/[0-9a-f]{32}|cdn:[\w-]+", r, s)


class Gen:
    def __init__(self, name):
        self.name = name
        self.imports = set()
        self.raws = []

    def hoist(self, html):
        self.raws.append(html)
        return f"H{len(self.raws) - 1}"

    def ref(self, path, scope):
        head, *rest = path.split(".")
        base = head if head in scope else f"V.{head}"
        return base + "".join(f"?.{p}" for p in rest)

    def has_dyn(self, n):
        if isinstance(n, str):
            return bool(HOLE.search(n))
        if n.tag in ("sc-for", "sc-if", "dc-import"):
            return True
        for k, v in n.attrs:
            if HOLE.search(v) or k.startswith("on"):
                return True
        return any(self.has_dyn(c) for c in n.children)

    def has_human(self, n, insvg=False):
        if isinstance(n, str):
            return (not insvg) and bool(LETTER.search(n))
        if n.tag in ("style", "script"):
            return False
        sv = insvg or n.tag == "svg"
        for k, v in n.attrs:
            if k in ("alt", "aria-label", "title", "placeholder") and LETTER.search(v):
                return True
        return any(self.has_human(c, sv) for c in n.children)

    # raw html for static subtrees
    def raw(self, n):
        if isinstance(n, str):
            return blob(n)
        a = "".join(f' {k}="{blob(v)}"' if v != "" or k not in ("autoplay", "loop", "controls", "playsinline", "muted") else f" {k}" for k, v in n.attrs)
        if n.tag in VOID and not n.children:
            return f"<{n.tag}{a}></{n.tag}>" if n.tag in ("use", "stop", "path", "rect", "circle", "ellipse", "line", "polygon", "polyline", "feFlood", "feComposite", "feTile", "feMorphology") else f"<{n.tag}{a}>"
        return f"<{n.tag}{a}>" + "".join(self.raw(c) for c in n.children) + f"</{n.tag}>"

    def text_expr(self, s, scope, insvg):
        parts = []
        pos = 0
        for m in HOLE.finditer(s):
            if m.start() > pos:
                parts.append(("t", s[pos:m.start()]))
            parts.append(("h", m.group(1)))
            pos = m.end()
        if pos < len(s):
            parts.append(("t", s[pos:]))
        out = []
        for kind, val in parts:
            if kind == "h":
                out.append("{txt(" + self.ref(val, scope) + ")}")
            else:
                t = unescape(val)
                if not t.strip():
                    if "\n" in t:
                        out.append('{" "}')
                    elif t:
                        out.append("{" + json.dumps(t) + "}")
                    continue
                lead = t[: len(t) - len(t.lstrip())]
                trail = t[len(t.rstrip()):]
                core = re.sub(r"\s+", " ", t.strip())
                lead = " " if lead else ""
                trail = " " if trail else ""
                if not insvg and LETTER.search(core):
                    add_str(core, self.name)
                    out.append("{" + json.dumps(lead) + "}" if lead else "")
                    out.append("{T(" + json.dumps(core, ensure_ascii=False) + ")}")
                    out.append("{" + json.dumps(trail) + "}" if trail else "")
                else:
                    out.append("{" + json.dumps(lead + core + trail, ensure_ascii=False) + "}")
        return "".join(out)

    def attr_val(self, v, scope, translate=False):
        """Return a JS expression for an attribute value."""
        m = HOLE.fullmatch(v.strip())
        if m:
            return self.ref(m.group(1), scope)
        if v in SPECIAL_HREF:
            return SPECIAL_HREF[v]
        if not HOLE.search(v):
            v2 = unescape(blob(v))
            if translate and LETTER.search(v2):
                add_str(v2, self.name)
                return "T(" + json.dumps(v2, ensure_ascii=False) + ")"
            return json.dumps(v2, ensure_ascii=False)
        # template string
        out, pos = "`", 0
        for mm in HOLE.finditer(v):
            out += unescape(blob(v[pos:mm.start()])).replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
            out += "${txt(" + self.ref(mm.group(1), scope) + ")}"
            pos = mm.end()
        out += unescape(blob(v[pos:])).replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${") + "`"
        return out

    def props(self, n, scope, extra=""):
        ps = []
        for k, v in n.attrs:
            if k.startswith("hint-"):
                continue
            if k.startswith("on") and k[2:3].isupper():
                m = HOLE.fullmatch(v.strip())
                ps.append(f"{k}={{{self.ref(m.group(1), scope)}}}")
                continue
            if k == "style":
                ps.append("style={sx(" + self.attr_val(v, scope) + ")}")
                continue
            name = {"class": "className", "for": "htmlFor", "tabindex": "tabIndex", "playsinline": "playsInline", "autoplay": "autoPlay",
                    "srcset": "srcSet", "readonly": "readOnly", "maxlength": "maxLength", "crossorigin": "crossOrigin",
                    "allowfullscreen": "allowFullScreen", "value": "defaultValue", "xlink:href": "href"}.get(k, k)
            if "-" in name and not (name.startswith("aria-") or name.startswith("data-")):
                a, *b = name.split("-")
                name = a + "".join(x[:1].upper() + x[1:] for x in b)
            if v == "" and k in ("autoplay", "loop", "controls", "playsinline", "muted", "disabled", "checked", "readonly", "allowfullscreen"):
                ps.append(name if name != "muted" else "muted")
                continue
            tr = k in ("alt", "aria-label", "title", "placeholder")
            ex = self.attr_val(v, scope, tr)
            if HOLE.fullmatch(v.strip()):
                ex = f"av({ex})"
            ps.append(f"{name}={{{ex}}}")
        return (" " + " ".join(ps)) if ps else ""

    def node(self, n, scope, insvg=False):
        if isinstance(n, str):
            return self.text_expr(n, scope, insvg)
        tag = n.tag
        A = dict(n.attrs)
        if tag == "sc-if":
            c = self.ref(HOLE.fullmatch(A["value"].strip()).group(1), scope)
            return "{(" + c + ") ? (<>" + self.kids(n, scope, insvg) + "</>) : null}"
        if tag == "sc-for":
            lst = self.ref(HOLE.fullmatch(A["list"].strip()).group(1), scope)
            var = A["as"]
            sc = scope | {var}
            return "{(" + lst + " || []).map((" + var + ", " + var + "$i) => (<Fragment key={" + var + "$i}>" + self.kids(n, sc, insvg) + "</Fragment>))}"
        if tag == "dc-import":
            comp = A["name"]
            self.imports.add(comp)
            ps = []
            for k, v in n.attrs:
                if k in ("name",) or k.startswith("hint-"):
                    continue
                ps.append(f"{k}={{{self.attr_val(v, scope)}}}")
            return f"<{comp} T={{T}} P={{P}} " + " ".join(ps) + " />"
        sv = insvg or tag == "svg"
        if tag == "style":
            return "<style dangerouslySetInnerHTML={" + self.hoist("".join(n.children)) + "} />"
        if not self.has_dyn(n) and not self.has_human(n, insvg) and n.children:
            inner = "".join(self.raw(c) for c in n.children)
            return f"<{tag}{self.props(n, scope)} dangerouslySetInnerHTML={{{self.hoist(inner)}}} />"
        if not n.children and tag in VOID:
            return f"<{tag}{self.props(n, scope)} />"
        return f"<{tag}{self.props(n, scope)}>" + self.kids(n, scope, sv) + f"</{tag}>"

    def kids(self, n, scope, insvg):
        return "".join(self.node(c, scope, insvg) for c in n.children)


# ---------------------------------------------------------------- JS string wrapping
def wrap_js_strings(code, where):
    """Wrap human-readable JS string literals in T(...)."""
    out, i, n = [], 0, len(code)
    found_tpl = []
    while i < n:
        c = code[i]
        if code.startswith("//", i):
            j = code.find("\n", i)
            j = n if j < 0 else j
            out.append(code[i:j]); i = j; continue
        if code.startswith("/*", i):
            j = code.index("*/", i) + 2
            out.append(code[i:j]); i = j; continue
        if c in "'\"":
            j = i + 1
            while code[j] != c:
                j += 2 if code[j] == "\\" else 1
            lit = code[i:j + 1]
            val = json.loads('"' + lit[1:-1].replace('\\' + c, c).replace('"', '\\"') + '"') if c == "'" else json.loads(lit)
            prev = code[:i].rstrip()[-1:] if code[:i].rstrip() else ""
            nxt = code[j + 1:].lstrip()[:1]
            is_key = prev in "{," and nxt == ":"
            if not is_key and human(val):
                add_str(val, where)
                out.append("T(" + lit + ")")
            else:
                out.append(lit)
            i = j + 1; continue
        if c == "`":
            j, depth = i + 1, 0
            while True:
                if code[j] == "\\":
                    j += 2; continue
                if depth == 0 and code[j] == "`":
                    break
                if code.startswith("${", j):
                    depth += 1; j += 2; continue
                if depth and code[j] == "}":
                    depth -= 1
                j += 1
            tpl = code[i:j + 1]
            stat = re.sub(r"\$\{[^}]*\}", " ", tpl)
            if re.search(r"[A-Za-zÁÉÍÓÚáéíóúñÑ]{4,}", stat) and not re.search(r"[a-z-]+:\s", stat):
                found_tpl.append(tpl)
            out.append(tpl); i = j + 1; continue
        out.append(c); i += 1
    return "".join(out), found_tpl


CSSY = re.compile(r"(^|[;{\s])-?(position|display|width|height|margin|padding|border|background|color|font|transform|opacity|transition|animation|top|left|right|bottom|inset|flex|grid|gap|z-index|box-shadow|filter|overflow|cursor|pointer-events|mask|clip|align|justify|letter-spacing|line-height|text-|white-space|object|aspect|min-|max-|webkit|stroke|fill|backdrop|place-|outline|visibility|content|container)[a-z-]*\s*:|\d px\b|\dpx\b|rgba?\(|gradient\(|\burl\(|^#|^\[|\ddeg\b|cubic-bezier")


EXTRA_HUMAN = {"promotoras", "/ mes"}


def human(s):
    if s in EXTRA_HUMAN:
        return True
    if not LETTER.search(s):
        return False
    if re.fullmatch(r"[a-z0-9_$.\-]+", s):
        return False  # ids, keys, poses
    if s.startswith(("/", "#", "http", "mailto:", "tel:", ".", "cdn:", "M", "video", "[")) and (" " not in s or s.startswith(("M", "/", "http", "["))):
        if s.startswith("M") and re.match(r"M[\d. ]", s):
            return False
        if not s.startswith("M"):
            return False
    if CSSY.search(s):
        return False
    if s in ("Inter Tight", "Playfair Display"):
        return False
    return True


# ---------------------------------------------------------------- per file
IMPORTS = {"Character": ("./Character", "Character"), "Chat": ("../StudioChat", "StudioChat"), "Langs": ("../StudioLangs", "StudioLangs"), "Hotel360": ("../StudioHotel360", "StudioHotel360")}
SPECIAL_HREF = {"Precios.dc.html": "P.prices", "Faq.dc.html": "P.faq", "Main.dc.html": "P.home", "PG_DEMO": "P.demo"}


def site_patch(key, html):
    """Site-only changes: real chat, real 3D demo, locale links, language switcher."""
    rep = lambda a, b: html.replace(a, b) if a in html else (_ for _ in ()).throw(SystemExit(f"[{key}] patch anchor missing: {a[:60]}"))
    if key in ("Main", "Mobile"):
        html = rep('[aria-label="Abrir chat con RJ"]', '[data-chatbtn]')
        html = rep(' aria-label="Abrir chat con RJ"', ' data-chatbtn="1" aria-label="Abrir chat con RJ"')
        pad = "16px" if key == "Main" else "14px"
        a = html.index(f'<div style="padding: {pad}; display: flex; flex-direction: column; gap: 10px">')
        b = html.index("</aside>", a)
        html = html[:a] + '<dc-import name="Chat" compact="' + ("0" if key == "Main" else "1") + '"></dc-import>\n    ' + html[b:]
        # the real 3D demo instead of its screenshot
        a = html.index("<sc-if value=\"{{ demoOpen }}\"")
        i = html.index('<img src="/_blob/25ba6e7801627caa97c180ed93b69d2a"', a)
        j = html.index("</p>", i) + 4
        fr = '<iframe src="{src}" title="{t}" allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #f2f0ec"></iframe>'
        # the apartment demo or the hotel 360 tour, whichever card opened the overlay
        html = html[:i] + '<sc-if value="{{ demoHouse }}">' + fr.format(src="PG_DEMO", t="Maqueta 3D interactiva") + '</sc-if><sc-if value="{{ demoHotel }}"><dc-import name="Hotel360"></dc-import></sc-if>' + html[j:]
    # language menu in the header slot (the prototype keeps the slot empty)
    a = html.index('class="ej-langslot"')
    b = html.index(">", a) + 1
    c = html.index("</details>", b) + len("</details>")
    size = "sm" if key == "Mobile" else "md"
    html = html[:b] + f'<dc-import name="Langs" size="{size}"></dc-import>' + html[c:]
    return html


def compile_file(key, fname):
    html = open(os.path.join(SRC, fname), encoding="utf-8").read()
    if key != "Character":
        html = site_patch(key, html)
    a, b = html.index("<x-dc>") + 6, html.index("</x-dc>")
    body = html[a:b]
    helmet = ""
    hm = re.search(r"<helmet>(.*?)</helmet>", body, re.S)
    css = ""
    if hm:
        helmet = hm.group(1)
        body = body[:hm.start()] + body[hm.end():]
        css = "\n".join(re.findall(r"<style>(.*?)</style>", helmet, re.S))
    sm = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', html, re.S)
    script = sm.group(1).strip()
    g = Gen(key)
    tree = parse(body)
    jsx = "".join(g.node(c, set()) for c in tree.children)
    # logic class
    head = "class Component extends DCLogic {"
    assert script.startswith(head), key
    cls_body = script[len(head):]
    cls_body, tpls = wrap_js_strings(cls_body, key)
    for t in tpls:
        print(f"[{key}] template with words (check):", t[:140], file=sys.stderr)
    cls_body = blob(cls_body)
    raws = "\n".join(f"const H{i} = {{ __html: {json.dumps(h, ensure_ascii=False)} }};" for i, h in enumerate(g.raws))
    imports = "".join((f'import {{ {IMPORTS[c][1]} as {c} }} from "{IMPORTS[c][0]}";\n' if IMPORTS[c][1] != c else f'import {{ {c} }} from "{IMPORTS[c][0]}";\n') for c in sorted(g.imports))
    tsx = f"""// @ts-nocheck
/* Generated by scripts/dc2tsx.py from design/studio/{fname}. Do not edit by hand. */
import {{ Fragment }} from "react";
import {{ DCLogic, useDC, sx, txt, av, type Tr }} from "../dc";
{imports}
export const {key}Css = {json.dumps(css, ensure_ascii=False)};

{raws}

const cache = new Map<Tr, any>();
function logicFor(T: Tr) {{
  let C = cache.get(T);
  if (!C) {{
    C = class extends DCLogic {{{cls_body};
    cache.set(T, C);
  }}
  return C;
}}

export function {key}(props: any) {{
  const T: Tr = props.T;
  const P = props.P;
  const V = useDC(logicFor(T), props);
  return (<>{jsx}</>);
}}
"""
    open(os.path.join(OUT, f"{key}.tsx"), "w", encoding="utf-8").write(tsx)
    print(key, "ok", len(tsx), file=sys.stderr)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for k, f in FILES.items():
        compile_file(k, f)
    json.dump(STRINGS, open(os.path.join(SRC, "strings.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    import shutil, glob
    for f in glob.glob(os.path.join(SRC, "i18n.*.json")):
        shutil.copy(f, os.path.join(ROOT, "src", "components", "studio", "i18n", os.path.basename(f).replace("i18n.", "")))
    print(len(STRINGS), "strings", file=sys.stderr)
