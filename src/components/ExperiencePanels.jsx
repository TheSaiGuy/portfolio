import { useState } from 'react';
import logoRelativity from '../assets/logo-relativity-mark.svg';
import logoYjsp from '../assets/logo-yjsp.png';
import logoGt from '../assets/logo-gt.svg';
import bgRelativity from '../assets/bg-relativity.jpg';
import bgYjsp from '../assets/bg-yjsp.jpg';
import bgGt from '../assets/bg-gt.jpg';
import './ExperiencePanels.css';

const EXPERIENCES = [
  {
    id: 'relativity',
    label: 'Relativity Space',
    dates: 'May – Aug 2026',
    role: 'Mechanical Engineer Intern',
    logo: logoRelativity,
    logoAlt: 'Relativity Space logo',
    bg: bgRelativity,
    bgPosition: 'center center',
    highlights: [
      'Spearheaded cold spray additive manufacturing development and wrote a heat transfer simulation.',
      'Led design & CFD of an inert gas shroud that reduced oxygen pickup by 70%.',
      'Optimized cold spray nozzle geometry using Method of Characteristics and CFD.'
    ]
  },
  {
    id: 'yjsp',
    label: 'YJSP',
    dates: 'Aug 2023 – Present',
    role: 'Propulsion & Structures Engineer',
    logo: logoYjsp,
    logoAlt: 'Yellow Jacket Space Program logo',
    bg: bgYjsp,
    bgPosition: 'center center',
    highlights: [
      'Designing vehicle structures for Elytra, a student space-shot rocket.',
      'Built and tested a self-actuated launch lug mechanism and test rig.',
      'Engineered GSE pressurized nitrogen P&ID with vent, isolation, and check valves.'
    ]
  },
  {
    id: 'gt',
    label: 'Georgia Tech',
    dates: 'BS 2026 · MS 2027',
    role: 'BS/MS Aerospace Engineering',
    logo: logoGt,
    logoAlt: 'Georgia Tech logo',
    bg: bgGt,
    bgPosition: 'center 25%',
    highlights: [
      'Aerospace Robotics Lab — Lunar rover ROS2 control & neural-network EKF.',
      'GT Supersonics Club — 6DOF Simulink FDM, EKF & supersonic plug-nozzle CFD.',
      'Computational Combustion Lab — Exascale Python CFD solver (CuPy, mpi4py).'
    ]
  }
];

const ExperiencePanels = ({ onFlipBack }) => {
  const [selectedId, setSelectedId] = useState(null);
  const selected = EXPERIENCES.find(item => item.id === selectedId);

  const handleSelect = (e, id) => {
    e.stopPropagation();
    setSelectedId(prev => (prev === id ? null : id));
  };

  const handleClose = e => {
    e.stopPropagation();
    setSelectedId(null);
  };

  const handleFlipBack = e => {
    e.stopPropagation();
    setSelectedId(null);
    onFlipBack?.();
  };

  return (
    <div className="exp-panels" onClick={e => e.stopPropagation()}>
      {/* Default 3 vertical blurred strips matching reference layout */}
      <div className={`exp-strips${selected ? ' is-dimmed' : ''}`}>
        {EXPERIENCES.map(item => (
          <button
            key={item.id}
            type="button"
            className="exp-strip"
            onClick={e => handleSelect(e, item.id)}
            aria-label={`View ${item.label} summary`}
          >
            <img
              className="exp-strip__bg"
              src={item.bg}
              alt=""
              style={{ objectPosition: item.bgPosition }}
              draggable="false"
            />
            <span className="exp-strip__scrim" aria-hidden="true" />
            <span className="exp-strip__logo-badge">
              <img src={item.logo} alt={item.logoAlt} draggable="false" />
            </span>
            <span className="exp-strip__label">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Expanded summary overlay when a logo strip is clicked */}
      {selected && (
        <div className="exp-detail" role="region" aria-label={`${selected.label} details`}>
          <img
            className="exp-detail__bg"
            src={selected.bg}
            alt=""
            style={{ objectPosition: selected.bgPosition }}
            draggable="false"
          />
          <div className="exp-detail__scrim" aria-hidden="true" />

          <div className="exp-detail__inner">
            <div className="exp-detail__top">
              <div className="exp-detail__badge">
                <img src={selected.logo} alt={selected.logoAlt} draggable="false" />
              </div>
              <div className="exp-detail__heading">
                <div className="exp-detail__name">{selected.label}</div>
                <div className="exp-detail__date">{selected.dates}</div>
              </div>
              <button
                type="button"
                className="exp-detail__close"
                onClick={handleClose}
                aria-label="Back to logos"
              >
                ×
              </button>
            </div>

            <div className="exp-detail__accent" />
            <div className="exp-detail__role">{selected.role}</div>

            <ul className="exp-detail__list">
              {selected.highlights.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <div className="exp-detail__switcher">
              {EXPERIENCES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={`exp-switcher__btn${item.id === selected.id ? ' is-active' : ''}`}
                  onClick={e => {
                    e.stopPropagation();
                    setSelectedId(item.id);
                  }}
                  aria-label={`Show ${item.label}`}
                >
                  <img src={item.logo} alt={item.logoAlt} draggable="false" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button type="button" className="exp-panels__flip-back" onClick={handleFlipBack}>
        Flip back to photo ↺
      </button>
    </div>
  );
};

export default ExperiencePanels;
