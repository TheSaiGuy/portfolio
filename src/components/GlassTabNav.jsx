import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react';
import GlassSurface from './GlassSurface';
import './GlassTabNav.css';

const PAD = 6;
const GLIDE = { stiffness: 460, damping: 36 };
const LIFT = { stiffness: 630, damping: 44 };
const STRETCH = { stiffness: 176, damping: 17 };
const GROW = 22;

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const holdPointer = (event, onMove, onDrop) => {
  const node = event.currentTarget;
  const drop = last => {
    node.removeEventListener('pointermove', onMove);
    node.removeEventListener('pointerup', drop);
    node.removeEventListener('pointercancel', drop);
    onDrop?.(last);
  };
  node.setPointerCapture(event.pointerId);
  node.addEventListener('pointermove', onMove);
  node.addEventListener('pointerup', drop);
  node.addEventListener('pointercancel', drop);
};

const TabLabels = ({ tabs, tabWidth, activeIndex, scale = 1 }) =>
  tabs.map((tab, i) => (
    <motion.span
      key={tab.id}
      className="glass-tab-nav__tab"
      role="tab"
      aria-label={tab.label}
      aria-selected={i === activeIndex}
      style={{ width: tabWidth, scale }}
    >
      {tab.label}
    </motion.span>
  ));

const GlassTabNav = ({ tabs, activeId, onSelect }) => {
  const lastIndex = tabs.length - 1;
  const activeIndex = Math.max(
    0,
    tabs.findIndex(tab => tab.id === activeId)
  );

  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const small = viewportWidth < 460;
  const height = small ? 56 : 64;
  const tabWidth = Math.min(124, Math.floor((viewportWidth - 32 - PAD * 2) / tabs.length));
  const rowWidth = tabWidth * tabs.length;
  const barWidth = rowWidth + PAD * 2;

  const rowRef = useRef(null);
  const draggingRef = useRef(false);
  const settleTimerRef = useRef(null);

  const at = useSpring(activeIndex, GLIDE);
  const lift = useSpring(0, LIFT);
  const spot = useMotionValue(activeIndex);

  const magnify = useTransform(lift, v => 1 + v * 0.16);
  const lensOpacity = useTransform(lift, v => clamp(v * 1.8));
  const pillColor = useTransform(
    lensOpacity,
    v => `color-mix(in srgb, var(--glass-tab-lifted) ${(v * 100).toFixed(1)}%, var(--glass-tab-resting))`
  );

  const speed = useVelocity(at);
  const rush = useTransform(speed, v => Math.min(1, (Math.abs(v) * tabWidth) / 700));
  const stretch = useSpring(rush, STRETCH);

  const lens = useTransform([at, lift, stretch], ([x, l, s]) => {
    const past = x - Math.min(lastIndex, Math.max(0, x));
    const w = (tabWidth + l * GROW) * (1 + s * l * 0.16) - Math.abs(past) * tabWidth * 0.45;
    const h = (height - PAD * 2 + l * GROW) * (1 - s * l * 0.16) + Math.abs(past) * tabWidth * 0.12;
    return {
      x: (x - past * 0.5 + 0.5) * tabWidth - w / 2,
      y: (height - h) / 2,
      w,
      h
    };
  });

  const lensX = useTransform(lens, ({ x }) => x);
  const lensY = useTransform(lens, ({ y }) => y);
  const lensWidth = useTransform(lens, ({ w }) => w);
  const lensHeight = useTransform(lens, ({ h }) => h);

  const inside = useTransform(
    lens,
    ({ x, y, w, h }) => `inset(${y}px ${rowWidth - x - w}px ${height - y - h}px ${x}px round ${h / 2}px)`
  );

  const outside = useTransform(lens, ({ x, y, w, h }) => {
    const r = h / 2;
    return `path(evenodd, "M-30 -30H${rowWidth + 30}V${height + 30}H-30ZM${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z")`;
  });

  const raise = () => {
    clearTimeout(settleTimerRef.current);
    lift.set(1);
  };

  const settle = (nextIndex, wait = 280, notify = true) => {
    at.set(nextIndex);
    if (notify && tabs[nextIndex]) {
      onSelect?.(tabs[nextIndex].id);
    }
    clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      lift.set(0);
    }, wait);
  };

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(settleTimerRef.current);
    };
  }, []);

  // Sync blob smoothly when active section changes via page scroll
  useEffect(() => {
    if (draggingRef.current) return;
    if (Math.abs(at.get() - activeIndex) > 0.05) {
      raise();
      settle(activeIndex, 340, false);
    } else {
      at.set(activeIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const onPointerDown = event => {
    if (event.button !== 0 || !rowRef.current) return;
    const { left } = rowRef.current.getBoundingClientRect();
    const nearest = () => Math.min(lastIndex, Math.max(0, Math.round(spot.get())));
    const move = ({ clientX }) => {
      const raw = (clientX - left) / tabWidth - 0.5;
      const held = Math.min(lastIndex, Math.max(0, raw));
      const elastic = held + ((raw - held) * 0.3) / (1 + Math.abs(raw - held) * 2.2);
      spot.set(elastic);
      at.set(elastic);
    };

    draggingRef.current = true;
    raise();
    move(event);
    holdPointer(event, move, () => {
      draggingRef.current = false;
      settle(nearest(), 280, true);
    });
  };

  const onKeyDown = event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (activeIndex + step + tabs.length) % tabs.length;
    raise();
    settle(next, 280, true);
  };

  return (
    <div className="glass-tab-nav-shell">
      <GlassSurface
        width={barWidth}
        height={height}
        borderRadius={height / 2}
        tint="auto"
        tintOpacity={0.7}
        frost={10}
        refraction={1}
        depth={20}
        zoom={1}
        dispersion={0}
        shine={1}
        lightAngle={315}
        shadow={0.5}
        saturation={1}
        brightness={1}
        elasticity={0.5}
        followPointer
      >
        <nav
          ref={rowRef}
          className="glass-tab-nav__row"
          role="tablist"
          aria-label="Sections"
          tabIndex={0}
          style={{ width: rowWidth }}
          onPointerDown={onPointerDown}
          onKeyDown={onKeyDown}
        >
          {/* Resting / stretched pill backdrop */}
          <motion.div
            className="glass-tab-nav__pill"
            style={{
              x: lensX,
              y: lensY,
              width: lensWidth,
              height: lensHeight,
              backgroundColor: pillColor
            }}
          />

          {/* Base crisp white tab labels outside the sliding lens */}
          <motion.div className="glass-tab-nav__layer" style={{ clipPath: outside }}>
            <TabLabels tabs={tabs} tabWidth={tabWidth} activeIndex={activeIndex} />
          </motion.div>

          {/* Magnified accent-tinted tab labels inside the sliding lens */}
          <motion.div
            className="glass-tab-nav__layer glass-tab-nav__layer--active"
            aria-hidden="true"
            style={{ clipPath: inside }}
          >
            <TabLabels tabs={tabs} tabWidth={tabWidth} activeIndex={activeIndex} scale={magnify} />
          </motion.div>

          {/* Real refracting liquid-glass blob lens that glides, stretches & bends text */}
          <motion.div
            className="glass-tab-nav__lens"
            aria-hidden="true"
            style={{
              x: lensX,
              y: lensY,
              width: lensWidth,
              height: lensHeight,
              opacity: lensOpacity
            }}
          >
            <GlassSurface
              cutout
              width="100%"
              height="100%"
              borderRadius={80}
              interactive={false}
              adaptive={false}
              intro={false}
              frost={0}
              tintOpacity={0}
              saturation={1.5}
              depth={14}
              refraction={0.75}
              dispersion={0.25}
              shine={1}
              lightAngle={315}
              shadow={0.5}
              zoom={1}
            >
              <span className="glass-tab-nav__shade" />
            </GlassSurface>
          </motion.div>
        </nav>
      </GlassSurface>
    </div>
  );
};

export default GlassTabNav;
