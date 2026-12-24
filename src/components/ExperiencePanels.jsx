import { useState } from 'react';
import logoRelativity from '../assets/logo-relativity-mark.svg';
import logoYjsp from '../assets/logo-yjsp-light.png';
import logoGt from '../assets/logo-gt.svg';
import './ExperiencePanels.css';

const EXPERIENCES = [
  {
    id: 'relativity',
    label: 'Relativity Space',
    dates: 'May – Aug 2026',
    role: 'Mechanical Engineer Intern',
    logo: logoRelativity,
    logoAlt: 'Relativity Space',
    logoClass: 'exp-logo--relativity',
    summary:
      'Led cold spray additive manufacturing development and wrote a heat transfer simulation to model thermal loss during deposition. Designed and analyzed an inert gas shrouding component via CFD that cut oxygen pickup by 70%, and optimized nozzle geometry using Method of Characteristics.'
  },
  {
    id: 'yjsp',
    label: 'YJSP',
    dates: 'Aug 2023 – Present',
    role: 'Propulsion & Structures Engineer',
    logo: logoYjsp,
    logoAlt: 'Yellow Jacket Space Program',
    logoClass: 'exp-logo--yjsp',
    summary:
      'Designed vehicle structures for Elytra, a student space-shot rocket, through static and dynamic loads analysis. Built and tested a self-actuated launch lug mechanism and test rig, and developed the ground support equipment P&ID for high-pressure nitrogen handling with vent, isolation, and check valves.'
  },
  {
    id: 'gt',
    label: 'Georgia Tech',
    dates: 'BS 2026 · MS 2027',
    role: 'BS/MS Aerospace Engineering',
    logo: logoGt,
    logoAlt: 'Georgia Tech',
    logoClass: 'exp-logo--gt',
    summary:
      'Pursuing a BS/MS in Aerospace Engineering while contributing across three teams: ROS2 control and neural-network EKF estimation for a lunar rover in the Aerospace Robotics Lab, 6DOF flight dynamics and supersonic plug-nozzle CFD in the Supersonics Club, and a parallelized exascale Python CFD solver in the Computational Combustion Lab.'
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
      {/* Plain vertically stacked logos (gray at rest, full color on hover) */}
      <div className={`exp-stack${selected ? ' is-hidden' : ''}`}>
        {EXPERIENCES.map(item => (
          <button
            key={item.id}
            type="button"
            className="exp-stack__row"
            onClick={e => handleSelect(e, item.id)}
            aria-label={`View ${item.label} summary`}
          >
            <img
              src={item.logo}
              alt={item.logoAlt}
              className={`exp-stack__logo ${item.logoClass}`}
              draggable="false"
            />
          </button>
        ))}
      </div>

      {/* Expanded summary overlay when a logo is clicked */}
      {selected && (
        <div className="exp-detail" role="region" aria-label={`${selected.label} details`}>
          <div className="exp-detail__top">
            <div className="exp-detail__logo-wrap">
              <img
                src={selected.logo}
                alt={selected.logoAlt}
                className={`exp-detail__logo ${selected.logoClass}`}
                draggable="false"
              />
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

          <p className="exp-detail__summary">{selected.summary}</p>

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
      )}

      <button type="button" className="exp-panels__flip-back" onClick={handleFlipBack}>
        Flip back to photo ↺
      </button>
    </div>
  );
};

export default ExperiencePanels;
