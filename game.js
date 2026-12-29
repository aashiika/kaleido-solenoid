const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const phaseBadge = document.getElementById('phaseBadge');
const objectiveText = document.getElementById('objectiveText');
const introOverlay = document.getElementById('introOverlay');
const startBtn = document.getElementById('startBtn');
const btnPhase1 = document.getElementById('btnPhase1');
const btnPhase2 = document.getElementById('btnPhase2');
const btnPhase3 = document.getElementById('btnPhase3');
const btnPhase4 = document.getElementById('btnPhase4');
const btnPhase5 = document.getElementById('btnPhase5');
const btnPhase6 = document.getElementById('btnPhase6');
const btnPhase7 = document.getElementById('btnPhase7');
const btnPhase8 = document.getElementById('btnPhase8');
const btnPhase9 = document.getElementById('btnPhase9');
const btnPhase10 = document.getElementById('btnPhase10');
const btnPhase11 = document.getElementById('btnPhase11');
const btnPhase12 = document.getElementById('btnPhase12');
const btnPhase13 = document.getElementById('btnPhase13');
const btnPhase14 = document.getElementById('btnPhase14');
const btnPhase15 = document.getElementById('btnPhase15');
const btnPhase16 = document.getElementById('btnPhase16');
const btnPhase17 = document.getElementById('btnPhase17');
const btnPhase18 = document.getElementById('btnPhase18');
const btnPhase19 = document.getElementById('btnPhase19');
const btnPhase20 = document.getElementById('btnPhase20');
const btnPhase21 = document.getElementById('btnPhase21');
const btnPhase22 = document.getElementById('btnPhase22');
const btnPhase23 = document.getElementById('btnPhase23');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const keys = new Set();
const mouse = { x: width / 2, y: height / 2 };

let currentPhase = 1;
let started = false;
let movedDistance = 0;
let pulseCount = 0;

const player = {
  x: width / 2,
  y: height * 0.72,
  vx: 0,
  vy: 0,
  radius: 14,
  angle: -Math.PI / 2,
  trail: []
};

const pulses = [];
const particles = [];

// Phase 2: Stained-glass rose window state
const roseWindow = {
  rings: [
    { radius: 75, petals: 8, rotation: 0, speed: 0.0025, lit: new Array(8).fill(false) },
    { radius: 145, petals: 12, rotation: 0, speed: -0.0018, lit: new Array(12).fill(false) },
    { radius: 220, petals: 16, rotation: 0, speed: 0.0012, lit: new Array(16).fill(false) }
  ],
  palette: ['#ff4d6d', '#ff9e00', '#ffd166', '#06d6a0', '#4cc9f0', '#9d4edd']
};

// Phase 3: Symmetry-Shard Solenoid state
const solenoid = {
  angle: 0,
  shards: Array.from({ length: 6 }, (_, i) => ({
    baseAngle: (Math.PI * 2 * i) / 6,
    charge: 0,
    locked: false
  })),
  coilPulse: 0
};

// Phase 4: Symmetry Axes identification state
const symmetryPuzzle = {
  axes: [
    { angle: 0, isTrue: true, found: false, wrongFlash: 0 },
    { angle: Math.PI / 6, isTrue: false, found: false, wrongFlash: 0 },
    { angle: Math.PI / 3, isTrue: true, found: false, wrongFlash: 0 },
    { angle: Math.PI / 2, isTrue: false, found: false, wrongFlash: 0 },
    { angle: (2 * Math.PI) / 3, isTrue: true, found: false, wrongFlash: 0 }
  ]
};

// Phase 5: First Pin Lock state
const pinLock = {
  shearRadius: 150,
  pins: [
    { angle: -Math.PI / 2, pos: 85, target: 150, locked: false },
    { angle: 0, pos: 105, target: 150, locked: false },
    { angle: Math.PI / 2, pos: 70, target: 150, locked: false },
    { angle: Math.PI, pos: 115, target: 150, locked: false }
  ]
};

// Phase 6: Practice activating a single spring-loaded pin-lock
const practicePin = {
  angle: -Math.PI / 4,
  pos: 75,
  target: 155,
  activations: 0,
  goal: 3,
  flash: 0
};

// Phase 7: Rhythmic pulse timing state
const rhythm = {
  beatRadius: 210,
  targetRadius: 72,
  hits: 0,
  goal: 5,
  feedbackFlash: 0,
  feedbackColor: '#06d6a0'
};

// Phase 8: Activate two pin-locks in sequence
const twoPinSeq = {
  target: 155,
  pins: [
    { label: '1', angle: -Math.PI * 0.75, pos: 80, locked: false, wrongFlash: 0 },
    { label: '2', angle: Math.PI * 0.25, pos: 80, locked: false, wrongFlash: 0 }
  ]
};

// Phase 9: Pulse-driven space mechanic state
const pulseSpace = {
  targetR: 130,
  nodes: [
    { angle: 0, dist: 210, locked: false },
    { angle: (Math.PI * 2) / 3, dist: 65, locked: false },
    { angle: (Math.PI * 4) / 3, dist: 230, locked: false }
  ],
  warpFlash: 0
};

// Phase 10: Complete a simple mirror symmetry puzzle
const finalSymmetry = {
  // Left-side reference offsets from center; right-side mirrors them (+x)
  nodes: [
    { dx: -110, dy: -90, lit: false },
    { dx: -170, dy: 0, lit: false },
    { dx: -110, dy: 90, lit: false },
    { dx: -60, dy: -35, lit: false }
  ]
};

// Phase 11: Multiple pin-locks with rhythmic timing
const timedPins = {
  beatRadius: 210,
  timingTarget: 72,
  shearRadius: 160,
  missFlash: 0,
  pins: [
    { angle: -Math.PI * 0.75, locked: false },
    { angle: -Math.PI * 0.25, locked: false },
    { angle: Math.PI * 0.25, locked: false },
    { angle: Math.PI * 0.75, locked: false }
  ]
};

// Phase 12: Level 1 Final Challenge (Symmetry + Solenoid + Timed Pins)
const level1Finale = {
  beatRadius: 215,
  timingTarget: 75,
  missFlash: 0,
  pins: [
    { angle: 0, locked: false },
    { angle: Math.PI / 2, locked: false },
    { angle: Math.PI, locked: false },
    { angle: (3 * Math.PI) / 2, locked: false }
  ]
};

// Phase 13: Split-lane challenge state
const splitLanes = {
  nodes: [
    { lane: -1, dx: -160, lit: false },
    { lane: -1, dx: 160, lit: false },
    { lane: 1, dx: -160, lit: false },
    { lane: 1, dx: 160, lit: false }
  ]
};

// Phase 14: Dual-target pin-locks (inner + outer notch per pin)
const dualPins = {
  innerTarget: 105,
  outerTarget: 165,
  pins: [
    { angle: Math.PI, innerLocked: false, outerLocked: false },
    { angle: 0, innerLocked: false, outerLocked: false }
  ]
};

// Phase 15: Activate two targets simultaneously
const simultaneousTargets = {
  dx: 95,
  activated: false,
  missFlash: 0
};

// Phase 16: Tide-current mechanics state
const tideCurrent = {
  time: 0,
  forceX: 0,
  buoys: [
    { dx: -170, dy: -80, lit: false },
    { dx: 170, dy: 0, lit: false },
    { dx: -140, dy: 90, lit: false }
  ]
};

// Phase 17: Ebb and Flood intervals state
const ebbFlood = {
  timer: 0,
  state: 'FLOOD', // FLOOD -> SLACK -> EBB -> SLACK
  gates: [
    { dx: -150, dy: 0, req: 'FLOOD', lit: false, missFlash: 0 },
    { dx: 0, dy: -100, req: 'SLACK', lit: false, missFlash: 0 },
    { dx: 150, dy: 0, req: 'EBB', lit: false, missFlash: 0 }
  ]
};

// Phase 18: Practice reversing pulse direction
const reversePulse = {
  reversed: false,
  targets: [
    { dx: -130, dy: 0, reqReversed: false, label: 'OUT', lit: false },
    { dx: 130, dy: 0, reqReversed: true, label: 'IN', lit: false }
  ]
};

// Phase 19: Puzzles with changing symmetry axes
const shiftingAxes = {
  timer: 0,
  axisAngle: 0,
  solved: 0,
  goal: 3,
  sourceAngle: -Math.PI / 4,
  dist: 130
};

// Phase 20: Activate pin-locks across split lanes
const splitLanePins = {
  pins: [
    { lane: -1, dx: -150, locked: false },
    { lane: -1, dx: 150, locked: false },
    { lane: 1, dx: -150, locked: false },
    { lane: 1, dx: 150, locked: false }
  ]
};

// Phase 21: Faster rhythmic sequences
const fastRhythm = {
  beatRadius: 210,
  targetRadius: 72,
  streak: 0,
  goal: 6,
  feedbackFlash: 0,
  feedbackColor: '#06d6a0'
};

// Phase 22: Complex dual-target puzzles (4 radial dual-target pins with mirror pairing)
const complexDual = {
  innerTarget: 95,
  outerTarget: 170,
  pins: [
    { angle: 0, innerLocked: false, outerLocked: false },
    { angle: Math.PI / 2, innerLocked: false, outerLocked: false },
    { angle: Math.PI, innerLocked: false, outerLocked: false },
    { angle: (3 * Math.PI) / 2, innerLocked: false, outerLocked: false }
  ]
};

// Phase 23: Combine symmetry and tide-current mechanics
const tideSymmetry = {
  time: 0,
  forceX: 0,
  nodes: [
    { dx: -130, dy: -85, lit: false },
    { dx: -180, dy: 0, lit: false },
    { dx: -130, dy: 85, lit: false }
  ]
};

function setPhase(phase) {
  currentPhase = phase;
  btnPhase1.classList.toggle('active', phase === 1);
  btnPhase2.classList.toggle('active', phase === 2);
  btnPhase3.classList.toggle('active', phase === 3);
  btnPhase4.classList.toggle('active', phase === 4);
  btnPhase5.classList.toggle('active', phase === 5);
  btnPhase6.classList.toggle('active', phase === 6);
  btnPhase7.classList.toggle('active', phase === 7);
  btnPhase8.classList.toggle('active', phase === 8);
  btnPhase9.classList.toggle('active', phase === 9);
  btnPhase10.classList.toggle('active', phase === 10);
  btnPhase11.classList.toggle('active', phase === 11);
  btnPhase12.classList.toggle('active', phase === 12);
  btnPhase13.classList.toggle('active', phase === 13);
  btnPhase14.classList.toggle('active', phase === 14);
  btnPhase15.classList.toggle('active', phase === 15);
  btnPhase16.classList.toggle('active', phase === 16);
  btnPhase17.classList.toggle('active', phase === 17);
  btnPhase18.classList.toggle('active', phase === 18);
  btnPhase19.classList.toggle('active', phase === 19);
  btnPhase20.classList.toggle('active', phase === 20);
  btnPhase21.classList.toggle('active', phase === 21);
  btnPhase22.classList.toggle('active', phase === 22);
  btnPhase23.classList.toggle('active', phase === 23);

  if (phase === 1) {
    phaseBadge.textContent = 'PHASE 1: INTRODUCTION & CONTROLS';
    objectiveText.textContent = 'Move with WASD / Arrows · Aim with Mouse · Pulse with Space';
  } else if (phase === 2) {
    phaseBadge.textContent = 'PHASE 2: STAINED-GLASS ROSE WINDOW';
    objectiveText.textContent = 'Pulse near the Rose Window petals to illuminate the sacred glass';
  } else if (phase === 3) {
    phaseBadge.textContent = 'PHASE 3: SYMMETRY-SHARD SOLENOID';
    objectiveText.textContent = 'Pulse near any Symmetry Shard to mirror-charge its opposite pair';
  } else if (phase === 4) {
    phaseBadge.textContent = 'PHASE 4: IDENTIFY THE SYMMETRY AXES';
    objectiveText.textContent = 'Pulse on the true lines of symmetry of the triangular mandala';
  } else if (phase === 5) {
    phaseBadge.textContent = 'PHASE 5: THE FIRST PIN LOCK';
    objectiveText.textContent = 'Pulse near each radial pin to drive it to the golden shear line';
  } else if (phase === 6) {
    phaseBadge.textContent = 'PHASE 6: PRACTICE SINGLE PIN-LOCK';
    objectiveText.textContent = 'Pulse near the spring-loaded pin to seat it before it slips back';
  } else if (phase === 7) {
    phaseBadge.textContent = 'PHASE 7: RHYTHMIC PULSE TIMING';
    objectiveText.textContent = 'Pulse when the contracting ring aligns with the golden target ring';
  } else if (phase === 8) {
    phaseBadge.textContent = 'PHASE 8: TWO-PIN SEQUENCE';
    objectiveText.textContent = 'Activate Pin 1 first, then Pin 2 in sequence';
  } else if (phase === 9) {
    phaseBadge.textContent = 'PHASE 9: PULSE-DRIVEN SPACE';
    objectiveText.textContent = 'Pulse to warp space and pull/push the 3 spatial nodes onto the golden orbit';
  } else if (phase === 10) {
    phaseBadge.textContent = 'PHASE 10: SYMMETRY PUZZLE';
    objectiveText.textContent = 'Mirror the left constellation by pulsing on the matching right-side nodes';
  } else if (phase === 11) {
    phaseBadge.textContent = 'PHASE 11: TIMED MULTI-PIN LOCK';
    objectiveText.textContent = 'Pulse near each pin ONLY when the blue beat ring hits the gold timing ring';
  } else if (phase === 12) {
    phaseBadge.textContent = 'PHASE 12: LEVEL 1 FINAL CHALLENGE';
    objectiveText.textContent = 'Pulse on-beat near a shard-pin to mirror-lock its opposite pair';
  } else if (phase === 13) {
    phaseBadge.textContent = 'PHASE 13: SPLIT-LANE CHALLENGE';
    objectiveText.textContent = 'Clear all 4 nodes across both upper and lower lanes';
  } else if (phase === 14) {
    phaseBadge.textContent = 'PHASE 14: DUAL-TARGET PIN-LOCKS';
    objectiveText.textContent = 'Pulse near each pin twice: first to lock the inner notch, then the outer notch';
  } else if (phase === 15) {
    phaseBadge.textContent = 'PHASE 15: SIMULTANEOUS ACTIVATION';
    objectiveText.textContent = 'Position between both targets and pulse once to activate them simultaneously';
  } else if (phase === 16) {
    phaseBadge.textContent = 'PHASE 16: TIDE-CURRENT MECHANICS';
    objectiveText.textContent = 'Navigate the oscillating tide current and pulse near all 3 buoys';
  } else if (phase === 17) {
    phaseBadge.textContent = 'PHASE 17: EBB & FLOOD INTERVALS';
    objectiveText.textContent = 'Pulse each gate during its matching tide interval (FLOOD, SLACK, or EBB)';
  } else if (phase === 18) {
    phaseBadge.textContent = 'PHASE 18: REVERSE PULSE DIRECTION';
    objectiveText.textContent = 'Press R to reverse pulse direction (OUTWARD / INWARD) and activate both targets';
  } else if (phase === 19) {
    phaseBadge.textContent = 'PHASE 19: CHANGING SYMMETRY AXES';
    objectiveText.textContent = 'Pulse on the mirrored node across the shifting symmetry axis';
  } else if (phase === 20) {
    phaseBadge.textContent = 'PHASE 20: SPLIT-LANE PIN-LOCKS';
    objectiveText.textContent = 'Cross between upper and lower lanes and pulse near all 4 pin-locks';
  } else if (phase === 21) {
    phaseBadge.textContent = 'PHASE 21: FASTER RHYTHMIC SEQUENCES';
    objectiveText.textContent = 'Land 6 consecutive on-beat pulses at high tempo';
  } else if (phase === 22) {
    phaseBadge.textContent = 'PHASE 22: COMPLEX DUAL-TARGET PUZZLES';
    objectiveText.textContent = 'Pulse near each dual-target pin to mirror-lock its inner and outer notches';
  } else {
    phaseBadge.textContent = 'PHASE 23: TIDE-CURRENT SYMMETRY';
    objectiveText.textContent = 'Counter the tide current and pulse on the 3 right-side mirror nodes';
  }
}

startBtn.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
});

btnPhase1.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(1);
});

btnPhase2.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(2);
});

btnPhase3.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(3);
});

btnPhase4.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(4);
});

btnPhase5.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(5);
});

btnPhase6.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(6);
});

btnPhase7.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(7);
});

btnPhase8.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(8);
});

btnPhase9.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(9);
});

btnPhase10.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(10);
});

btnPhase11.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(11);
});

btnPhase12.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(12);
});

btnPhase13.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(13);
});

btnPhase14.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(14);
});

btnPhase15.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(15);
});

btnPhase16.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(16);
});

btnPhase17.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(17);
});

btnPhase18.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(18);
});

btnPhase19.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(19);
});

btnPhase20.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(20);
});

btnPhase21.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(21);
});

btnPhase22.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(22);
});

btnPhase23.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(23);
});

window.addEventListener('keydown', (e) => {
  keys.add(e.key.toLowerCase());
  if (e.code === 'Space' && started) {
    e.preventDefault();
    emitPulse();
  } else if (e.key.toLowerCase() === 'r' && started && currentPhase === 18) {
    reversePulse.reversed = !reversePulse.reversed;
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.key.toLowerCase());
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mousedown', () => {
  if (started) emitPulse();
});

function emitPulse() {
  pulseCount++;
  pulses.push({
    x: player.x,
    y: player.y,
    radius: player.radius,
    maxRadius: currentPhase === 1 ? 140 : 190,
    alpha: 1
  });

  for (let i = 0; i < 14; i++) {
    const a = (Math.PI * 2 * i) / 14;
    particles.push({
      x: player.x,
      y: player.y,
      vx: Math.cos(a) * (1.8 + Math.random() * 2.2),
      vy: Math.sin(a) * (1.8 + Math.random() * 2.2),
      life: 1,
      color: currentPhase === 1 ? '#9ec0ff' : '#ffd166'
    });
  }

  if (currentPhase === 2) {
    illuminateRosePetals(player.x, player.y, 170);
  } else if (currentPhase === 3) {
    chargeSymmetryShards(player.x, player.y, 160);
  } else if (currentPhase === 4) {
    checkSymmetryAxis(player.x, player.y);
  } else if (currentPhase === 5) {
    nudgePinLock(player.x, player.y);
  } else if (currentPhase === 6) {
    nudgePracticePin(player.x, player.y);
  } else if (currentPhase === 7) {
    checkRhythmPulse();
  } else if (currentPhase === 8) {
    nudgeTwoPinSeq(player.x, player.y);
  } else if (currentPhase === 9) {
    warpPulseSpace(player.x, player.y);
  } else if (currentPhase === 10) {
    lightMirrorNodes(player.x, player.y);
  } else if (currentPhase === 11) {
    activateTimedPin(player.x, player.y);
  } else if (currentPhase === 12) {
    activateFinalePin(player.x, player.y);
  } else if (currentPhase === 13) {
    activateSplitLaneNode(player.x, player.y);
  } else if (currentPhase === 14) {
    activateDualPin(player.x, player.y);
  } else if (currentPhase === 15) {
    checkSimultaneous(player.x, player.y);
  } else if (currentPhase === 16) {
    anchorTideBuoy(player.x, player.y);
  } else if (currentPhase === 17) {
    activateEbbFloodGate(player.x, player.y);
  } else if (currentPhase === 18) {
    activateReverseTarget(player.x, player.y);
  } else if (currentPhase === 19) {
    checkShiftingAxisMirror(player.x, player.y);
  } else if (currentPhase === 20) {
    activateSplitLanePin(player.x, player.y);
  } else if (currentPhase === 21) {
    checkFastRhythm();
  } else if (currentPhase === 22) {
    activateComplexDual(player.x, player.y);
  } else if (currentPhase === 23) {
    lightTideSymmetry(player.x, player.y);
  }
}

function lightTideSymmetry(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  tideSymmetry.nodes.forEach((n) => {
    if (Math.hypot(px - (cx - n.dx), py - (cy + n.dy)) < 120) {
      n.lit = true;
    }
  });
}

function activateComplexDual(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  complexDual.pins.forEach((pin, idx) => {
    const targetR = !pin.innerLocked ? complexDual.innerTarget : complexDual.outerTarget;
    const nx = cx + Math.cos(pin.angle) * targetR;
    const ny = cy + Math.sin(pin.angle) * targetR;
    if (Math.hypot(px - nx, py - ny) < 130) {
      const opp = complexDual.pins[(idx + 2) % 4];
      if (!pin.innerLocked) {
        pin.innerLocked = true;
        opp.innerLocked = true;
      } else {
        pin.outerLocked = true;
        opp.outerLocked = true;
      }
    }
  });
}

function checkFastRhythm() {
  if (fastRhythm.streak >= fastRhythm.goal) return;
  if (Math.abs(fastRhythm.beatRadius - fastRhythm.targetRadius) <= 22) {
    fastRhythm.streak++;
    fastRhythm.feedbackColor = '#06d6a0';
    fastRhythm.feedbackFlash = 1;
  } else {
    fastRhythm.streak = 0;
    fastRhythm.feedbackColor = '#ff4d6d';
    fastRhythm.feedbackFlash = 1;
  }
}

function activateSplitLanePin(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  splitLanePins.pins.forEach((p) => {
    if (Math.hypot(px - (cx + p.dx), py - (cy + p.lane * 95)) < 120) {
      p.locked = true;
    }
  });
}

function checkShiftingAxisMirror(px, py) {
  if (shiftingAxes.solved >= shiftingAxes.goal) return;
  const cx = width / 2;
  const cy = height / 2;
  const mirrorAngle = 2 * shiftingAxes.axisAngle - shiftingAxes.sourceAngle;
  const mx = cx + Math.cos(mirrorAngle) * shiftingAxes.dist;
  const my = cy + Math.sin(mirrorAngle) * shiftingAxes.dist;

  if (Math.hypot(px - mx, py - my) < 110) {
    shiftingAxes.solved++;
    shiftingAxes.sourceAngle += Math.PI / 3;
  }
}

function activateReverseTarget(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  reversePulse.targets.forEach((t) => {
    if (Math.hypot(px - (cx + t.dx), py - (cy + t.dy)) < 120 && t.reqReversed === reversePulse.reversed) {
      t.lit = true;
    }
  });
}

function activateEbbFloodGate(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  ebbFlood.gates.forEach((g) => {
    if (g.lit) return;
    if (Math.hypot(px - (cx + g.dx), py - (cy + g.dy)) < 120) {
      if (g.req === ebbFlood.state) {
        g.lit = true;
      } else {
        g.missFlash = 1;
      }
    }
  });
}

function anchorTideBuoy(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  tideCurrent.buoys.forEach((b) => {
    if (Math.hypot(px - (cx + b.dx), py - (cy + b.dy)) < 120) {
      b.lit = true;
    }
  });
}

function checkSimultaneous(px, py) {
  if (simultaneousTargets.activated) return;
  const cx = width / 2;
  const cy = height / 2;
  const dLeft = Math.hypot(px - (cx - simultaneousTargets.dx), py - cy);
  const dRight = Math.hypot(px - (cx + simultaneousTargets.dx), py - cy);

  if (dLeft < 130 && dRight < 130) {
    simultaneousTargets.activated = true;
  } else {
    simultaneousTargets.missFlash = 1;
  }
}

function activateDualPin(px, py) {
  const cx = width / 2;
  const cy = height / 2;

  dualPins.pins.forEach((pin) => {
    const targetR = !pin.innerLocked ? dualPins.innerTarget : dualPins.outerTarget;
    const nx = cx + Math.cos(pin.angle) * targetR;
    const ny = cy + Math.sin(pin.angle) * targetR;
    if (Math.hypot(px - nx, py - ny) < 130) {
      if (!pin.innerLocked) pin.innerLocked = true;
      else pin.outerLocked = true;
    }
  });
}

function activateSplitLaneNode(px, py) {
  const cx = width / 2;
  const cy = height / 2;

  splitLanes.nodes.forEach((n) => {
    const nx = cx + n.dx;
    const ny = cy + n.lane * 95;
    if (Math.hypot(px - nx, py - ny) < 120) {
      n.lit = true;
    }
  });
}

function activateFinalePin(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  const onBeat = Math.abs(level1Finale.beatRadius - level1Finale.timingTarget) <= 24;

  if (!onBeat) {
    level1Finale.missFlash = 1;
    return;
  }

  level1Finale.pins.forEach((pin, idx) => {
    if (pin.locked) return;
    const tipX = cx + Math.cos(pin.angle) * 145;
    const tipY = cy + Math.sin(pin.angle) * 145;
    if (Math.hypot(px - tipX, py - tipY) < 145) {
      pin.locked = true;
      level1Finale.pins[(idx + 2) % 4].locked = true;
    }
  });
}

function activateTimedPin(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  const onBeat = Math.abs(timedPins.beatRadius - timedPins.timingTarget) <= 24;

  if (!onBeat) {
    timedPins.missFlash = 1;
    return;
  }

  timedPins.pins.forEach((pin) => {
    if (pin.locked) return;
    const tipX = cx + Math.cos(pin.angle) * 120;
    const tipY = cy + Math.sin(pin.angle) * 120;
    if (Math.hypot(px - tipX, py - tipY) < 140) {
      pin.locked = true;
    }
  });
}

function lightMirrorNodes(px, py) {
  const cx = width / 2;
  const cy = height / 2;

  finalSymmetry.nodes.forEach((node) => {
    const rx = cx - node.dx;
    const ry = cy + node.dy;
    if (Math.hypot(px - rx, py - ry) < 120) {
      node.lit = true;
    }
  });
}

function warpPulseSpace(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  pulseSpace.warpFlash = 1;

  pulseSpace.nodes.forEach((node) => {
    if (node.locked) return;
    const nx = cx + Math.cos(node.angle) * node.dist;
    const ny = cy + Math.sin(node.angle) * node.dist;
    if (Math.hypot(px - nx, py - ny) < 160) {
      const step = node.dist > pulseSpace.targetR ? -26 : 26;
      node.dist += step;
      if (Math.abs(node.dist - pulseSpace.targetR) <= 14) {
        node.dist = pulseSpace.targetR;
        node.locked = true;
      }
    }
  });
}

function nudgeTwoPinSeq(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  const nextIdx = twoPinSeq.pins.findIndex((p) => !p.locked);
  if (nextIdx === -1) return;

  twoPinSeq.pins.forEach((pin, idx) => {
    if (pin.locked) return;
    const tipX = cx + Math.cos(pin.angle) * pin.pos;
    const tipY = cy + Math.sin(pin.angle) * pin.pos;
    if (Math.hypot(px - tipX, py - tipY) < 135) {
      if (idx === nextIdx) {
        pin.pos = Math.min(twoPinSeq.target, pin.pos + 26);
        if (pin.pos >= twoPinSeq.target - 3) {
          pin.pos = twoPinSeq.target;
          pin.locked = true;
        }
      } else {
        pin.wrongFlash = 1;
      }
    }
  });
}

function checkRhythmPulse() {
  if (rhythm.hits >= rhythm.goal) return;
  const diff = Math.abs(rhythm.beatRadius - rhythm.targetRadius);
  if (diff <= 22) {
    rhythm.hits++;
    rhythm.feedbackColor = '#06d6a0';
    rhythm.feedbackFlash = 1;
  } else {
    rhythm.feedbackColor = '#ff4d6d';
    rhythm.feedbackFlash = 0.8;
  }
}

function nudgePracticePin(px, py) {
  if (practicePin.activations >= practicePin.goal) return;
  const cx = width / 2;
  const cy = height / 2;
  const tipX = cx + Math.cos(practicePin.angle) * practicePin.pos;
  const tipY = cy + Math.sin(practicePin.angle) * practicePin.pos;

  if (Math.hypot(px - tipX, py - tipY) < 140) {
    practicePin.pos = Math.min(practicePin.target, practicePin.pos + 28);
    if (practicePin.pos >= practicePin.target - 3) {
      practicePin.activations++;
      practicePin.flash = 1;
      practicePin.pos = 75;
      practicePin.angle += Math.PI / 2.3;
    }
  }
}

function nudgePinLock(px, py) {
  const cx = width / 2;
  const cy = height / 2;

  pinLock.pins.forEach((pin) => {
    if (pin.locked) return;
    const tipX = cx + Math.cos(pin.angle) * pin.pos;
    const tipY = cy + Math.sin(pin.angle) * pin.pos;
    if (Math.hypot(px - tipX, py - tipY) < 130) {
      pin.pos = Math.min(pin.target, pin.pos + 22);
      if (Math.abs(pin.pos - pin.target) <= 4) {
        pin.pos = pin.target;
        pin.locked = true;
      }
    }
  });
}

function checkSymmetryAxis(px, py) {
  const cx = width / 2;
  const cy = height / 2;
  const dx = px - cx;
  const dy = py - cy;
  if (Math.hypot(dx, dy) < 25) return;

  symmetryPuzzle.axes.forEach((axis) => {
    // Perpendicular distance from player to the infinite axis line through (cx, cy)
    const distToLine = Math.abs(dx * Math.sin(axis.angle) - dy * Math.cos(axis.angle));
    if (distToLine < 26) {
      if (axis.isTrue) {
        axis.found = true;
      } else {
        axis.wrongFlash = 1;
      }
    }
  });
}

function chargeSymmetryShards(px, py, range) {
  const cx = width / 2;
  const cy = height / 2;
  const orbitR = 165;

  solenoid.shards.forEach((shard, idx) => {
    const a = solenoid.angle + shard.baseAngle;
    const sx = cx + Math.cos(a) * orbitR;
    const sy = cy + Math.sin(a) * orbitR;
    if (Math.hypot(px - sx, py - sy) < range) {
      shard.locked = true;
      shard.charge = 1;
      // Mirror-charge the opposite shard across the solenoid
      const mirrorIdx = (idx + 3) % solenoid.shards.length;
      solenoid.shards[mirrorIdx].locked = true;
      solenoid.shards[mirrorIdx].charge = 1;
      solenoid.coilPulse = 1;
    }
  });
}

function illuminateRosePetals(px, py, range) {
  const cx = width / 2;
  const cy = height / 2;

  roseWindow.rings.forEach((ring) => {
    const step = (Math.PI * 2) / ring.petals;
    for (let i = 0; i < ring.petals; i++) {
      const angle = ring.rotation + i * step;
      const petalX = cx + Math.cos(angle) * ring.radius;
      const petalY = cy + Math.sin(angle) * ring.radius;
      const dist = Math.hypot(px - petalX, py - petalY);
      if (dist < range) {
        ring.lit[i] = true;
      }
    }
  });
}

function update() {
  if (started) {
    const accel = 0.55;
    if (keys.has('w') || keys.has('arrowup')) player.vy -= accel;
    if (keys.has('s') || keys.has('arrowdown')) player.vy += accel;
    if (keys.has('a') || keys.has('arrowleft')) player.vx -= accel;
    if (keys.has('d') || keys.has('arrowright')) player.vx += accel;
  }

  player.vx *= 0.88;
  player.vy *= 0.88;

  const prevX = player.x;
  const prevY = player.y;
  player.x = Math.max(player.radius, Math.min(width - player.radius, player.x + player.vx));
  player.y = Math.max(player.radius, Math.min(height - player.radius, player.y + player.vy));

  movedDistance += Math.hypot(player.x - prevX, player.y - prevY);
  player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);

  player.trail.push({ x: player.x, y: player.y });
  if (player.trail.length > 18) player.trail.shift();

  // Auto-advance from Phase 1 to Phase 2 once basic controls are demonstrated
  if (currentPhase === 1 && movedDistance > 220 && pulseCount >= 2) {
    setPhase(2);
  }

  for (let i = pulses.length - 1; i >= 0; i--) {
    const p = pulses[i];
    p.radius += 5.5;
    p.alpha = 1 - p.radius / p.maxRadius;
    if (p.alpha <= 0) pulses.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life -= 0.025;
    if (pt.life <= 0) particles.splice(i, 1);
  }

  if (currentPhase === 2) {
    roseWindow.rings.forEach((ring) => {
      ring.rotation += ring.speed;
    });
  } else if (currentPhase === 3) {
    solenoid.angle += 0.004;
    solenoid.coilPulse *= 0.94;
  } else if (currentPhase === 4) {
    symmetryPuzzle.axes.forEach((axis) => {
      if (axis.wrongFlash > 0) axis.wrongFlash = Math.max(0, axis.wrongFlash - 0.03);
    });
  } else if (currentPhase === 6) {
    if (practicePin.activations < practicePin.goal) {
      practicePin.pos = Math.max(70, practicePin.pos - 0.22);
    }
    if (practicePin.flash > 0) practicePin.flash = Math.max(0, practicePin.flash - 0.04);
  } else if (currentPhase === 7) {
    rhythm.beatRadius -= 2.2;
    if (rhythm.beatRadius < 24) rhythm.beatRadius = 210;
    if (rhythm.feedbackFlash > 0) rhythm.feedbackFlash = Math.max(0, rhythm.feedbackFlash - 0.05);
  } else if (currentPhase === 8) {
    twoPinSeq.pins.forEach((pin) => {
      if (pin.wrongFlash > 0) pin.wrongFlash = Math.max(0, pin.wrongFlash - 0.04);
    });
  } else if (currentPhase === 9) {
    if (pulseSpace.warpFlash > 0) pulseSpace.warpFlash = Math.max(0, pulseSpace.warpFlash - 0.04);
  } else if (currentPhase === 11) {
    timedPins.beatRadius -= 2.1;
    if (timedPins.beatRadius < 24) timedPins.beatRadius = 210;
    if (timedPins.missFlash > 0) timedPins.missFlash = Math.max(0, timedPins.missFlash - 0.05);
  } else if (currentPhase === 12) {
    level1Finale.beatRadius -= 2.3;
    if (level1Finale.beatRadius < 24) level1Finale.beatRadius = 215;
    if (level1Finale.missFlash > 0) level1Finale.missFlash = Math.max(0, level1Finale.missFlash - 0.05);
  } else if (currentPhase === 15) {
    if (simultaneousTargets.missFlash > 0) simultaneousTargets.missFlash = Math.max(0, simultaneousTargets.missFlash - 0.05);
  } else if (currentPhase === 16) {
    tideCurrent.time += 0.02;
    tideCurrent.forceX = Math.sin(tideCurrent.time) * 0.28;
    player.vx += tideCurrent.forceX;
  } else if (currentPhase === 17) {
    ebbFlood.timer = (ebbFlood.timer + 1) % 360;
    if (ebbFlood.timer < 120) {
      ebbFlood.state = 'FLOOD';
      player.vx += 0.24;
    } else if (ebbFlood.timer < 180) {
      ebbFlood.state = 'SLACK';
    } else if (ebbFlood.timer < 300) {
      ebbFlood.state = 'EBB';
      player.vx -= 0.24;
    } else {
      ebbFlood.state = 'SLACK';
    }
    ebbFlood.gates.forEach((g) => {
      if (g.missFlash > 0) g.missFlash = Math.max(0, g.missFlash - 0.05);
    });
  } else if (currentPhase === 19) {
    shiftingAxes.timer++;
    if (shiftingAxes.timer % 180 === 0) {
      shiftingAxes.axisAngle += Math.PI / 4;
    }
  } else if (currentPhase === 21) {
    fastRhythm.beatRadius -= 3.6;
    if (fastRhythm.beatRadius < 24) fastRhythm.beatRadius = 210;
    if (fastRhythm.feedbackFlash > 0) fastRhythm.feedbackFlash = Math.max(0, fastRhythm.feedbackFlash - 0.05);
  } else if (currentPhase === 23) {
    tideSymmetry.time += 0.022;
    tideSymmetry.forceX = Math.sin(tideSymmetry.time) * 0.28;
    player.vx += tideSymmetry.forceX;
  }
}

function drawRoseWindow() {
  const cx = width / 2;
  const cy = height / 2;

  // Outer cathedral stone frame
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.arc(0, 0, 260, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(180, 195, 235, 0.22)';
  ctx.lineWidth = 10;
  ctx.stroke();

  let litCount = 0;
  let totalPetals = 0;

  roseWindow.rings.forEach((ring, rIdx) => {
    const step = (Math.PI * 2) / ring.petals;
    for (let i = 0; i < ring.petals; i++) {
      totalPetals++;
      const isLit = ring.lit[i];
      if (isLit) litCount++;

      const angle = ring.rotation + i * step;
      const color = roseWindow.palette[(i + rIdx * 2) % roseWindow.palette.length];

      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(ring.radius - 32, 0);
      ctx.quadraticCurveTo(ring.radius, -18, ring.radius + 32, 0);
      ctx.quadraticCurveTo(ring.radius, 18, ring.radius - 32, 0);
      ctx.closePath();

      ctx.fillStyle = isLit ? color : 'rgba(255, 255, 255, 0.04)';
      ctx.globalAlpha = isLit ? 0.78 : 1;
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.strokeStyle = isLit ? '#ffffff' : 'rgba(150, 170, 220, 0.25)';
      ctx.lineWidth = isLit ? 2 : 1.2;
      ctx.stroke();
      ctx.restore();
    }
  });

  // Center oculus
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fillStyle = litCount === totalPetals ? '#fde047' : 'rgba(158, 192, 255, 0.15)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (litCount === totalPetals) {
    objectiveText.textContent = 'Rose Window Illuminated! All 36 stained-glass petals resonate.';
  } else {
    objectiveText.textContent = `Rose Window Resonance: ${litCount} / ${totalPetals} petals lit (Pulse near petals)`;
  }
}

function drawSolenoid() {
  const cx = width / 2;
  const cy = height / 2;
  const orbitR = 165;

  ctx.save();
  ctx.translate(cx, cy);

  // Solenoid magnetic field rings
  for (let r = 50; r <= 210; r += 40) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(122, 162, 255, ${0.12 + solenoid.coilPulse * 0.25})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Central solenoid coil core
  ctx.beginPath();
  ctx.arc(0, 0, 34 + solenoid.coilPulse * 8, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(168, 85, 247, ${0.25 + solenoid.coilPulse * 0.45})`;
  ctx.fill();
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  let lockedCount = 0;

  // Draw symmetry-shard pairs and connecting axis lines
  solenoid.shards.forEach((shard, idx) => {
    if (shard.locked) lockedCount++;
    const a = solenoid.angle + shard.baseAngle;
    const sx = Math.cos(a) * orbitR;
    const sy = Math.sin(a) * orbitR;

    // Symmetry axis line to center
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(sx, sy);
    ctx.strokeStyle = shard.locked
      ? 'rgba(76, 201, 240, 0.75)'
      : 'rgba(150, 170, 220, 0.18)';
    ctx.lineWidth = shard.locked ? 2.5 : 1;
    ctx.stroke();

    // Diamond shard
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(0, 12);
    ctx.lineTo(-20, 0);
    ctx.lineTo(0, -12);
    ctx.closePath();

    ctx.fillStyle = shard.locked ? '#4cc9f0' : 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = shard.locked ? '#ffffff' : 'rgba(158, 192, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  });

  ctx.restore();

  if (lockedCount === solenoid.shards.length) {
    objectiveText.textContent = 'Symmetry-Shard Solenoid Aligned! All 6 shards are in harmonic resonance.';
  } else {
    objectiveText.textContent = `Solenoid Resonance: ${lockedCount} / ${solenoid.shards.length} shards charged (Pulse near a shard to mirror-charge its pair)`;
  }
}

function drawSymmetryAxes() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Draw a 3-fold symmetric triangular mandala (true axes at 0°, 60°, 120°)
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(145, -38);
    ctx.lineTo(185, 0);
    ctx.lineTo(145, 38);
    ctx.closePath();
    ctx.fillStyle = 'rgba(158, 192, 255, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(158, 192, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  let foundCount = 0;
  const totalTrue = symmetryPuzzle.axes.filter((a) => a.isTrue).length;

  symmetryPuzzle.axes.forEach((axis) => {
    if (axis.isTrue && axis.found) foundCount++;

    const len = 240;
    const x1 = Math.cos(axis.angle) * len;
    const y1 = Math.sin(axis.angle) * len;

    ctx.beginPath();
    ctx.moveTo(-x1, -y1);
    ctx.lineTo(x1, y1);

    if (axis.found) {
      ctx.strokeStyle = '#06d6a0';
      ctx.lineWidth = 3;
      ctx.setLineDash([]);
    } else if (axis.wrongFlash > 0) {
      ctx.strokeStyle = `rgba(255, 77, 109, ${0.4 + axis.wrongFlash * 0.6})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
    } else {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 8]);
    }

    ctx.stroke();
    ctx.setLineDash([]);
  });

  ctx.restore();

  if (foundCount === totalTrue) {
    objectiveText.textContent = 'All 3 Symmetry Axes Identified! The mandala is in perfect balance.';
  } else {
    objectiveText.textContent = `Symmetry Axes Found: ${foundCount} / ${totalTrue} (Pulse on a dashed line to test it)`;
  }
}

function drawPinLock() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Outer lock housing & golden shear line
  ctx.beginPath();
  ctx.arc(0, 0, pinLock.shearRadius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.arc(0, 0, 195, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(158, 192, 255, 0.2)';
  ctx.lineWidth = 6;
  ctx.stroke();

  let lockedCount = 0;

  pinLock.pins.forEach((pin) => {
    if (pin.locked) lockedCount++;

    ctx.save();
    ctx.rotate(pin.angle);

    // Pin channel
    ctx.beginPath();
    ctx.moveTo(40, 0);
    ctx.lineTo(185, 0);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 14;
    ctx.stroke();

    // Target notch on shear line
    ctx.beginPath();
    ctx.arc(pin.target, 0, 9, 0, Math.PI * 2);
    ctx.strokeStyle = pin.locked ? '#06d6a0' : 'rgba(253, 224, 71, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Movable pin tumbler
    ctx.beginPath();
    ctx.moveTo(45, 0);
    ctx.lineTo(pin.pos, 0);
    ctx.strokeStyle = pin.locked ? '#06d6a0' : '#9ec0ff';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pin.pos, 0, 7, 0, Math.PI * 2);
    ctx.fillStyle = pin.locked ? '#06d6a0' : '#e0ecff';
    ctx.fill();

    ctx.restore();
  });

  // Central keyhole
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fillStyle = lockedCount === pinLock.pins.length ? '#06d6a0' : 'rgba(158, 192, 255, 0.15)';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (lockedCount === pinLock.pins.length) {
    objectiveText.textContent = 'First Pin Lock Opened! All 4 tumblers aligned on the shear line.';
  } else {
    objectiveText.textContent = `Pin Lock Tumblers: ${lockedCount} / ${pinLock.pins.length} aligned (Pulse near a pin to drive it outward)`;
  }
}

function drawPracticePin() {
  const cx = width / 2;
  const cy = height / 2;
  const done = practicePin.activations >= practicePin.goal;

  ctx.save();
  ctx.translate(cx, cy);

  // Shear line ring
  ctx.beginPath();
  ctx.arc(0, 0, practicePin.target, 0, Math.PI * 2);
  ctx.strokeStyle = done
    ? 'rgba(6, 214, 160, 0.7)'
    : `rgba(253, 224, 71, ${0.4 + practicePin.flash * 0.5})`;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Single spring-loaded pin
  ctx.save();
  ctx.rotate(practicePin.angle);

  ctx.beginPath();
  ctx.moveTo(45, 0);
  ctx.lineTo(185, 0);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 16;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(practicePin.target, 0, 10, 0, Math.PI * 2);
  ctx.strokeStyle = done ? '#06d6a0' : '#fde047';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(45, 0);
  ctx.lineTo(done ? practicePin.target : practicePin.pos, 0);
  ctx.strokeStyle = done ? '#06d6a0' : '#4cc9f0';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(done ? practicePin.target : practicePin.pos, 0, 8, 0, Math.PI * 2);
  ctx.fillStyle = done ? '#06d6a0' : '#ffffff';
  ctx.fill();

  ctx.restore();

  // Center core
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fillStyle = done ? '#06d6a0' : `rgba(76, 201, 240, ${0.2 + practicePin.flash * 0.5})`;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (done) {
    objectiveText.textContent = 'Single Pin-Lock Mastered! 3 / 3 activations completed.';
  } else {
    objectiveText.textContent = `Practice Activations: ${practicePin.activations} / ${practicePin.goal} (Pulse near the pin before it slips back)`;
  }
}

function drawRhythm() {
  const cx = width / 2;
  const cy = height / 2;
  const done = rhythm.hits >= rhythm.goal;

  ctx.save();
  ctx.translate(cx, cy);

  // Target timing ring
  ctx.beginPath();
  ctx.arc(0, 0, rhythm.targetRadius, 0, Math.PI * 2);
  ctx.strokeStyle = done ? '#06d6a0' : 'rgba(253, 224, 71, 0.75)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Contracting beat ring
  if (!done) {
    ctx.beginPath();
    ctx.arc(0, 0, rhythm.beatRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(158, 192, 255, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // Center core with hit/miss feedback
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fillStyle = done
    ? '#06d6a0'
    : rhythm.feedbackFlash > 0
      ? rhythm.feedbackColor
      : 'rgba(158, 192, 255, 0.2)';
  ctx.globalAlpha = done ? 1 : 0.35 + rhythm.feedbackFlash * 0.65;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (done) {
    objectiveText.textContent = 'Rhythmic Pulse Timing Mastered! 5 / 5 on-beat pulses.';
  } else {
    objectiveText.textContent = `On-Beat Pulses: ${rhythm.hits} / ${rhythm.goal} (Pulse when the blue ring hits the gold ring)`;
  }
}

function drawTwoPinSeq() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Golden shear line
  ctx.beginPath();
  ctx.arc(0, 0, twoPinSeq.target, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.5)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  let lockedCount = 0;

  twoPinSeq.pins.forEach((pin) => {
    if (pin.locked) lockedCount++;

    ctx.save();
    ctx.rotate(pin.angle);

    ctx.beginPath();
    ctx.moveTo(45, 0);
    ctx.lineTo(185, 0);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 16;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(twoPinSeq.target, 0, 10, 0, Math.PI * 2);
    ctx.strokeStyle = pin.locked ? '#06d6a0' : 'rgba(253, 224, 71, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const pinColor = pin.locked
      ? '#06d6a0'
      : pin.wrongFlash > 0
        ? '#ff4d6d'
        : '#9ec0ff';

    ctx.beginPath();
    ctx.moveTo(45, 0);
    ctx.lineTo(pin.pos, 0);
    ctx.strokeStyle = pinColor;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pin.pos, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = pinColor;
    ctx.fill();

    // Label 1 / 2
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(pin.label, 198, 0);

    ctx.restore();
  });

  // Center core
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fillStyle = lockedCount === 2 ? '#06d6a0' : 'rgba(158, 192, 255, 0.15)';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (lockedCount === 2) {
    objectiveText.textContent = 'Two-Pin Sequence Complete! Both pins locked in order (1 → 2).';
  } else {
    objectiveText.textContent = `Sequence Progress: ${lockedCount} / 2 (Activate Pin ${lockedCount + 1} next)`;
  }
}

function drawPulseSpace() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Concentric spatial warp rings
  for (let r = 65; r <= 245; r += 45) {
    ctx.beginPath();
    ctx.arc(0, 0, r + pulseSpace.warpFlash * 6, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(158, 192, 255, ${0.12 + pulseSpace.warpFlash * 0.25})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Target golden orbit
  ctx.beginPath();
  ctx.arc(0, 0, pulseSpace.targetR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  let lockedCount = 0;

  pulseSpace.nodes.forEach((node) => {
    if (node.locked) lockedCount++;
    const nx = Math.cos(node.angle) * node.dist;
    const ny = Math.sin(node.angle) * node.dist;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(nx, ny);
    ctx.strokeStyle = node.locked ? 'rgba(6, 214, 160, 0.6)' : 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(nx, ny, 14, 0, Math.PI * 2);
    ctx.fillStyle = node.locked ? '#06d6a0' : '#c084fc';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.restore();

  if (lockedCount === pulseSpace.nodes.length) {
    objectiveText.textContent = 'Pulse-Driven Space Harmonized! All 3 spatial nodes aligned on the golden orbit.';
  } else {
    objectiveText.textContent = `Spatial Nodes Aligned: ${lockedCount} / ${pulseSpace.nodes.length} (Pulse near a node to shift it onto the gold orbit)`;
  }
}

function drawFinalSymmetry() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Vertical mirror axis
  ctx.beginPath();
  ctx.moveTo(0, -210);
  ctx.lineTo(0, 210);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Left-side reference constellation
  ctx.beginPath();
  finalSymmetry.nodes.forEach((n, idx) => {
    if (idx === 0) ctx.moveTo(n.dx, n.dy);
    else ctx.lineTo(n.dx, n.dy);
  });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(76, 201, 240, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  let litCount = 0;

  finalSymmetry.nodes.forEach((n) => {
    if (n.lit) litCount++;

    // Left reference node (always lit)
    ctx.beginPath();
    ctx.arc(n.dx, n.dy, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#4cc9f0';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Right mirror node
    ctx.beginPath();
    ctx.arc(-n.dx, n.dy, 12, 0, Math.PI * 2);
    ctx.fillStyle = n.lit ? '#06d6a0' : 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = n.lit ? '#ffffff' : 'rgba(253, 224, 71, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Right-side constellation lines once all are lit
  if (litCount === finalSymmetry.nodes.length) {
    ctx.beginPath();
    finalSymmetry.nodes.forEach((n, idx) => {
      if (idx === 0) ctx.moveTo(-n.dx, n.dy);
      else ctx.lineTo(-n.dx, n.dy);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(6, 214, 160, 0.75)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  ctx.restore();

  if (litCount === finalSymmetry.nodes.length) {
    objectiveText.textContent = 'Symmetry Puzzle Complete! Both halves of the constellation resonate.';
  } else {
    objectiveText.textContent = `Mirror Nodes Lit: ${litCount} / ${finalSymmetry.nodes.length} (Pulse near the unlit right-side nodes)`;
  }
}

function drawTimedPins() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Golden timing ring
  ctx.beginPath();
  ctx.arc(0, 0, timedPins.timingTarget, 0, Math.PI * 2);
  ctx.strokeStyle = timedPins.missFlash > 0 ? '#ff4d6d' : 'rgba(253, 224, 71, 0.75)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Contracting beat ring
  ctx.beginPath();
  ctx.arc(0, 0, timedPins.beatRadius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(158, 192, 255, 0.85)';
  ctx.lineWidth = 2;
  ctx.stroke();

  let lockedCount = 0;

  timedPins.pins.forEach((pin) => {
    if (pin.locked) lockedCount++;
    ctx.save();
    ctx.rotate(pin.angle);

    ctx.beginPath();
    ctx.moveTo(90, 0);
    ctx.lineTo(180, 0);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 14;
    ctx.stroke();

    const pos = pin.locked ? timedPins.shearRadius : 110;
    ctx.beginPath();
    ctx.moveTo(90, 0);
    ctx.lineTo(pos, 0);
    ctx.strokeStyle = pin.locked ? '#06d6a0' : '#9ec0ff';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pos, 0, 7, 0, Math.PI * 2);
    ctx.fillStyle = pin.locked ? '#06d6a0' : '#ffffff';
    ctx.fill();

    ctx.restore();
  });

  ctx.restore();

  if (lockedCount === timedPins.pins.length) {
    objectiveText.textContent = 'All 4 Timed Pin-Locks Activated! Perfect rhythmic precision.';
  } else {
    objectiveText.textContent = `Timed Pins Locked: ${lockedCount} / ${timedPins.pins.length} (Pulse near a pin on-beat)`;
  }
}

function drawLevel1Finale() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Outer rose-solenoid frame
  ctx.beginPath();
  ctx.arc(0, 0, 215, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Golden timing ring
  ctx.beginPath();
  ctx.arc(0, 0, level1Finale.timingTarget, 0, Math.PI * 2);
  ctx.strokeStyle = level1Finale.missFlash > 0 ? '#ff4d6d' : 'rgba(253, 224, 71, 0.8)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Contracting beat ring
  ctx.beginPath();
  ctx.arc(0, 0, level1Finale.beatRadius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(158, 192, 255, 0.85)';
  ctx.lineWidth = 2;
  ctx.stroke();

  let lockedCount = 0;

  level1Finale.pins.forEach((pin) => {
    if (pin.locked) lockedCount++;
    ctx.save();
    ctx.rotate(pin.angle);

    const pos = pin.locked ? 175 : 120;
    ctx.beginPath();
    ctx.moveTo(95, 0);
    ctx.lineTo(pos, 0);
    ctx.strokeStyle = pin.locked ? '#06d6a0' : '#c084fc';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pos, 0, 9, 0, Math.PI * 2);
    ctx.fillStyle = pin.locked ? '#06d6a0' : '#fde047';
    ctx.fill();

    ctx.restore();
  });

  // Central Rose Core
  ctx.beginPath();
  ctx.arc(0, 0, 30, 0, Math.PI * 2);
  ctx.fillStyle = lockedCount === 4 ? '#06d6a0' : 'rgba(192, 132, 252, 0.25)';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.restore();

  if (lockedCount === 4) {
    objectiveText.textContent = 'LEVEL 1 COMPLETE! The Kaleido-Solenoid Rose Core is in full harmonic resonance.';
  } else {
    objectiveText.textContent = `Level 1 Finale: ${lockedCount} / 4 Shard-Pins locked (Pulse on-beat near a pin to mirror-lock its pair)`;
  }
}

function drawSplitLanes() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Upper and lower lane tracks
  [-95, 95].forEach((yOff) => {
    ctx.beginPath();
    ctx.moveTo(-260, yOff);
    ctx.lineTo(260, yOff);
    ctx.strokeStyle = 'rgba(158, 192, 255, 0.25)';
    ctx.lineWidth = 4;
    ctx.stroke();
  });

  // Central divider with crossover gap
  ctx.beginPath();
  ctx.moveTo(-260, 0);
  ctx.lineTo(-55, 0);
  ctx.moveTo(55, 0);
  ctx.lineTo(260, 0);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  let litCount = 0;

  splitLanes.nodes.forEach((n) => {
    if (n.lit) litCount++;
    const ny = n.lane * 95;
    ctx.beginPath();
    ctx.arc(n.dx, ny, 16, 0, Math.PI * 2);
    ctx.fillStyle = n.lit ? '#06d6a0' : 'rgba(192, 132, 252, 0.35)';
    ctx.fill();
    ctx.strokeStyle = n.lit ? '#ffffff' : '#c084fc';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.restore();

  if (litCount === splitLanes.nodes.length) {
    objectiveText.textContent = 'Split-Lane Challenge Complete! All 4 lane nodes harmonized.';
  } else {
    objectiveText.textContent = `Split-Lane Nodes: ${litCount} / ${splitLanes.nodes.length} (Cross between lanes and pulse near nodes)`;
  }
}

function drawDualPins() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Inner and outer shear-line rings
  [dualPins.innerTarget, dualPins.outerTarget].forEach((r) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
  });

  let totalLocked = 0;

  dualPins.pins.forEach((pin) => {
    if (pin.innerLocked) totalLocked++;
    if (pin.outerLocked) totalLocked++;

    ctx.save();
    ctx.rotate(pin.angle);

    // Pin channel
    ctx.beginPath();
    ctx.moveTo(45, 0);
    ctx.lineTo(195, 0);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 16;
    ctx.stroke();

    // Inner & outer target notches
    [
      { r: dualPins.innerTarget, locked: pin.innerLocked },
      { r: dualPins.outerTarget, locked: pin.outerLocked }
    ].forEach((t) => {
      ctx.beginPath();
      ctx.arc(t.r, 0, 10, 0, Math.PI * 2);
      ctx.fillStyle = t.locked ? '#06d6a0' : 'rgba(255, 255, 255, 0.08)';
      ctx.fill();
      ctx.strokeStyle = t.locked ? '#ffffff' : '#fde047';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    ctx.restore();
  });

  ctx.restore();

  if (totalLocked === 4) {
    objectiveText.textContent = 'Dual-Target Pin-Locks Complete! Both inner and outer notches locked.';
  } else {
    objectiveText.textContent = `Dual-Target Notches Locked: ${totalLocked} / 4 (Pulse near each pin to lock inner, then outer)`;
  }
}

function drawSimultaneous() {
  const cx = width / 2;
  const cy = height / 2;
  const done = simultaneousTargets.activated;

  ctx.save();
  ctx.translate(cx, cy);

  // Midpoint sweet-spot indicator
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.strokeStyle = done
    ? '#06d6a0'
    : simultaneousTargets.missFlash > 0
      ? '#ff4d6d'
      : 'rgba(253, 224, 71, 0.55)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Bridge line between both targets
  ctx.beginPath();
  ctx.moveTo(-simultaneousTargets.dx, 0);
  ctx.lineTo(simultaneousTargets.dx, 0);
  ctx.strokeStyle = done ? 'rgba(6, 214, 160, 0.7)' : 'rgba(158, 192, 255, 0.25)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Left and Right targets
  [-simultaneousTargets.dx, simultaneousTargets.dx].forEach((xOff) => {
    ctx.beginPath();
    ctx.arc(xOff, 0, 20, 0, Math.PI * 2);
    ctx.fillStyle = done ? '#06d6a0' : 'rgba(192, 132, 252, 0.35)';
    ctx.fill();
    ctx.strokeStyle = done ? '#ffffff' : '#c084fc';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  });

  ctx.restore();

  if (done) {
    objectiveText.textContent = 'Simultaneous Activation Complete! Both targets resonated from a single pulse.';
  } else {
    objectiveText.textContent = 'Move to the center between both targets and pulse once to hit both at once';
  }
}

function drawTideCurrent() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Flowing tide-current lines
  const dir = tideCurrent.forceX >= 0 ? 1 : -1;
  const shift = ((tideCurrent.time * 90) % 80) * dir;
  ctx.strokeStyle = 'rgba(76, 201, 240, 0.22)';
  ctx.lineWidth = 2;
  for (let y = -160; y <= 160; y += 40) {
    for (let x = -240; x <= 240; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x + shift, y);
      ctx.lineTo(x + shift + 28 * dir, y);
      ctx.stroke();
    }
  }

  let litCount = 0;

  tideCurrent.buoys.forEach((b) => {
    if (b.lit) litCount++;
    ctx.beginPath();
    ctx.arc(b.dx, b.dy, 16, 0, Math.PI * 2);
    ctx.fillStyle = b.lit ? '#06d6a0' : 'rgba(76, 201, 240, 0.35)';
    ctx.fill();
    ctx.strokeStyle = b.lit ? '#ffffff' : '#4cc9f0';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.restore();

  if (litCount === tideCurrent.buoys.length) {
    objectiveText.textContent = 'Tide-Current Mastered! All 3 buoys anchored against the flow.';
  } else {
    objectiveText.textContent = `Tide Buoys Anchored: ${litCount} / ${tideCurrent.buoys.length} (Ride or counter the oscillating current)`;
  }
}

function drawEbbFlood() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Tide state banner
  ctx.fillStyle =
    ebbFlood.state === 'FLOOD'
      ? '#4cc9f0'
      : ebbFlood.state === 'EBB'
        ? '#c084fc'
        : '#fde047';
  ctx.font = 'bold 16px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`TIDE: ${ebbFlood.state}`, 0, 120);

  let litCount = 0;

  ebbFlood.gates.forEach((g) => {
    if (g.lit) litCount++;
    ctx.beginPath();
    ctx.arc(g.dx, g.dy, 22, 0, Math.PI * 2);
    ctx.fillStyle = g.lit
      ? '#06d6a0'
      : g.missFlash > 0
        ? '#ff4d6d'
        : 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = g.lit ? '#ffffff' : 'rgba(158, 192, 255, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(g.req, g.dx, g.dy);
  });

  ctx.restore();

  if (litCount === ebbFlood.gates.length) {
    objectiveText.textContent = 'Ebb & Flood Intervals Mastered! All 3 tide gates activated.';
  } else {
    objectiveText.textContent = `Tide: ${ebbFlood.state} · Gates: ${litCount} / ${ebbFlood.gates.length} (Pulse each gate during its matching interval)`;
  }
}

function drawReversePulse() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Polarity indicator
  ctx.fillStyle = reversePulse.reversed ? '#c084fc' : '#4cc9f0';
  ctx.font = 'bold 15px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    `PULSE DIRECTION: ${reversePulse.reversed ? 'INWARD (REVERSED)' : 'OUTWARD (NORMAL)'} · [Press R]`,
    0,
    -110
  );

  let litCount = 0;

  reversePulse.targets.forEach((t) => {
    if (t.lit) litCount++;
    ctx.beginPath();
    ctx.arc(t.dx, t.dy, 24, 0, Math.PI * 2);
    ctx.fillStyle = t.lit ? '#06d6a0' : 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = t.lit ? '#ffffff' : t.reqReversed ? '#c084fc' : '#4cc9f0';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.label, t.dx, t.dy);
  });

  ctx.restore();

  if (litCount === reversePulse.targets.length) {
    objectiveText.textContent = 'Pulse Reversal Mastered! Both OUTWARD and INWARD targets activated.';
  } else {
    objectiveText.textContent = `Targets Activated: ${litCount} / 2 (Press R to toggle direction)`;
  }
}

function drawShiftingAxes() {
  const cx = width / 2;
  const cy = height / 2;
  const done = shiftingAxes.solved >= shiftingAxes.goal;

  ctx.save();
  ctx.translate(cx, cy);

  // Active shifting symmetry axis
  const ax = Math.cos(shiftingAxes.axisAngle) * 220;
  const ay = Math.sin(shiftingAxes.axisAngle) * 220;
  ctx.beginPath();
  ctx.moveTo(-ax, -ay);
  ctx.lineTo(ax, ay);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Source node
  const sx = Math.cos(shiftingAxes.sourceAngle) * shiftingAxes.dist;
  const sy = Math.sin(shiftingAxes.sourceAngle) * shiftingAxes.dist;
  ctx.beginPath();
  ctx.arc(sx, sy, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#4cc9f0';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mirrored target position
  const mirrorAngle = 2 * shiftingAxes.axisAngle - shiftingAxes.sourceAngle;
  const mx = Math.cos(mirrorAngle) * shiftingAxes.dist;
  const my = Math.sin(mirrorAngle) * shiftingAxes.dist;
  ctx.beginPath();
  ctx.arc(mx, my, 15, 0, Math.PI * 2);
  ctx.fillStyle = done ? '#06d6a0' : 'rgba(255, 255, 255, 0.08)';
  ctx.fill();
  ctx.strokeStyle = done ? '#ffffff' : '#fde047';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (done) {
    objectiveText.textContent = 'Changing Symmetry Axes Mastered! 3 / 3 dynamic reflections solved.';
  } else {
    objectiveText.textContent = `Reflections Solved: ${shiftingAxes.solved} / ${shiftingAxes.goal} (Pulse on the yellow mirrored ring)`;
  }
}

function drawSplitLanePins() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Upper and lower lane tracks
  [-95, 95].forEach((yOff) => {
    ctx.beginPath();
    ctx.moveTo(-260, yOff);
    ctx.lineTo(260, yOff);
    ctx.strokeStyle = 'rgba(158, 192, 255, 0.25)';
    ctx.lineWidth = 4;
    ctx.stroke();
  });

  // Central divider with crossover gap
  ctx.beginPath();
  ctx.moveTo(-260, 0);
  ctx.lineTo(-55, 0);
  ctx.moveTo(55, 0);
  ctx.lineTo(260, 0);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  let lockedCount = 0;

  splitLanePins.pins.forEach((p) => {
    if (p.locked) lockedCount++;
    const py = p.lane * 95;

    // Pin housing
    ctx.beginPath();
    ctx.moveTo(p.dx, py - 24);
    ctx.lineTo(p.dx, py + 24);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 12;
    ctx.stroke();

    // Pin tumbler
    ctx.beginPath();
    ctx.arc(p.dx, p.locked ? py : py - 14 * p.lane, 9, 0, Math.PI * 2);
    ctx.fillStyle = p.locked ? '#06d6a0' : '#fde047';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.restore();

  if (lockedCount === splitLanePins.pins.length) {
    objectiveText.textContent = 'Split-Lane Pin-Locks Complete! All 4 pins locked across both lanes.';
  } else {
    objectiveText.textContent = `Split-Lane Pins Locked: ${lockedCount} / ${splitLanePins.pins.length} (Cross lanes and pulse near each pin)`;
  }
}

function drawFastRhythm() {
  const cx = width / 2;
  const cy = height / 2;
  const done = fastRhythm.streak >= fastRhythm.goal;

  ctx.save();
  ctx.translate(cx, cy);

  ctx.beginPath();
  ctx.arc(0, 0, fastRhythm.targetRadius, 0, Math.PI * 2);
  ctx.strokeStyle = done ? '#06d6a0' : 'rgba(253, 224, 71, 0.8)';
  ctx.lineWidth = 4;
  ctx.stroke();

  if (!done) {
    ctx.beginPath();
    ctx.arc(0, 0, fastRhythm.beatRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.9)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fillStyle = done
    ? '#06d6a0'
    : fastRhythm.feedbackFlash > 0
      ? fastRhythm.feedbackColor
      : 'rgba(192, 132, 252, 0.2)';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (done) {
    objectiveText.textContent = 'Fast Rhythmic Sequence Mastered! 6 / 6 consecutive on-beat pulses.';
  } else {
    objectiveText.textContent = `High-Tempo Streak: ${fastRhythm.streak} / ${fastRhythm.goal} (Missing resets streak)`;
  }
}

function drawComplexDual() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  [complexDual.innerTarget, complexDual.outerTarget].forEach((r) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
  });

  let lockedCount = 0;

  complexDual.pins.forEach((pin) => {
    if (pin.innerLocked) lockedCount++;
    if (pin.outerLocked) lockedCount++;

    ctx.save();
    ctx.rotate(pin.angle);

    ctx.beginPath();
    ctx.moveTo(45, 0);
    ctx.lineTo(195, 0);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 14;
    ctx.stroke();

    [
      { r: complexDual.innerTarget, locked: pin.innerLocked },
      { r: complexDual.outerTarget, locked: pin.outerLocked }
    ].forEach((t) => {
      ctx.beginPath();
      ctx.arc(t.r, 0, 9, 0, Math.PI * 2);
      ctx.fillStyle = t.locked ? '#06d6a0' : 'rgba(255, 255, 255, 0.08)';
      ctx.fill();
      ctx.strokeStyle = t.locked ? '#ffffff' : '#fde047';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    ctx.restore();
  });

  ctx.restore();

  if (lockedCount === 8) {
    objectiveText.textContent = 'Complex Dual-Target Puzzle Complete! All 8 notches mirror-locked.';
  } else {
    objectiveText.textContent = `Dual-Target Notches: ${lockedCount} / 8 (Pulse near any pin to mirror-lock inner, then outer)`;
  }
}

function drawTideSymmetry() {
  const cx = width / 2;
  const cy = height / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Tide-current flow lines
  const dir = tideSymmetry.forceX >= 0 ? 1 : -1;
  const shift = ((tideSymmetry.time * 90) % 80) * dir;
  ctx.strokeStyle = 'rgba(76, 201, 240, 0.2)';
  ctx.lineWidth = 2;
  for (let y = -140; y <= 140; y += 45) {
    for (let x = -240; x <= 240; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x + shift, y);
      ctx.lineTo(x + shift + 26 * dir, y);
      ctx.stroke();
    }
  }

  // Vertical mirror axis
  ctx.beginPath();
  ctx.moveTo(0, -160);
  ctx.lineTo(0, 160);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  let litCount = 0;

  tideSymmetry.nodes.forEach((n) => {
    if (n.lit) litCount++;

    ctx.beginPath();
    ctx.arc(n.dx, n.dy, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#4cc9f0';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-n.dx, n.dy, 13, 0, Math.PI * 2);
    ctx.fillStyle = n.lit ? '#06d6a0' : 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = n.lit ? '#ffffff' : '#fde047';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.restore();

  if (litCount === tideSymmetry.nodes.length) {
    objectiveText.textContent = 'Tide-Current Symmetry Complete! All 3 mirror nodes harmonized.';
  } else {
    objectiveText.textContent = `Mirror Nodes Lit: ${litCount} / ${tideSymmetry.nodes.length} (Counter the tide and pulse on right-side nodes)`;
  }
}

function drawPlayer() {
  // Aiming light beam
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(player.x, player.y);
  ctx.lineTo(
    player.x + Math.cos(player.angle) * 120,
    player.y + Math.sin(player.angle) * 120
  );
  const grad = ctx.createLinearGradient(
    player.x,
    player.y,
    player.x + Math.cos(player.angle) * 120,
    player.y + Math.sin(player.angle) * 120
  );
  grad.addColorStop(0, 'rgba(158, 192, 255, 0.6)');
  grad.addColorStop(1, 'rgba(158, 192, 255, 0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();

  // Trail
  for (let i = 0; i < player.trail.length; i++) {
    const t = player.trail[i];
    const ratio = i / player.trail.length;
    ctx.beginPath();
    ctx.arc(t.x, t.y, player.radius * ratio * 0.7, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(122, 162, 255, ${ratio * 0.25})`;
    ctx.fill();
  }

  // Core orb
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = '#e0ecff';
  ctx.shadowColor = '#7aa2ff';
  ctx.shadowBlur = 18;
  ctx.fill();
  ctx.shadowBlur = 0;
}

function draw() {
  ctx.fillStyle = '#07080f';
  ctx.fillRect(0, 0, width, height);

  if (currentPhase === 2) {
    drawRoseWindow();
  } else if (currentPhase === 3) {
    drawSolenoid();
  } else if (currentPhase === 4) {
    drawSymmetryAxes();
  } else if (currentPhase === 5) {
    drawPinLock();
  } else if (currentPhase === 6) {
    drawPracticePin();
  } else if (currentPhase === 7) {
    drawRhythm();
  } else if (currentPhase === 8) {
    drawTwoPinSeq();
  } else if (currentPhase === 9) {
    drawPulseSpace();
  } else if (currentPhase === 10) {
    drawFinalSymmetry();
  } else if (currentPhase === 11) {
    drawTimedPins();
  } else if (currentPhase === 12) {
    drawLevel1Finale();
  } else if (currentPhase === 13) {
    drawSplitLanes();
  } else if (currentPhase === 14) {
    drawDualPins();
  } else if (currentPhase === 15) {
    drawSimultaneous();
  } else if (currentPhase === 16) {
    drawTideCurrent();
  } else if (currentPhase === 17) {
    drawEbbFlood();
  } else if (currentPhase === 18) {
    drawReversePulse();
  } else if (currentPhase === 19) {
    drawShiftingAxes();
  } else if (currentPhase === 20) {
    drawSplitLanePins();
  } else if (currentPhase === 21) {
    drawFastRhythm();
  } else if (currentPhase === 22) {
    drawComplexDual();
  } else if (currentPhase === 23) {
    drawTideSymmetry();
  }

  pulses.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(158, 192, 255, ${p.alpha})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  });

  particles.forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = pt.life;
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  drawPlayer();
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
