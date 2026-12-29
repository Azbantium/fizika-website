// The homopolar motor on the Workshops page. Each wire is a list of 3D points around the battery,
// turned a little every frame and drawn twice: the far half behind the battery, the near half in front.
// Without this script the page shows the square wire, standing still.
(() => {
    const motor = document.getElementById('motor');
    const paths = (side) => motor.querySelectorAll(`.motor__${side} path`);
    const back = paths('back'), front = paths('front');
    const buttons = [...motor.querySelectorAll('button')];

    const TILT = 0.2;       // how far we look down on the motor
    const TOP = 126;        // the battery's positive end, where every wire balances
    const SPEED = 3;        // radians per second

    // Points along a coil, from one angle to another, sinking from y0 to y1.
    const coil = (from, to, y0, y1, r = 47) => {
        const n = Math.ceil(Math.abs(to - from) * 7);
        return Array.from({ length: n + 1 }, (_, i) => {
            const a = from + (to - from) * i / n;
            return [r * Math.cos(a), y0 + (y1 - y0) * i / n, r * Math.sin(a)];
        });
    };
    const flat = (points) => points.map(([x, y]) => [x, y, 0]);
    const mirror = (points) => points.map(([x, y, z]) => [-x, y, -z]).reverse();

    // Cut each straight run into short pieces, so it can pass from front to back anywhere.
    const divide = (points) => points.flatMap((p, i) => {
        const q = points[i + 1];
        if (!q) return [p];
        const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / 6) || 1;
        return Array.from({ length: n }, (_, j) => p.map((v, k) => v + (q[k] - v) * j / n));
    });
    // A curve through the points (Catmull-Rom).
    const smooth = (points) => points.flatMap((p1, i) => {
        const p2 = points[i + 1];
        if (!p2) return [p1];
        const p0 = points[i - 1] || p1, p3 = points[i + 2] || p2;
        return [0, 0.2, 0.4, 0.6, 0.8].map((t) => p1.map((_, k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t
            + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t)));
    });

    const PI = Math.PI;
    const squareSide = [...flat([[0, TOP], [16, 84], [92, 84], [92, 362], [47, 362]]), ...coil(0, PI * 0.9, 362, 362)];
    const heartSide = [...smooth(flat([[0, TOP], [12, 84], [38, 56], [74, 50], [104, 74], [112, 118], [100, 180], [74, 250], [50, 318]])),
        ...coil(0, PI * 1.9, 330, 372)];
    const dancer = smooth([...flat([[-3, 62], [-14, 50], [-15, 32], [0, 20], [15, 32], [14, 50], [5, 62], [30, 64], [64, 58], [70, 66], [62, 73], [6, 76],
        [3, 100], [0, TOP], [-9, 108], [-26, 104], [-44, 122]]), ...coil(PI, PI * 11.4, 134, 372)]);
    const spring = smooth([...flat([[-34, 116], [-36, 84], [-26, 60], [-12, 76], [0, TOP], [12, 76], [27, 58], [42, 76]]), ...coil(0, PI * 12.9, 100, 372)]);

    const SHAPES = {
        square: divide([...mirror(squareSide), ...squareSide.slice(1)]),
        heart: [...mirror(heartSide), ...heartSide.slice(1)],
        // The figure's shoulders join up, then the rest is one wire.
        dancer: [...divide(flat([[5, 77], [-62, 73], [-70, 66], [-64, 58], [-3, 62]])), ...dancer],
        spring,
    };

    let wire = SHAPES.square, angle = 0.5, speed = 0, last = 0, frame = 0;

    const draw = () => {
        const c = Math.cos(angle), s = Math.sin(angle);
        const d = ['', ''];
        let side = -1, previous = '';
        for (const [x, y, z] of wire) {
            const depth = z * c - x * s;
            const point = `${(200 + x * c + z * s).toFixed(1)} ${(y + depth * TILT).toFixed(1)}`;
            const now = depth >= 0 ? 1 : 0;
            if (now !== side) d[now] += `M${previous || point}`;
            d[now] += `L${point}`;
            side = now;
            previous = point;
        }
        back.forEach((path) => path.setAttribute('d', d[0]));
        front.forEach((path) => path.setAttribute('d', d[1]));
    };

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const step = (time) => {
        const dt = Math.min(0.05, (time - last) / 1000);
        last = time;
        speed += (SPEED - speed) * dt * 1.2;
        angle += speed * dt;
        draw();
        frame = requestAnimationFrame(step);
    };
    const run = (on) => {
        cancelAnimationFrame(frame);
        if (!on || still.matches) return;
        last = performance.now();
        frame = requestAnimationFrame(step);
    };

    buttons.forEach((button) => button.addEventListener('click', () => {
        buttons.forEach((b) => b.setAttribute('aria-pressed', b === button));
        wire = SHAPES[button.dataset.wire];
        speed = 0;          // a new wire starts from rest
        draw();
    }));
    motor.querySelector('.motor__shapes').hidden = false;
    draw();
    new IntersectionObserver(([entry]) => run(entry.isIntersecting)).observe(motor);
})();
