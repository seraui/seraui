"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface LightCurtainTextProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** The text. It wraps like normal text, and `\n` starts a new line. */
  children: string;
  /** The two colors of the light. Any CSS color, including variables. */
  colors?: [string, string];
  /** Higher is faster. */
  speed?: number;
  /** How far the rays rise over the letters. 0 keeps the light inside them. */
  rays?: number;
  /** Width of one slat, as a part of the font size. */
  slat?: number;
  /** Open the curtain under the pointer. */
  interactive?: boolean;
}

const DEFAULT_COLORS: [string, string] = ["#8c52ff", "#2a7cff"];

/** Longest ray at `rays={1}`, how far a slat slides up, and the room at the sides and below, in em. */
const REACH = 0.72;
const LIFT = 0.14;
const SIDE = 0.16;
const BELOW = 0.24;

const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float em, time, slatWidth, rays;
uniform vec3 ink, from, to, pointer;
uniform sampler2D text;

// How much letter there is at a point. Points are measured down from the top left.
float letter(vec2 p) { return texture2D(text, vec2(p.x, size.y - p.y) / size).a; }
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  float id = floor(p.x / slatWidth);
  float x = (id + .5) * slatWidth;
  float random = hash(id);
  vec2 c = vec2(x, p.y) / em;

  // Where the light is: two slow waves of different length, so the pattern hardly repeats.
  float sway = sin(c.y * 1.3 + time * .5) * .3;
  float light = .5 + .36 * sin(c.x * 1.9 + sway - time * .8) + .2 * sin(c.x * .8 - c.y * .5 + time * .45);
  light = smoothstep(.45, 1., light);
  vec2 away = abs(c - pointer.xy / em);
  light = max(light, pointer.z * (1. - smoothstep(.05, .6, away.x)) * (1. - smoothstep(.5, 1.1, away.y)));

  // A slat fills its column at rest, so the letters are solid. In the light it is a thin line.
  float halfWidth = slatWidth * mix(.56, .31, light);
  float slat = light < .01 ? 1. : 1. - smoothstep(halfWidth - .6, halfWidth + .6, abs(p.x - x));
  float lift = em * light * (.03 + .11 * random) * (.75 + .25 * sin(time * 1.3 + random * 6.28));
  float body = letter(vec2(p.x, p.y + lift)) * slat;

  float ray = 0.;
  if (rays > 0. && light > .02 && slat > 0. && body < .99) {
    // Step down to the first stroke, then halve the last step a few times so the fade is smooth.
    float reach = em * rays * light * (.22 + .5 * hash(id + 7.));
    float miss = 0., hit = 2.;
    for (int i = 1; i <= 10; i++) {
      float k = float(i) / 10.;
      if (letter(vec2(x, p.y + lift + reach * k)) > .5) { hit = k; break; }
      miss = k;
    }
    if (hit <= 1.) {
      for (int i = 0; i < 5; i++) {
        float k = (miss + hit) * .5;
        if (letter(vec2(x, p.y + lift + reach * k)) > .5) hit = k; else miss = k;
      }
      // Under another stroke, as inside an "o", rays are dim so the letter keeps its shape.
      float roof = 0.;
      for (int i = 1; i <= 5; i++) roof = max(roof, letter(vec2(x, p.y + lift - em * .08 * float(i))));
      ray = (1. - hit) * (1. - hit) * (1. - .72 * roof) * slat * light * .66;
    }
  }

  vec3 glow = mix(from, to, .5 + .5 * sin(c.x * 1.5 - time * .3 + random * .9));
  vec3 color = mix(ink, glow, smoothstep(0., .45, light));
  float rest = ray * (1. - body);
  gl_FragColor = vec4(color * body + glow * rest, body + rest);
}`;

type RGB = [number, number, number];

/** Any color the browser understands, as numbers from 0 to 1. */
function toRGB(ctx: CanvasRenderingContext2D, color: string): RGB {
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  return program;
}

/** Draws the words exactly where the browser put them. */
function drawWords(ctx: CanvasRenderingContext2D, words: Iterable<HTMLElement>, origin: DOMRect) {
  for (const word of words) {
    const node = word.firstChild;
    const baseline = word.lastElementChild?.getBoundingClientRect().bottom;
    if (!(node instanceof Text) || baseline === undefined) continue;
    const y = baseline - origin.top;
    if ("letterSpacing" in ctx) {
      ctx.fillText(word.innerText, word.getBoundingClientRect().left - origin.left, y);
      continue;
    }
    // Older browsers cannot space letters on a canvas, so place them one by one.
    const range = document.createRange();
    const shown = word.innerText;
    for (let i = 0; i < node.length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      (ctx as CanvasRenderingContext2D).fillText(shown[i] ?? "", range.getBoundingClientRect().left - origin.left, y);
    }
  }
}

/**
 * Text that parts into fine slats of light as an aurora passes through it, then settles back to solid.
 * The real text stays in the page. Without WebGL it is simply shown as it is.
 */
function LightCurtainText({
  children,
  colors = DEFAULT_COLORS,
  speed = 1,
  rays = 1,
  slat = 0.0435,
  interactive = true,
  className,
  ...props
}: LightCurtainTextProps) {
  const rootRef = React.useRef<HTMLSpanElement>(null);
  const textRef = React.useRef<HTMLSpanElement>(null);
  const [from, to] = colors;

  React.useEffect(() => {
    const root = rootRef.current;
    const text = textRef.current;
    if (!root || !text) return;

    // Made here and not in the markup: a canvas cannot get a new WebGL context after losing one.
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", { antialias: false });
    const mask = document.createElement("canvas");
    const maskCtx = mask.getContext("2d");
    const swatch = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const program = gl && createProgram(gl);
    if (!gl || !program || !maskCtx || !swatch) return;

    const above = REACH * rays + LIFT;
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "pointer-events-none absolute max-w-none forced-colors:hidden";
    Object.assign(canvas.style, {
      left: `${-SIDE}em`,
      top: `${-above}em`,
      width: `calc(100% + ${SIDE * 2}em)`,
      height: `calc(100% + ${above + BELOW}em)`,
    });
    root.append(canvas);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const at = {
      size: uniform("size"),
      em: uniform("em"),
      time: uniform("time"),
      slatWidth: uniform("slatWidth"),
      rays: uniform("rays"),
      ink: uniform("ink"),
      from: uniform("from"),
      to: uniform("to"),
      pointer: uniform("pointer"),
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, on: 0, goal: 0 };
    let scale = 1;
    let ready = false;
    let visible = false;
    let frame = 0;
    let last = 0;
    let time = 3;
    let shownInk = "";

    // The ink is the text color of the page, so it follows the theme.
    const paintColors = () => {
      const color = getComputedStyle(root).color;
      if (color === shownInk) return;
      shownInk = color;
      const ink = toRGB(swatch, color);
      const lightInk = (ink[0] + ink[1] + ink[2]) / 3 > 0.5;
      const resolve = (value: string): RGB => {
        canvas.style.color = value;
        const rgb = toRGB(swatch, getComputedStyle(canvas).color);
        // Light text means a dark page, where the same color needs a little more light.
        return lightInk ? (rgb.map((v) => v + (1 - v) * 0.2) as RGB) : rgb;
      };
      gl.uniform3fv(at.ink, ink);
      gl.uniform3fv(at.from, resolve(from));
      gl.uniform3fv(at.to, resolve(to));
    };

    const draw = () => {
      if (!ready) return;
      paintColors();
      gl.uniform1f(at.time, time);
      gl.uniform3f(at.pointer, pointer.x * scale, pointer.y * scale, pointer.on);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const measure = () => {
      const box = canvas.getBoundingClientRect();
      const style = getComputedStyle(text);
      const fontSize = parseFloat(style.fontSize);
      scale = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(box.width * scale);
      const height = Math.round(box.height * scale);
      if (!width || !height || gl.isContextLost()) return;
      canvas.width = mask.width = width;
      canvas.height = mask.height = height;

      maskCtx.scale(scale, scale);
      maskCtx.font = `${style.fontStyle} ${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
      maskCtx.textAlign = "left";
      if ("letterSpacing" in maskCtx) maskCtx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      drawWords(maskCtx, text.querySelectorAll<HTMLElement>("[data-word]"), box);

      gl.viewport(0, 0, width, height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
      gl.uniform2f(at.size, width, height);
      gl.uniform1f(at.em, fontSize * scale);
      // Slats under 3 pixels would only look like noise.
      gl.uniform1f(at.slatWidth, Math.max(slat * fontSize, 3) * scale);
      gl.uniform1f(at.rays, rays);

      ready = true;
      draw();
      // Hide the page's own letters, not their color: the color is still read above.
      text.style.setProperty("-webkit-text-fill-color", "transparent");
    };

    const tick = (now: number) => {
      const passed = Math.min(now - last, 50);
      last = now;
      time += (passed / 1000) * speed;
      pointer.on += (pointer.goal - pointer.on) * (1 - Math.exp(-passed / 180));
      draw();
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!visible || reduced.matches) return draw();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      pointer.goal = 1;
    };
    const onLeave = () => {
      pointer.goal = 0;
    };
    const onLost = () => {
      cancelAnimationFrame(frame);
      ready = false;
      canvas.remove();
      text.style.removeProperty("-webkit-text-fill-color");
    };

    const resize = new ResizeObserver(measure);
    resize.observe(root);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    seen.observe(root);
    // A still picture must also follow a theme change.
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true });
    let mounted = true;
    document.fonts?.ready.then(() => mounted && measure());
    reduced.addEventListener("change", run);
    canvas.addEventListener("webglcontextlost", onLost);
    if (interactive) {
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);
    }

    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      reduced.removeEventListener("change", run);
      canvas.removeEventListener("webglcontextlost", onLost);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      canvas.remove();
      text.style.removeProperty("-webkit-text-fill-color");
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [children, from, to, speed, rays, slat, interactive]);

  return (
    <span ref={rootRef} data-slot="light-curtain-text" className={cn("relative inline-block", className)} {...props}>
      <span ref={textRef}>
        {children.split("\n").map((line, l) => (
          <React.Fragment key={l}>
            {l > 0 && <br />}
            {line.split(/\s+/).filter(Boolean).map((word, w) => (
              <React.Fragment key={w}>
                {w > 0 && " "}
                <span data-word className="whitespace-nowrap">
                  {word}
                  {/* An empty inline block sits on the baseline, which is where a canvas draws from. */}
                  <i aria-hidden="true" className="inline-block size-0" />
                </span>
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}

export { LightCurtainText };
export default LightCurtainText;
