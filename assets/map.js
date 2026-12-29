// The map of Singapore under "Our Collaborations": a small block model drawn on a canvas in the
// same coloured-pencil style as the other drawings. The pins are ordinary buttons laid over it.
//
// It moves like the real thing would. Drag to twist it, let go, and it swings back as a damped
// torsion spring; the pins are springy rods that quiver as it accelerates. Nothing runs while it is still.
(() => {
    const map = document.getElementById('map');
    const stage = map.querySelector('.map__stage');
    const canvas = map.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    /* ---------- The model, in kilometres from the middle of the island ---------- */

    const CENTRE = [103.846, 1.347];
    const place = ([lon, lat]) => [(lon - CENTRE[0]) * 111.3, (lat - CENTRE[1]) * 111.3];

    // A rough outline drawn for this page: longitude and latitude, less 103 and 1, in thousandths.
    const OUTLINES = [
        // Pulau Ubin, Tekong
        '930,424 945,425 965,418 988,416 990,408 970,404 958,401 945,410',
        '1012,417 1021,426 1036,427 1060,431 1078,418 1084,405 1078,390 1052,379 1039,391 1029,404 1015,409',
        // Main island, clockwise from the west coast
        `636,345 650,375 664,400 674,422 692,434 720,450 738,443 752,438 768,447 790,461 806,470 826,468
         845,458 855,444 862,430 878,430 898,418 913,419 928,404 942,388 960,382 982,391 1000,386 1010,370
         1030,360 1027,340 1022,318 1000,313 970,315 935,305 900,296 880,283 862,270 850,264 830,267 805,268
         790,271 778,285 762,294 740,301 710,306 685,304 668,298 655,306 643,311 646,295 641,275 627,258
         618,244 609,255 614,275 622,300 628,325`,
        // Jurong Island, Sentosa
        '662,270 690,287 712,290 730,281 735,270 715,262 698,255 688,240 675,228 668,245',
        '809,258 825,256 845,252 838,243 825,243',
    ];
    const SEA = [[-30, 8], [-25, 16.5], [-9, 19.5], [8, 18.4], [22, 17.6], [30.5, 11], [31.5, -3], [26, -13.5], [11, -18], [-7, -17], [-22, -18.2], [-30.5, -9]];

    const LAND = 2.5;       // how thick the island is
    const SOIL = 0.66;      // the share of that which is soil, under the turf
    const PAPER = 0.55;     // how thick the sea is
    const STEM = 6.2;
    const TILT = 0.68;      // viewing angle above the horizon once it has tipped over, in radians
    const REST = -0.05;     // the way it faces when left alone
    const MAX_TWIST = 0.72;
    const BLEED = 120;      // spare canvas above and below the stage, so nothing is cut off mid-swing

    const COLOUR = {
        sea: '#cddff4', seaEdge: '#a0c4e8', shadow: '#adc9e9', ripple: '#8fb2dc',
        turf: '#a9cf62', turfLight: '#c5e085', turfDark: '#82b440', turfSide: '#6f9f37', turfShade: '#7fae41',
        soilLight: [246, 160, 78], soilDark: [190, 88, 28],
        ink: '#4a2f28', steel: '#cfdae3',
    };

    // The same "random" pencil strokes on every visit.
    let seed = 7;
    const random = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    };
    const between = (a, b) => a + (b - a) * random();

    const smooth = (points, steps = 5) => points.flatMap((p1, i) => {
        const [p0, p2, p3] = [-1, 1, 2].map((d) => points[(i + d + points.length) % points.length]);
        return Array.from({ length: steps }, (_, k) => {
            const t = k / steps;
            return [0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t
                + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t
                + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t * t * t) + between(-0.05, 0.05));
        });
    });
    const trace = (points) => {
        const path = new Path2D();
        points.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
        path.closePath();
        return path;
    };

    const islands = OUTLINES.map((text) => {
        const points = smooth(text.trim().split(/\s+/).map((pair) => {
            const [lon, lat] = pair.split(',').map(Number);
            return place([103 + lon / 1000, 1 + lat / 1000]);
        }));
        const count = points.length;

        // Each stretch of cliff is shaded by the way it faces, with the light from the south-west.
        const walls = points.map((a, i) => {
            const b = points[(i + 1) % count];
            const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
            const normal = [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
            const light = Math.max(0, Math.min(1, 0.5 - 0.62 * normal[0] - 0.18 * normal[1]));
            const soil = COLOUR.soilDark.map((c, k) => c + (COLOUR.soilLight[k] - c) * light);
            const towards = (tone, amount) => `rgb(${soil.map((c, k) => Math.round(c + (tone[k] - c) * amount))})`;
            return { a, b, normal, soil: towards(soil, 0), light: towards([255, 224, 170], 0.42), dark: towards([128, 48, 14], 0.34), strokes: [] };
        });
        // Pencil strokes run along the cliff, like the grain on the spinning top.
        for (let n = Math.round(count / 2.6); n--;) {
            const start = Math.floor(random() * count);
            const stroke = { z: between(0.06, SOIL - 0.06), tone: random() < 0.5 ? 'dark' : 'light', width: between(0.1, 0.24) };
            for (let k = Math.floor(between(4, 20)); k--;) walls[(start + k) % count].strokes.push(stroke);
        }

        // Longer strokes across the turf.
        const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
        const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
        const hatch = { light: new Path2D(), dark: new Path2D() };
        for (let n = Math.round((x1 - x0) * (y1 - y0) / 3.6); n--;) {
            const [x, y, l] = [between(x0 - 2, x1), between(y0 - 1, y1), between(1.6, 6.5)];
            const path = random() < 0.56 ? hatch.light : hatch.dark;
            path.moveTo(x, y);
            path.quadraticCurveTo(x + l / 2, y + l * 0.17 + between(-0.12, 0.12), x + l, y + l * 0.26);
        }
        return {
            walls, hatch, shape: trace(points),
            sketch: trace(points.map(([x, y]) => [x + between(-0.13, 0.13), y + between(-0.13, 0.13)])),
        };
    });
    const mainland = islands[2];
    const seaShape = trace(SEA);

    const pins = [...map.querySelectorAll('.pin')].map((button) => ({
        button,
        label: button.querySelector('.pin__label'),
        at: place([Number(button.dataset.lon), Number(button.dataset.lat)]),
        drop: 1, fall: 0,           // height still to fall (1 is the start), and its speed
        bend: 0, bendSpeed: 0,      // sideways lean of the tip, in stem lengths
        lift: 0, liftSpeed: 0,      // grows a little when chosen
        lastX: null, lastSpeed: 0,
    })).sort((a, b) => a.at[0] - b.at[0]);

    /* ---------- State ---------- */

    const view = { width: 0, height: 0, ratio: 1, scale: 1, radius: 10 };
    let twist = REST, spin = 0, raise = 0, clock = 0;
    let entered = false, drag = null, active = null, frame = 0, before = 0;

    const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3 * (1 + 3 * t));

    const settle = () => {
        [twist, spin, raise, clock] = [REST, 0, 1, 99];
        pins.forEach((pin) => Object.assign(pin, { drop: 0, fall: 0, bend: 0, bendSpeed: 0, lift: pin === active ? 1 : 0, liftSpeed: 0, lastX: null }));
    };

    /* ---------- Drawing ---------- */

    // Looking down at the plane z kilometres up: where a point lands on the canvas.
    const camera = () => {
        const tilt = Math.PI / 2 + (TILT - Math.PI / 2) * raise;
        const scale = view.scale * (0.74 + 0.26 * raise);
        const [c, s, down, up] = [Math.cos(twist), Math.sin(twist), Math.sin(tilt), Math.cos(tilt)];
        const [ox, oy] = [view.width / 2, view.height - view.scale * 12 - 20];
        return {
            scale, up,
            to: (x, y, z) => [ox + scale * (x * c - y * s), oy - scale * ((x * s + y * c) * down + z * up)],
            plane: (z) => [scale * c, -scale * s * down, -scale * s, -scale * c * down, ox, oy - scale * z * up],
            facing: ([nx, ny]) => nx * s + ny * c < 0,
        };
    };

    const onPlane = (matrix, paint) => {
        ctx.save();
        ctx.transform(...matrix);
        paint();
        ctx.restore();
    };
    const ink = (shape, matrix, width, alpha = 1) => {
        const path = new Path2D();
        path.addPath(shape, new DOMMatrix(matrix));
        ctx.globalAlpha = alpha;
        ctx.lineWidth = width;
        ctx.strokeStyle = COLOUR.ink;
        ctx.stroke(path);
        ctx.globalAlpha = 1;
    };
    const line = (from, to) => {
        ctx.beginPath();
        ctx.moveTo(...from);
        ctx.lineTo(...to);
        ctx.stroke();
    };
    const quad = (colour, ...corners) => {
        ctx.beginPath();
        corners.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = colour;
        ctx.lineWidth = 0.7;
        ctx.fill();
        ctx.stroke();   // hides the hairline between neighbours
    };

    const drawSea = (cam) => {
        SEA.forEach((a, i) => {
            const b = SEA[(i + 1) % SEA.length];
            quad(COLOUR.seaEdge, cam.to(...a, 0), cam.to(...b, 0), cam.to(...b, -PAPER), cam.to(...a, -PAPER));
        });
        onPlane(cam.plane(0), () => {
            ctx.fillStyle = COLOUR.sea;
            ctx.fill(seaShape);
            ctx.clip(seaShape);
            // Ripples spread from the coast as the island comes up.
            [[3.5, 0.45], [1.9, 0.9]].forEach(([distance, strength]) => {
                const reach = distance * raise;
                [[reach + 0.13, COLOUR.ripple, strength * raise], [reach - 0.13, COLOUR.sea, 1]].forEach(([r, colour, alpha]) => {
                    if (r <= 0) return;
                    ctx.globalAlpha = alpha;
                    ctx.strokeStyle = colour;
                    ctx.lineWidth = r * 2;
                    islands.forEach((island) => ctx.stroke(island.shape));
                });
            });
            ctx.globalAlpha = 1;
            ctx.translate(LAND * 0.5 * raise, LAND * 0.34 * raise);
            ctx.fillStyle = COLOUR.shadow;
            islands.forEach((island) => ctx.fill(island.shape));
        });
    };

    const drawIsland = (island, cam) => {
        const top = LAND * raise, turf = top * SOIL;
        const depth = (w) => cam.to(w.a[0] + w.b[0], w.a[1] + w.b[1], 0)[1];
        const count = island.walls.length;
        if (raise > 0.01) {
            island.walls
                .map((wall, i) => ({ wall, i, y: depth(wall) }))
                .filter(({ wall }) => cam.facing(wall.normal))
                .sort((p, q) => p.y - q.y)
                .forEach(({ wall, i }) => {
                    const { a, b } = wall;
                    const [a0, b0, a1, b1] = [cam.to(...a, 0), cam.to(...b, 0), cam.to(...a, turf), cam.to(...b, turf)];
                    quad(wall.soil, a0, b0, b1, a1);
                    wall.strokes.forEach((stroke) => {
                        ctx.strokeStyle = wall[stroke.tone];
                        ctx.lineWidth = stroke.width * cam.scale * raise * 0.8;
                        line(cam.to(...a, top * stroke.z), cam.to(...b, top * stroke.z));
                    });
                    quad(COLOUR.turfSide, a1, b1, cam.to(...b, top), cam.to(...a, top));
                    ctx.strokeStyle = COLOUR.ink;
                    ctx.lineWidth = view.ink * 0.55;
                    line(a1, b1);
                    ctx.lineWidth = view.ink;
                    line(a0, b0);
                    // The corner where the cliff turns out of sight.
                    if (!cam.facing(island.walls[(i + count - 1) % count].normal)) line(a0, cam.to(...a, top));
                    if (!cam.facing(island.walls[(i + 1) % count].normal)) line(b0, cam.to(...b, top));
                });
        }
        const plane = cam.plane(top);
        onPlane(plane, () => {
            ctx.fillStyle = COLOUR.turf;
            ctx.fill(island.shape);
            ctx.clip(island.shape);
            ctx.lineWidth = 0.3;
            ctx.globalAlpha = 0.6;
            ctx.strokeStyle = COLOUR.turfLight;
            ctx.stroke(island.hatch.light);
            ctx.globalAlpha = 0.42;
            ctx.strokeStyle = COLOUR.turfDark;
            ctx.stroke(island.hatch.dark);
        });
        ink(island.shape, plane, view.ink);
        ink(island.sketch, plane, view.ink * 0.45, 0.6);
    };

    // The ball on each pin, drawn once: red pencil following the curve, as on the apple.
    const drawBall = () => {
        const size = 96, r = 42, ball = document.createElement('canvas');
        ball.width = ball.height = size;
        const c = ball.getContext('2d');
        c.translate(size / 2, size / 2);
        c.lineCap = 'round';
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fillStyle = '#e4502f';
        c.fill();
        c.save();
        c.clip();
        for (let n = 0; n < 80; n++) {
            const u = between(-1, 1), t = between(-1.2, 0.5), l = between(0.4, 1.1);
            c.beginPath();
            c.ellipse(0, 0, Math.abs(u) * r, r, 0, u > 0 ? t : Math.PI - t - l, u > 0 ? t + l : Math.PI - t);
            c.strokeStyle = u > 0.55 ? '#a92419' : u > 0.1 ? '#cf3c25' : u > -0.35 ? '#ee6a42' : '#f79468';
            c.globalAlpha = 0.32;
            c.lineWidth = between(1.5, 4);
            c.stroke();
        }
        c.restore();
        c.beginPath();
        c.arc(0, 0, r * 0.66, Math.PI * 1.02, Math.PI * 1.3);
        c.strokeStyle = '#ffd3bd';
        c.lineWidth = 7.5;
        c.stroke();
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.strokeStyle = COLOUR.ink;
        c.lineWidth = 5;
        c.stroke();
        return ball;
    };
    const ball = drawBall();

    const drawPins = (cam) => {
        const top = LAND * raise;
        const placed = pins.map((pin) => ({ pin, foot: cam.to(...pin.at, top) })).sort((p, q) => p.foot[1] - q.foot[1]);

        placed.forEach(({ pin }) => {
            const near = 1 - pin.drop;
            if (near <= 0) return;
            const [x, y] = pin.at, h = STEM * 0.62;
            onPlane(cam.plane(top), () => {
                ctx.clip(mainland.shape);
                ctx.globalAlpha = near * near * 0.85;
                ctx.strokeStyle = ctx.fillStyle = COLOUR.turfShade;
                ctx.lineWidth = 0.32;
                line([x, y], [x + h * 0.5, y + h * 0.34]);
                ctx.beginPath();
                ctx.arc(x + h * 0.5, y + h * 0.34, 0.88, 0, Math.PI * 2);
                ctx.fill();
            });
        });

        placed.forEach(({ pin, foot }, order) => {
            const stem = view.stem * (1 + 0.16 * pin.lift);
            const lean = Math.max(-0.7, Math.min(0.7, pin.bend));
            const base = [foot[0], foot[1] - pin.drop * view.height * 0.25];
            const tip = [base[0] + stem * Math.sin(lean), base[1] - stem * Math.cos(lean)];
            const alpha = Math.min(1, (1 - pin.drop) * 5);
            const r = view.radius * (1 + 0.2 * pin.lift);

            ctx.globalAlpha = alpha;
            [[view.ink * 2.1, COLOUR.ink], [view.ink * 0.9, COLOUR.steel]].forEach(([width, colour]) => {
                ctx.lineWidth = width;
                ctx.strokeStyle = colour;
                ctx.beginPath();
                ctx.moveTo(...base);
                ctx.quadraticCurveTo(base[0], base[1] - stem * 0.6, ...tip);
                ctx.stroke();
            });
            const half = r * 48 / 42;
            ctx.drawImage(ball, tip[0] - half, tip[1] - half, half * 2, half * 2);
            ctx.globalAlpha = 1;

            pin.button.style.transform = `translate(${tip[0].toFixed(1)}px, ${tip[1].toFixed(1)}px)`;
            pin.button.style.zIndex = pin === active ? 9 : order;
            // Keep the label on the page when its pin is near the edge.
            const room = view.width / 2 - 8 - pin.labelWidth / 2;
            const middle = Math.max(-room, Math.min(room, tip[0] - view.width / 2)) + view.width / 2;
            pin.label.style.setProperty('--nudge', `${(middle - tip[0]).toFixed(1)}px`);
            pin.label.style.setProperty('--clear', `${(r + 9).toFixed(1)}px`);
        });
    };

    const draw = () => {
        ctx.setTransform(view.ratio, 0, 0, view.ratio, 0, BLEED * view.ratio);
        ctx.clearRect(0, -BLEED, view.width, view.height + BLEED * 2);
        ctx.lineCap = ctx.lineJoin = 'round';
        const cam = camera();
        drawSea(cam);
        islands.forEach((island) => drawIsland(island, cam));
        drawPins(cam);
    };

    /* ---------- Movement ---------- */

    const step = (dt) => {
        clock += dt;
        raise = ease((clock - 0.25) / 1.5);

        const spun = spin;
        if (drag) {
            // Harder to turn the further it is twisted, so it never goes past MAX_TWIST.
            const want = REST + MAX_TWIST * Math.tanh((drag.from + drag.by) / MAX_TWIST);
            spin = (want - twist) * 22;
        } else {
            spin += (-13.5 * (twist - REST) - 1.35 * spin) * dt;
        }
        twist += spin * dt;

        const [c, s] = [Math.cos(twist), Math.sin(twist)];
        let moving = clock < 3.2 || Boolean(drag) || Math.abs(spin) > 0.002 || Math.abs(twist - REST) > 0.0008;
        pins.forEach((pin, i) => {
            if (clock > 1.35 + i * 0.17 && pin.drop > 0) {
                pin.fall += 9 * dt;
                pin.drop = Math.max(0, pin.drop - pin.fall * dt);
                if (!pin.drop) pin.bendSpeed += (i % 2 ? -1 : 1) * 5.2;    // it lands and twangs
            }
            // How hard the ground jerks the foot of the pin sideways.
            const push = ((spin - spun) / dt) * (-pin.at[0] * s - pin.at[1] * c) - spin * spin * (pin.at[0] * c - pin.at[1] * s);
            pin.bendSpeed += (-420 * pin.bend - 4.6 * pin.bendSpeed - Math.max(-90, Math.min(90, push * 0.55))) * dt;
            pin.bend += pin.bendSpeed * dt;
            pin.liftSpeed += (260 * ((pin === active ? 1 : 0) - pin.lift) - 17 * pin.liftSpeed) * dt;
            pin.lift += pin.liftSpeed * dt;
            moving ||= pin.drop > 0 || Math.abs(pin.bendSpeed) > 0.02 || Math.abs(pin.liftSpeed) > 0.02 || Math.abs(pin.bend) > 0.002;
        });
        return moving;
    };

    const tick = (now) => {
        let left = Math.min(0.05, (now - before) / 1000);
        before = now;
        let moving = true;
        for (; left > 0; left -= 1 / 240) moving = step(Math.min(left, 1 / 240));
        draw();
        frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
        if (!entered) return;
        if (reduced.matches) {
            settle();
            if (drag) twist = REST + MAX_TWIST * Math.tanh((drag.from + drag.by) / MAX_TWIST);
            draw();
        } else if (!frame) {
            before = performance.now();
            frame = requestAnimationFrame(tick);
        }
    };

    /* ---------- Choosing a pin: hover, tap or keyboard ---------- */

    const choose = (pin) => {
        if (pin === active) return;
        active?.button.classList.remove('is-active');
        active = pin;
        if (pin) {
            pin.button.classList.add('is-active');
            pin.bendSpeed += 2.6;
        }
        wake();
    };
    pins.forEach((pin) => {
        const { button } = pin;
        let wasActive = false;
        button.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !drag) choose(pin); });
        button.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && active === pin) choose(null); });
        button.addEventListener('pointerdown', () => { wasActive = active === pin; });
        button.addEventListener('focus', () => choose(pin));
        button.addEventListener('blur', () => { if (active === pin) choose(null); });
        button.addEventListener('click', (e) => choose(e.pointerType === 'touch' && wasActive ? null : pin));
    });
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.pin')) choose(null); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') choose(null); });

    /* ---------- Twisting ---------- */

    stage.addEventListener('pointerdown', (e) => {
        if (e.button || !e.isPrimary || !entered) return;
        drag = { id: e.pointerId, x: e.clientX, from: Math.atanh(Math.max(-0.99, Math.min(0.99, (twist - REST) / MAX_TWIST))) * MAX_TWIST, by: 0 };
        stage.classList.add('is-held');
        wake();
    });
    addEventListener('pointermove', (e) => {
        if (e.pointerId !== drag?.id) return;
        drag.by = (e.clientX - drag.x) / view.width * 2.6;
        wake();
    });
    ['pointerup', 'pointercancel'].forEach((type) => addEventListener(type, (e) => {
        if (e.pointerId !== drag?.id) return;
        drag = null;
        stage.classList.remove('is-held');
        wake();
    }));

    /* ---------- Size, and starting when it is first seen ---------- */

    const measure = () => {
        const { width, height } = stage.getBoundingClientRect();
        const small = width < 640;
        Object.assign(view, { width, height, ratio: Math.min(devicePixelRatio || 1, 2), scale: width / (small ? 63 : 74) });
        view.ink = Math.max(1.3, Math.min(2.2, view.scale * 0.15));
        view.radius = Math.max(7.5, view.scale * 0.92);
        view.stem = Math.max(32, view.scale * STEM * Math.cos(TILT));
        canvas.style.top = `${-BLEED}px`;
        canvas.style.height = `${height + BLEED * 2}px`;
        canvas.width = Math.round(width * view.ratio);
        canvas.height = Math.round((height + BLEED * 2) * view.ratio);
        pins.forEach((pin) => { pin.labelWidth = pin.label.offsetWidth; });
        if (reduced.matches) { entered = true; settle(); }
        draw();
    };

    map.hidden = false;
    measure();
    new ResizeObserver(measure).observe(stage);
    document.fonts?.ready.then(measure);
    reduced.addEventListener('change', () => { entered = true; settle(); draw(); });

    new IntersectionObserver((entries, observer) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (entered) return;
        entered = true;
        twist = REST - 0.42;
        wake();
    }, { threshold: 0.45 }).observe(stage);
})();
