import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content";

/**
 * Hotel 360° tour and 3D floor plan, shown inside the studio page (no jump to another site).
 * Panoramas and the plan are Preston Gris work, used with their permission; files live in
 * public/studio/media/hotel360/.
 */
const BASE = "/studio/media/hotel360/";

type Room = { file: string; yaw: number; name: Record<Locale, string> };
const ROOMS: Room[] = [
  {
    file: "02.webp",
    yaw: -62,
    name: { es: "Salón", en: "Lounge", de: "Lounge", fr: "Salon", it: "Salotto", ru: "Гостиная" },
  },
  {
    file: "40.webp",
    yaw: 0,
    name: {
      es: "Habitación doble",
      en: "Double room",
      de: "Doppelzimmer",
      fr: "Chambre double",
      it: "Camera doppia",
      ru: "Двухместный номер",
    },
  },
  {
    file: "16.webp",
    yaw: 0,
    name: {
      es: "Habitación con literas",
      en: "Bunk room",
      de: "Zimmer mit Etagenbetten",
      fr: "Chambre à lits superposés",
      it: "Camera con letti a castello",
      ru: "Номер с двухъярусными кроватями",
    },
  },
  {
    file: "19.webp",
    yaw: 60,
    name: {
      es: "Recepción",
      en: "Reception",
      de: "Rezeption",
      fr: "Réception",
      it: "Reception",
      ru: "Ресепшен",
    },
  },
  {
    file: "10.webp",
    yaw: 0,
    name: {
      es: "Zona común",
      en: "Common area",
      de: "Gemeinschaftsbereich",
      fr: "Espace commun",
      it: "Zona comune",
      ru: "Общая зона",
    },
  },
  {
    file: "08.webp",
    yaw: 0,
    name: { es: "Duchas", en: "Showers", de: "Duschen", fr: "Douches", it: "Docce", ru: "Душевые" },
  },
];

const TXT: Record<Locale, { plan: string; drag: string; cap: string; planCap: string }> = {
  es: {
    plan: "Plano 3D",
    drag: "↔ Arrastra para mirar alrededor",
    cap: "Fotos 360° de un hostal en València.",
    planCap: "Maqueta 3D del edificio: planta baja y planta 1ª.",
  },
  en: {
    plan: "3D plan",
    drag: "↔ Drag to look around",
    cap: "360° photos of a hostel in València.",
    planCap: "3D model of the building: ground floor and first floor.",
  },
  de: {
    plan: "3D-Grundriss",
    drag: "↔ Ziehen, um sich umzusehen",
    cap: "360°-Fotos eines Hostels in València.",
    planCap: "3D-Modell des Gebäudes: Erdgeschoss und 1. Stock.",
  },
  fr: {
    plan: "Plan 3D",
    drag: "↔ Faites glisser pour regarder autour",
    cap: "Photos 360° d'une auberge à València.",
    planCap: "Maquette 3D du bâtiment : rez-de-chaussée et 1er étage.",
  },
  it: {
    plan: "Pianta 3D",
    drag: "↔ Trascina per guardarti intorno",
    cap: "Foto 360° di un ostello a València.",
    planCap: "Plastico 3D dell'edificio: piano terra e primo piano.",
  },
  ru: {
    plan: "3D-план",
    drag: "↔ Потяните, чтобы осмотреться",
    cap: "360°-фото хостела в Валенсии.",
    planCap: "3D-макет здания: первый и второй этажи.",
  },
};

const VS = "attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}";
const FS = `precision highp float;varying vec2 v;uniform sampler2D t;uniform float yaw,pit,f,asp;
void main(){vec3 d=normalize(vec3(v.x*asp*f,v.y*f,1.));float c=cos(pit),s=sin(pit);
d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
float lon=atan(d.x,d.z)+yaw,lat=asin(clamp(d.y,-1.,1.));
gl_FragColor=texture2D(t,vec2(fract(lon/6.2831853+.5),.5-lat/3.1415927));}`;

function Pano({ src, yaw0 }: { src: string; yaw0: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl");
    if (!gl) {
      setFallback(true);
      return;
    }
    const sh = (type: number, code: string) => {
      const o = gl.createShader(type)!;
      gl.shaderSource(o, code);
      gl.compileShader(o);
      return o;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = {
      yaw: gl.getUniformLocation(pr, "yaw"),
      pit: gl.getUniformLocation(pr, "pit"),
      f: gl.getUniformLocation(pr, "f"),
      asp: gl.getUniformLocation(pr, "asp"),
    };
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const st = {
      yaw: (yaw0 * Math.PI) / 180,
      pit: 0,
      fov: 90,
      ready: false,
      auto: true,
      drag: null as null | { x: number; y: number },
      raf: 0,
    };
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;

    const draw = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr),
        h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform1f(U.yaw, st.yaw);
      gl.uniform1f(U.pit, st.pit);
      gl.uniform1f(U.f, Math.tan((st.fov * Math.PI) / 360));
      gl.uniform1f(U.asp, w / Math.max(1, h));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      if (dead) return;
      if (st.ready) {
        if (st.auto && !calm) st.yaw += 0.0012;
        draw();
      }
      st.raf = requestAnimationFrame(loop);
    };

    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (dead) return;
      const max = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
      let source: TexImageSource = img;
      if (img.naturalWidth > max) {
        const c = document.createElement("canvas");
        c.width = max;
        c.height = Math.round((img.naturalHeight * max) / img.naturalWidth);
        c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
        source = c;
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      st.ready = true;
      setLoading(false);
    };
    img.onerror = () => !dead && setFallback(true);
    img.src = src;
    st.raf = requestAnimationFrame(loop);

    const down = (e: PointerEvent) => {
      st.auto = false;
      st.drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!st.drag) return;
      const k = (st.fov / 90) * (2.2 / Math.max(300, canvas.clientWidth));
      st.yaw -= (e.clientX - st.drag.x) * k;
      st.pit = Math.max(-1.3, Math.min(1.3, st.pit + (e.clientY - st.drag.y) * k));
      st.drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => (st.drag = null);
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      st.auto = false;
      st.fov = Math.max(45, Math.min(110, st.fov + e.deltaY * 0.05));
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("wheel", wheel, { passive: false });
    return () => {
      dead = true;
      cancelAnimationFrame(st.raf);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("wheel", wheel);
      gl.deleteTexture(tex);
      gl.deleteProgram(pr);
    };
  }, [src, yaw0]);

  if (fallback)
    return (
      <img
        src={src}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    );
  return (
    <>
      <canvas
        ref={ref}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
          cursor: "grab",
          touchAction: "none",
        }}
      />
      {loading ? (
        <span
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 34,
            height: 34,
            margin: "-17px 0 0 -17px",
            borderRadius: "50%",
            border: "3px solid #ffffff55",
            borderTopColor: "#fff",
            animation: "h360spin 0.9s linear infinite",
          }}
        />
      ) : null}
    </>
  );
}

export function StudioHotel360({ P }: { P: { locale: Locale } }) {
  const l = P.locale;
  const t = TXT[l];
  const [i, setI] = useState(0); // 0..5 rooms, 6 = 3D plan
  const plan = i === ROOMS.length;
  const room = ROOMS[Math.min(i, ROOMS.length - 1)]!;
  const tab = (on: boolean) => ({
    flex: "none" as const,
    padding: "9px 14px",
    borderRadius: 3,
    border: on ? "1px solid #8a5a2b" : "1px solid #00000026",
    background: on ? "linear-gradient(160deg, #b07a43, #8a5a2b 50%, #5e3a1b)" : "#fff",
    color: on ? "#fbf3e4" : "#16181d",
    font: "600 14px 'Inter Tight', sans-serif",
    cursor: "pointer",
    whiteSpace: "nowrap" as const,
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        background: "#fff",
      }}
    >
      <style>{"@keyframes h360spin{to{transform:rotate(360deg)}}"}</style>
      <div
        style={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          background: plan ? "#f2f0ec" : "#111",
        }}
      >
        {plan ? (
          <img
            src={`${BASE}maqueta.jpg`}
            alt={t.planCap}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        ) : (
          <>
            <Pano key={room.file} src={BASE + room.file} yaw0={room.yaw} />
            <span
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                padding: "6px 10px",
                borderRadius: 3,
                background: "#ffffffe6",
                color: "#16181d",
                font: "600 13px 'Inter Tight', sans-serif",
                pointerEvents: "none",
              }}
            >
              {room.name[l]}
            </span>
            <span
              style={{
                position: "absolute",
                left: "50%",
                bottom: 12,
                transform: "translateX(-50%)",
                padding: "6px 12px",
                borderRadius: 3,
                background: "#000000a0",
                color: "#fff",
                font: "500 13px 'Inter Tight', sans-serif",
                pointerEvents: "none",
                whiteSpace: "nowrap",
              }}
            >
              {t.drag}
            </span>
          </>
        )}
      </div>
      <div
        style={{
          display: "flex",
          gap: 6,
          padding: "10px 12px",
          overflowX: "auto",
          borderTop: "1px solid #0000001a",
        }}
      >
        {ROOMS.map((r, k) => (
          <button
            key={r.file}
            type="button"
            aria-pressed={k === i}
            onClick={() => setI(k)}
            style={tab(k === i)}
          >
            {r.name[l]}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={plan}
          onClick={() => setI(ROOMS.length)}
          style={tab(plan)}
        >
          {t.plan}
        </button>
      </div>
      <p
        style={{
          margin: 0,
          padding: "0 12px 10px",
          font: "400 12.5px 'Inter Tight', sans-serif",
          color: "#5d6068",
        }}
      >
        {plan ? t.planCap : t.cap}
      </p>
    </div>
  );
}
