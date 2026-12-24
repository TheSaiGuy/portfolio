import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LiquidMetalButton } from '../shaders/liquid-metal-button/LiquidMetalButton';
import GradientText from './GradientText';
import LineSidebar from './LineSidebar';
import reportPdf from '../assets/AE4610_A04_C_Final_Report.pdf';
import fig1Calibration from '../assets/project5/fig1-calibration.png';
import fig3RootLocus from '../assets/project5/fig3-root-locus.png';
import fig4Bode from '../assets/project5/fig4-bode.png';
import fig6SimulinkSim from '../assets/project5/fig6-simulink-sim.png';
import fig9SimStep from '../assets/project5/fig9-sim-step.png';
import fig10Apparatus from '../assets/project5/fig10-apparatus.png';
import fig11CadExploded from '../assets/project5/fig11-cad-exploded.png';
import fig12Wiring from '../assets/project5/fig12-wiring.png';
import fig13SimulinkHw from '../assets/project5/fig13-simulink-hw.png';
import fig14HwStep from '../assets/project5/fig14-hw-step.png';
import './Project5Page.css';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'modeling', label: 'Modeling' },
  { id: 'controller', label: 'Controller' },
  { id: 'simulation', label: 'Simulation' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'results', label: 'Results' }
];

const CALIBRATION_DATA = [
  { angle: '-45°', lux: '1490.4' },
  { angle: '-30°', lux: '1199.2' },
  { angle: '-15°', lux: '733.3' },
  { angle: '0°', lux: '168.8' },
  { angle: '15°', lux: '-457.7' },
  { angle: '30°', lux: '-1005.8' },
  { angle: '45°', lux: '-1356.7' }
];

const TUNING_ITERATIONS = [
  {
    name: 'Iteration 1',
    gains: (
      <>
        K<sub>p</sub> = 0.10, K<sub>i</sub> = 0.05, K<sub>d</sub> = 0
      </>
    ),
    tr: '0.0061 s',
    ts: 'NaN',
    po: '160.28%',
    status: 'fail',
    note: 'Excessive oscillation & overshoot'
  },
  {
    name: 'Iteration 2',
    gains: (
      <>
        K<sub>p</sub> = 0.04, K<sub>i</sub> = 0.05, K<sub>d</sub> = 0.0001
      </>
    ),
    tr: '0.0150 s',
    ts: '3.823 s',
    po: '6.45%',
    status: 'partial',
    note: 'Damped oscillation, settling > 2 s'
  },
  {
    name: 'Iteration 3 (Final)',
    gains: (
      <>
        K<sub>p</sub> = 0.04, K<sub>i</sub> = 0.10, K<sub>d</sub> = 0.0001
      </>
    ),
    tr: '0.0151 s',
    ts: '1.892 s',
    po: '6.08%',
    status: 'pass',
    note: 'Meets all 3 design specs'
  }
];

const BOM_ITEMS = [
  ['Arduino Uno Rev3 SMD', '5V USB power, I²C master & PWM control'],
  ['2× Adafruit BH1750 Light Sensors', '5V, 50 Hz sampling, I²C (0x23 & 0x5C)'],
  ['MG996R Metal Gear Servo Motor', '5V, 50 Hz PWM on pin D9'],
  ['4× AA Battery Pack', 'Dedicated 5V servo power (shared GND)'],
  ['White Beam Spotlight', '240V, 8° beam, 5 W light source'],
  ['Wood Plank & Wheel', '36 × 3.5 × 1.5 in. plank, 63.89 mm wheel'],
  ['3D-Printed Pivot & Scale', 'PLA hub, separator, sensor plate, fork & pointers'],
  ['Bearing Balls', '32 stainless steel balls (⅛ in. diameter)']
];

const Figure = ({ src, alt, caption, onZoom }) => (
  <figure className="p5-figure" onClick={() => onZoom({ src, alt, caption })}>
    <div className="p5-figure__frame">
      <img src={src} alt={alt} loading="lazy" />
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
);

const Project5Page = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const lockRef = useRef(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (Date.now() < lockRef.current) return;
      let current = 0;
      SECTIONS.forEach((sec, idx) => {
        const el = document.getElementById(`p5-${sec.id}`);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = idx;
        }
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = SECTIONS.length - 1;
      }
      setActiveIndex(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSidebarClick = idx => {
    const sec = SECTIONS[idx];
    if (!sec) return;
    setActiveIndex(idx);
    lockRef.current = Date.now() + 800;
    document.getElementById(`p5-${sec.id}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="p5-page">
      <div className="p5-home-btn">
        <LiquidMetalButton variant="pill" text="Home" onClick={() => navigate('/')} />
      </div>

      <aside className="p5-sidebar">
        <LineSidebar
          items={SECTIONS.map(s => s.label)}
          accentColor="#ebad0f"
          textColor="#c4c4c4"
          markerColor="#6c6c6c"
          showIndex={true}
          showMarker={true}
          proximityRadius={100}
          maxShift={24}
          falloff="smooth"
          markerLength={52}
          markerGap={0}
          tickScale={0.5}
          scaleTick={true}
          itemGap={18}
          fontSize={1.02}
          smoothing={100}
          activeIndex={activeIndex}
          onItemClick={handleSidebarClick}
        />
      </aside>

      <main className="p5-main">
        {/* Hero / Overview */}
        <section id="p5-overview" className="p5-section p5-hero">
          <GradientText
            colors={['#ebad0f', '#2b89cb', '#ffffff']}
            animationSpeed={4}
            showBorder={false}
            yoyo={true}
            className="p5-hero-gradient"
          >
            <h1 className="p5-title">Closed-Loop Angular Tracking with Dual Light Sensors</h1>
          </GradientText>
          <p className="p5-lead">
            Inspired by spacecraft optical links (NASA TBIRD) and photodiode Sun sensors, I designed and built a
            single-axis servo platform that tracks a moving spotlight using differential illuminance from two
            BH1750 light sensors sampled over I²C by an Arduino Uno.
          </p>

          <div className="p5-actions">
            <a
              href="https://youtube.com/shorts/-M92z7xRS3c"
              target="_blank"
              rel="noopener noreferrer"
              className="p5-btn p5-btn--primary"
            >
              Watch Demo Video ↗
            </a>
            <a
              href={reportPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="p5-btn p5-btn--secondary"
            >
              Open Full Report (PDF) ↗
            </a>
          </div>

          <div className="p5-kpis">
            <div className="p5-kpi">
              <span className="p5-kpi__value">≤ 0.561 s</span>
              <span className="p5-kpi__label">Rise Time</span>
              <span className="p5-kpi__req">Target &lt; 1.0 s</span>
            </div>
            <div className="p5-kpi">
              <span className="p5-kpi__value">≤ 0.872 s</span>
              <span className="p5-kpi__label">Settling Time</span>
              <span className="p5-kpi__req">Target &lt; 2.0 s</span>
            </div>
            <div className="p5-kpi">
              <span className="p5-kpi__value">≤ 0.697%</span>
              <span className="p5-kpi__label">Overshoot</span>
              <span className="p5-kpi__req">Target &lt; 10%</span>
            </div>
            <div className="p5-kpi">
              <span className="p5-kpi__value">15° Step</span>
              <span className="p5-kpi__label">Validation Test</span>
              <span className="p5-kpi__req">~460 lx equivalent</span>
            </div>
          </div>

          <Figure
            src={fig10Apparatus}
            alt="Closed-loop light tracking test apparatus"
            caption="Fig. 10 — Assembled test rig: 36 in. spotlight plank on a 32-ball bearing pivot with independent MG996R servo-driven dual-sensor plate."
            onZoom={setLightbox}
          />
        </section>

        {/* System Modeling */}
        <section id="p5-modeling" className="p5-section">
          <p className="p5-section-eyebrow">02 · SYSTEM DYNAMICS &amp; IDENTIFICATION</p>
          <h2 className="p5-section-title">Plant Modeling &amp; Sensor Calibration</h2>
          <p className="p5-body">
            The tracker minimizes differential illuminance{' '}
            <code>
              ΔL = L<sub>L</sub> − L<sub>R</sub>
            </code>{' '}
            across two symmetrically mounted BH1750 sensors. Modeling the sealed MG996R servomotor as a first-order lag
            with time constant <code>τ = 0.025 s</code> cascaded with a linearized optical gain{' '}
            <code>
              K<sub>L</sub>
            </code>{' '}
            yields a Type 0 plant with a single stable pole at <code>s = −40 s⁻¹</code>. Adding a parallel PID
            controller elevates the open-loop system to Type 1, eliminating steady-state error to a constant angular
            step.
          </p>

          <div className="p5-equations">
            <div className="p5-eq-card">
              <span className="p5-eq-label">Open-Loop Plant</span>
              <span className="p5-eq-math">
                G<sub>p</sub>(s) = K<sub>L</sub> / (τs + 1) = 39.69 / (0.025s + 1)
              </span>
            </div>
            <div className="p5-eq-card">
              <span className="p5-eq-label">Parallel PID Controller</span>
              <span className="p5-eq-math">
                C(s) = K<sub>p</sub> + K<sub>i</sub> / s + K<sub>d</sub> · s
              </span>
            </div>
          </div>

          <div className="p5-two-col">
            <div className="p5-card">
              <h3>Sensor Calibration (Table 1)</h3>
              <p className="p5-muted">
                Measured lux differential with the sensor plate fixed at seven incident light angles. Linear slope
                gives experimental optical gain{' '}
                <strong>
                  K<sub>L</sub> = 39.69 lx/°
                </strong>
                .
              </p>
              <table className="p5-table">
                <thead>
                  <tr>
                    <th>
                      Light Angle θ<sub>L</sub>
                    </th>
                    <th>Measured ΔL (lx)</th>
                  </tr>
                </thead>
                <tbody>
                  {CALIBRATION_DATA.map(row => (
                    <tr key={row.angle}>
                      <td>{row.angle}</td>
                      <td>{row.lux}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Figure
              src={fig1Calibration}
              alt="Sensor calibration curve of lux error vs angle"
              caption={
                <>
                  Fig. 1 — Measured differential illuminance ΔL vs. incident light angle θ<sub>L</sub> used to identify
                  K<sub>L</sub> = 39.69 lx/°.
                </>
              }
              onZoom={setLightbox}
            />
          </div>
        </section>

        {/* Controller Design */}
        <section id="p5-controller" className="p5-section">
          <p className="p5-section-eyebrow">03 · CONTROLLER DESIGN</p>
          <h2 className="p5-section-title">Stability &amp; Loop Architecture</h2>
          <p className="p5-body">
            I initially selected a proportional-integral (PI) controller to achieve fast rise time and zero
            steady-state error, but oscillations near steady state prevented it from meeting the 2 s settling time
            requirement. Introducing a small derivative gain (
            <code>
              K<sub>d</sub> = 0.0001
            </code>
            ) dampened oscillations without amplifying sensor noise. Control System Designer plots confirm
            left-half-plane poles, infinite gain margin, and a <strong>133° phase margin</strong> at 49.5 rad/s.
          </p>

          <div className="p5-two-col">
            <Figure
              src={fig3RootLocus}
              alt="Root locus plot for tuned PID controller"
              caption={
                <>
                  Fig. 3 — Root Locus for simulated PID + plant (K<sub>p</sub> = 0.04, K<sub>i</sub> = 0.10, K
                  <sub>d</sub> = 0.0001). All poles lie in the LHP.
                </>
              }
              onZoom={setLightbox}
            />
            <Figure
              src={fig4Bode}
              alt="Bode plot for open-loop transfer function"
              caption="Fig. 4 — Bode plot showing infinite gain margin and 133° phase margin at 49.5 rad/s."
              onZoom={setLightbox}
            />
          </div>

          <Figure
            src={fig6SimulinkSim}
            alt="Closed-loop Simulink PID diagram"
            caption="Fig. 6 — Closed-loop Simulink simulation model with parallel PID gains, [0°, 180°] servo saturation, and 15° step input (457.5 lx)."
            onZoom={setLightbox}
          />
        </section>

        {/* Simulation */}
        <section id="p5-simulation" className="p5-section">
          <p className="p5-section-eyebrow">04 · SIMULATION &amp; TUNING</p>
          <h2 className="p5-section-title">Iterative PID Tuning in Simulink</h2>
          <p className="p5-body">
            Using a 15° equivalent step disturbance (<code>ΔL = 457.5 lx</code>), I tuned the simulated parallel PID
            gains across three iterations in Simulink and evaluated each step response with MATLAB{' '}
            <code>stepinfo()</code>.
          </p>

          <div className="p5-card p5-table-wrap">
            <table className="p5-table">
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Gains</th>
                  <th>
                    t<sub>r</sub>
                  </th>
                  <th>
                    t<sub>s</sub>
                  </th>
                  <th>Overshoot</th>
                  <th>Outcome</th>
                </tr>
              </thead>
              <tbody>
                {TUNING_ITERATIONS.map(it => (
                  <tr key={it.name}>
                    <td>
                      <strong>{it.name}</strong>
                    </td>
                    <td>
                      <code>{it.gains}</code>
                    </td>
                    <td>{it.tr}</td>
                    <td>{it.ts}</td>
                    <td>{it.po}</td>
                    <td>
                      <span className={`p5-badge p5-badge--${it.status}`}>{it.note}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Figure
            src={fig9SimStep}
            alt="Iteration 3 simulated step response plot"
            caption={
              <>
                Fig. 9 — Final simulated step response (Iteration 3: K<sub>p</sub> = 0.04, K<sub>i</sub> = 0.10, K
                <sub>d</sub> = 0.0001) meeting all specifications.
              </>
            }
            onZoom={setLightbox}
          />
        </section>

        {/* Hardware */}
        <section id="p5-hardware" className="p5-section">
          <p className="p5-section-eyebrow">05 · HARDWARE IMPLEMENTATION</p>
          <h2 className="p5-section-title">Mechanical Rig, Wiring &amp; Deployment</h2>
          <p className="p5-body">
            The pivot separates load paths so the MG996R servo only rotates the lightweight dual-sensor plate while a
            32-ball steel bearing hub and outer support wheel carry the 36 in. spotlight plank. The Arduino Uno polls
            both BH1750 sensors over a shared I²C bus (<code>A4/SDA</code>, <code>A5/SCL</code>) using distinct
            addresses (<code>0x23</code> and <code>0x5C</code>) and commands the servo on pin <code>D9</code> from a
            dedicated 5V battery pack with shared ground.
          </p>

          <div className="p5-two-col">
            <Figure
              src={fig11CadExploded}
              alt="Exploded SolidWorks CAD of pivot and servo actuation system"
              caption="Fig. 11 — Exploded SolidWorks CAD showing the dual-load-path bearing hub, 32 steel balls, servo mount, and fixed angle scale."
              onZoom={setLightbox}
            />
            <div className="p5-card">
              <h3>Hardware Components (Table 3)</h3>
              <table className="p5-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Key Specs</th>
                  </tr>
                </thead>
                <tbody>
                  {BOM_ITEMS.map(([name, spec]) => (
                    <tr key={name}>
                      <td>
                        <strong>{name}</strong>
                      </td>
                      <td>{spec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Figure
            src={fig12Wiring}
            alt="Arduino Uno wiring schematic for dual BH1750 sensors and MG996R servo"
            caption="Fig. 12 — Wiring schematic: shared I²C bus on A4/A5 (0x23 & 0x5C), 10 kΩ pull-up resistor, PWM command on D9, and isolated servo battery supply."
            onZoom={setLightbox}
          />

          <Figure
            src={fig13SimulinkHw}
            alt="Final Simulink model deployed to Arduino Uno"
            caption="Fig. 13 — Hardware-deployed discrete Simulink model reading dual I²C sensors and outputting closed-loop PID servo commands on pin D9."
            onZoom={setLightbox}
          />
        </section>

        {/* Results */}
        <section id="p5-results" className="p5-section">
          <p className="p5-section-eyebrow">06 · EVALUATION &amp; CONCLUSION</p>
          <h2 className="p5-section-title">Hardware vs. Simulation Results</h2>
          <p className="p5-body">
            Real-world sensor noise required manual gain retuning on the Arduino Uno — lowering{' '}
            <code>
              K<sub>p</sub>
            </code>{' '}
            from <code>0.040</code> to <code>0.0215</code> and raising{' '}
            <code>
              K<sub>i</sub>
            </code>{' '}
            from <code>0.100</code> to <code>0.145</code> while holding{' '}
            <code>
              K<sub>d</sub> = 0.0001
            </code>
            . On the 15° physical step test, the peak initial error reached approximately <code>−680 lx</code> (vs.{' '}
            <code>−460 lx</code> simulated) before smoothly settling back to balanced illumination, beating all three
            performance requirements by wide margins.
          </p>

          <div className="p5-two-col">
            <div className="p5-card">
              <h3>Final PID Gains (Table 4)</h3>
              <table className="p5-table">
                <thead>
                  <tr>
                    <th>Implementation</th>
                    <th>
                      K<sub className="p5-sub-lower">p</sub>
                    </th>
                    <th>
                      K<sub className="p5-sub-lower">i</sub>
                    </th>
                    <th>
                      K<sub className="p5-sub-lower">d</sub>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Simulation</td>
                    <td>0.040</td>
                    <td>0.100</td>
                    <td>0.0001</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Arduino Hardware</strong>
                    </td>
                    <td>
                      <strong>0.0215</strong>
                    </td>
                    <td>
                      <strong>0.145</strong>
                    </td>
                    <td>
                      <strong>0.0001</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p5-card">
              <h3>15° Step Performance (Table 5)</h3>
              <table className="p5-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Requirement</th>
                    <th>Hardware</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Rise Time</td>
                    <td>&lt; 1 s</td>
                    <td>
                      <strong className="p5-pass">≤ 0.561 s</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Settling Time</td>
                    <td>&lt; 2 s</td>
                    <td>
                      <strong className="p5-pass">≤ 0.872 s</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Overshoot</td>
                    <td>&lt; 10%</td>
                    <td>
                      <strong className="p5-pass">≤ 0.697%</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <Figure
            src={fig14HwStep}
            alt="Physical vs simulated step response for 15 degree input"
            caption="Fig. 14 — Physical vs. simulated sensor error response to a 15° change in spotlight angle."
            onZoom={setLightbox}
          />

          <div className="p5-card p5-future-card">
            <h3>Future Extensions</h3>
            <p>
              Next steps include adding a low-light threshold check so the tracker automatically enters search or
              standby mode when the light source shuts off, extending the rig to multi-DOF tracking, and replacing
              manual plank rotation with an automated actuator for more repeatable step inputs.
            </p>
          </div>
        </section>
      </main>

      {lightbox && (
        <div
          className="p5-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded figure view"
          onClick={() => setLightbox(null)}
        >
          <div className="p5-lightbox__inner" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="p5-lightbox__close"
              onClick={() => setLightbox(null)}
              aria-label="Close figure preview"
            >
              ×
            </button>
            <img src={lightbox.src} alt={lightbox.alt} />
            <p>{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Project5Page;
