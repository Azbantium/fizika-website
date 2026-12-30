// The Newton's cradle on the Our Team page. However many balls are dropped at one end, the same number
// swing out at the other. With three, the middle ball belongs to both ends and never stops.
// Without this script the page shows the first ball held up.
(() => {
    const cradle = document.getElementById('cradle');
    const buttons = [...cradle.querySelectorAll('button')];

    const LENGTH = 209.5;   // from the bars to the middle of a ball, in the drawing's units
    const RADIUS = 25;
    const REST = 262;       // height of the middle of a resting ball
    const SWING = 0.33;     // furthest swing, in radians
    const PERIOD = 1.7;     // seconds for a full there-and-back
    const LIFT = 0.4;       // seconds to pick up a new number of balls

    // Where each ball rests, and where its strings meet the far and near bars.
    const PLACES = [[199, 231, 182.5], [249.5, 281, 232], [299.5, 331, 283], [349.5, 382, 333], [399.5, 432, 384]];
    const balls = [...cradle.querySelectorAll('.cradle__ball')].map((ball, i) => {
        const [rest, far, near] = PLACES[i];
        const [farString, nearString] = ball.querySelectorAll('path');
        const picture = ball.querySelector('image');
        return (angle) => {
            const [s, c] = [Math.sin(angle), Math.cos(angle)];
            const [x, y] = [rest + LENGTH * s, REST - LENGTH * (1 - c)];
            const knot = `${(x - RADIUS * s).toFixed(2)} ${(y - RADIUS * c).toFixed(2)}`;
            picture.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
            farString.setAttribute('d', `M${far} 46L${knot}`);
            nearString.setAttribute('d', `M${near} 60L${knot}`);
        };
    });

    let count = 1, clock = 0, last = 0, frame = 0;
    let angles = [], from = [];     // each ball's angle now, and when the last lift began

    // One smooth swing, shared: the left balls take its negative half and the right balls its positive half.
    const swing = (time) => {
        const angle = -SWING * Math.cos(time * 2 * Math.PI / PERIOD);
        return balls.map((_, i) => (angle < 0 ? i < count : i >= balls.length - count) ? angle : 0);
    };
    const draw = (next) => {
        angles = next;
        balls.forEach((place, i) => place(angles[i]));
    };

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const step = (now) => {
        clock += Math.min(0.05, (now - last) / 1000);
        last = now;
        if (clock < 0) {            // still lifting
            const t = 1 + clock / LIFT, ease = t * t * (3 - 2 * t);
            draw(swing(0).map((to, i) => from[i] + (to - from[i]) * ease));
        } else draw(swing(clock));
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
        count = Number(button.dataset.balls);
        if (still.matches) return draw(swing(0));
        from = angles;
        clock = -LIFT;
    }));
    cradle.querySelector('.cradle__count').hidden = false;
    draw(swing(0));
    new IntersectionObserver(([entry]) => run(entry.isIntersecting)).observe(cradle);
})();
