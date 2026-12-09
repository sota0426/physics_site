import React, {useEffect, useRef, useState} from 'react';
import MathFormula from './MathFormula';
import SotaCharacter from './SotaCharacter';
import './huygens-principle.css';
import './wave-interference.css';

const PERIOD = 2 * Math.PI;
const WAVELENGTH = 64;
const SINGLE_WAVELENGTH = 2 * WAVELENGTH;
const STEPS_PER_PERIOD = 8;
const WIDTH = 640;
const HEIGHT = 320;
const PAIR_HEIGHT = 168;
const PLOT_HEIGHT = 174;
const SOURCES = [220, 420];
const SOURCE_Y = 265;
const PAIR_HALF_SEPARATION = .55 * WAVELENGTH;
const PAIR_SOURCES = [WIDTH / 2 - PAIR_HALF_SEPARATION, WIDTH / 2 + PAIR_HALF_SEPARATION];
const PAIR_SOURCE_Y = 132;
// Both paths to the midpoint are 10λ/8, so the first arrival lands on a time step.
const PAIR_CENTER_DISTANCE = 10 * WAVELENGTH / STEPS_PER_PERIOD;
const PAIR_POINT_Y = PAIR_SOURCE_Y - Math.sqrt(PAIR_CENTER_DISTANCE ** 2 - PAIR_HALF_SEPARATION ** 2);
const COLORS = ['#13758f', '#aa5018', '#693d92'];
const cycle = value => ((value % 1) + 1) % 1;
const format = value => String(Math.round(value * 100) / 100);
const phaseAt = (time, delay) => time + 1e-9 >= delay ? Math.max(0, time - delay) : null;
const displacementAt = (time, delay) => Math.sin(PERIOD * (phaseAt(time, delay) ?? 0));

function dyadicFraction(numerator, denominator) {
  while (denominator > 1 && numerator % 2 === 0) {
    numerator /= 2;
    denominator /= 2;
  }
  return denominator === 1 ? String(numerator) : '\\frac{' + numerator + '}{' + denominator + '}';
}

function pointForDifference(cycles, y, sources = SOURCES, sourceY = SOURCE_Y, wavelength = WAVELENGTH) {
  const c = (sources[1] - sources[0]) / 2;
  const a = cycles * wavelength / 2;
  // Intersect the constant-path-difference hyperbola with the observation line.
  return {x: (sources[0] + sources[1]) / 2 + a * Math.sqrt(1 + (sourceY - y) ** 2 / (c ** 2 - a ** 2)), y};
}

function upperIntersection(firstRadius, secondRadius, sources) {
  const separation = sources[1] - sources[0];
  const offset = (firstRadius ** 2 - secondRadius ** 2 + separation ** 2) / (2 * separation);
  const heightSquared = firstRadius ** 2 - offset ** 2;
  if (heightSquared < 0) return null;
  return {x: sources[0] + offset, y: SOURCE_Y - Math.sqrt(heightSquared)};
}

const SINGLE_POINTS = ['P', 'Q', 'R', 'S'].map((name, index) => {
  const quarterWavelengths = index + 1;
  const length = quarterWavelengths / 4;
  return {
    x: SOURCES[0] + length * SINGLE_WAVELENGTH * .8,
    y: SOURCE_Y - length * SINGLE_WAVELENGTH * .6,
    name,
    length,
    quarterWavelengths,
  };
});
const PAIR_POINTS = [
  [-1, '左 λ'],
  [-.5, '左 λ/2'],
  [-.25, '左 λ/4'],
  [0, '中央 0'],
  [.25, '右 λ/4'],
  [.5, '右 λ/2'],
  [1, '右 λ'],
].map(([cycles, label]) => ({
  ...pointForDifference(cycles, PAIR_POINT_Y, PAIR_SOURCES, PAIR_SOURCE_Y),
  cycles, label,
}));

function dot(ctx, {x, y}, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, PERIOD);
  ctx.fill();
}

function wavefrontRadii(time, phase, wavelength, maxRadius) {
  const limit = Math.min(time * wavelength + 1e-7, maxRadius);
  const radii = [];
  for (let radius = cycle(time - phase) * wavelength; radius <= limit; radius += wavelength) {
    radii.push(radius);
  }
  return radii;
}

function drawInterferenceLines(ctx, sources, wavelength, orderOffset, maxTravel, weak) {
  const maxDifference = (sources[1] - sources[0]) / wavelength;
  const firstOrder = Math.floor(-maxDifference - orderOffset) + 1;
  const lastOrder = Math.ceil(maxDifference - orderOffset) - 1;
  ctx.save();
  ctx.strokeStyle = weak ? '#946519' : '#693d92';
  ctx.lineWidth = 2.5;
  ctx.setLineDash(weak ? [6, 6] : []);
  for (let order = firstOrder; order <= lastOrder; order++) {
    ctx.beginPath();
    let started = false;
    for (let y = 0; y <= HEIGHT; y += 1) {
      const point = pointForDifference(order + orderOffset, y, sources, SOURCE_Y, wavelength);
      if (sources.some(x => Math.hypot(point.x - x, SOURCE_Y - y) > maxTravel)) continue;
      if (started) ctx.lineTo(point.x, y);
      else ctx.moveTo(point.x, y);
      started = true;
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawConstructiveLoci(ctx, time, showLines, showWeakLines, sources, wavelength, secondPhaseOffset) {
  if (time === 0) return;
  const waveTravel = time * wavelength;
  if (showWeakLines) {
    drawInterferenceLines(ctx, sources, wavelength, .5 - secondPhaseOffset, waveTravel, true);
  }
  if (showLines) {
    drawInterferenceLines(ctx, sources, wavelength, -secondPhaseOffset, waveTravel, false);
  }
  const firstRadii = wavefrontRadii(time, .25, wavelength, WIDTH + HEIGHT);
  const secondRadii = wavefrontRadii(time, .25 - secondPhaseOffset, wavelength, WIDTH + HEIGHT);
  for (const firstRadius of firstRadii) {
    for (const secondRadius of secondRadii) {
      const upper = upperIntersection(firstRadius, secondRadius, sources);
      if (!upper || upper.x < 0 || upper.x > WIDTH) continue;
      const lower = {x: upper.x, y: 2 * SOURCE_Y - upper.y};
      for (const point of upper.y === lower.y ? [upper] : [upper, lower]) {
        if (point.y < 0 || point.y > HEIGHT) continue;
        ctx.fillStyle = '#fff';
        dot(ctx, point, 8);
        ctx.fillStyle = '#693d92';
        dot(ctx, point, 5.5);
      }
    }
  }
}

function WaveMap({point, candidates = [], time, paired, showLoci = false, showLines = true, showWeakLines = true, lociWavelength = WAVELENGTH, sourceSpacing = SOURCES[1] - SOURCES[0], secondPhaseOffset = 0}) {
  const ref = useRef(null);
  const compact = paired && !showLoci;
  const height = compact ? PAIR_HEIGHT : HEIGHT;
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.clearRect(0, 0, WIDTH, height);
    ctx.save();
    if (!paired) {
      ctx.translate(114, 263);
      ctx.scale(1.4, 1.4);
      ctx.translate(-SOURCES[0], -SOURCE_Y);
    }
    const sources = showLoci ? [WIDTH / 2 - sourceSpacing / 2, WIDTH / 2 + sourceSpacing / 2]
      : compact ? PAIR_SOURCES : SOURCES.slice(0, 1);
    const sourceY = compact ? PAIR_SOURCE_Y : SOURCE_Y;
    const wavelength = showLoci ? lociWavelength : compact ? WAVELENGTH : SINGLE_WAVELENGTH;
    ctx.globalAlpha = .06;
    if (time > 0) {
      sources.forEach((x, index) => {
        ctx.fillStyle = COLORS[index];
        dot(ctx, {x, y: sourceY}, Math.min(time * wavelength, WIDTH + height));
      });
    }
    sources.forEach((x, index) => {
      ctx.strokeStyle = COLORS[index];
      ctx.lineWidth = 2;
      for (const [phase, dash, opacity] of [[.25, [], .56], [.75, [6, 5], .38]]) {
        ctx.setLineDash(dash);
        ctx.globalAlpha = opacity;
        const emissionPhase = phase - (index === 1 ? secondPhaseOffset : 0);
        for (const radius of wavefrontRadii(time, emissionPhase, wavelength, WIDTH + height)) {
          ctx.beginPath();
          ctx.arc(x, sourceY, radius, 0, PERIOD);
          ctx.stroke();
        }
      }
    });
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    if (showLoci) drawConstructiveLoci(ctx, time, showLines, showWeakLines, sources, wavelength, secondPhaseOffset);
    if (compact) {
      ctx.strokeStyle = '#9fb4bd';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(PAIR_POINTS[0].x - 18, PAIR_POINT_Y);
      ctx.lineTo(PAIR_POINTS.at(-1).x + 18, PAIR_POINT_Y);
      ctx.stroke();
    }
    if (!paired) {
      ctx.strokeStyle = '#5c727e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(SOURCES[0], SOURCE_Y);
      const farthest = SINGLE_POINTS.at(-1);
      ctx.lineTo(farthest.x, farthest.y);
      ctx.stroke();
    }
    ctx.font = 'bold 25px sans-serif';
    ctx.textAlign = 'center';
    sources.forEach((x, index) => {
      ctx.strokeStyle = COLORS[index];
      ctx.fillStyle = COLORS[index];
      ctx.lineWidth = 3;
      if (point && paired) {
        ctx.globalAlpha = .8;
        ctx.beginPath();
        ctx.moveTo(x, sourceY);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      dot(ctx, {x, y: sourceY}, compact ? 7 : 9);
      ctx.fillText(paired ? ['S₁', 'S₂'][index] : 'O', x, sourceY + 29);
    });
    candidates.forEach(candidate => {
      ctx.fillStyle = '#fff';
      dot(ctx, candidate, 8);
      ctx.fillStyle = candidate.name && phaseAt(time, candidate.length) !== null ? COLORS[0] : '#526a76';
      dot(ctx, candidate, candidate.name ? 6 : 4.5);
      if (candidate.name) {
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText(candidate.name, candidate.x + 11, candidate.y + 20);
      }
    });
    if (point) {
      ctx.fillStyle = '#fff';
      dot(ctx, point, 12);
      ctx.fillStyle = '#253744';
      dot(ctx, point, 9);
      ctx.font = 'bold 19px sans-serif';
      ctx.fillText('P', point.x, point.y - 14);
    }
    ctx.restore();
  }, [point, candidates, time, paired, compact, height, showLoci, showLines, showWeakLines, lociWavelength, sourceSpacing, secondPhaseOffset]);
  return <canvas ref={ref} width={WIDTH} height={height} className="interference-map"
    role="img" aria-label={showLoci ? '山どうしが重なる点と、その通り道' : paired ? '水平に並ぶ七つの候補点と、選択した観測点 P' : '波源 O と、右斜めに並ぶ観測点 P、Q、R、S'}/>;
}

function PhaseDial({label, value, color, children}) {
  const angle = cycle(value ?? 0);
  return <div className={'interference-dial' + (value === null ? ' waiting' : '')} style={{'--phase-color': color}}>
    <strong>{label}</strong>
    <div className="interference-clock" aria-hidden="true">
      <i style={{transform: 'rotate(' + (-360 * angle) + 'deg)'}}/>
    </div>
    <span>{value === null ? '未到達' : (Math.round(angle * 360) % 360) + '°'}</span>
    {children}
  </div>;
}

function DisplacementPlot({first, second, time}) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.clearRect(0, 0, WIDTH, PLOT_HEIGHT);
    const left = 65, right = WIDTH - 30;
    const windowLength = 5;
    const start = Math.max(0, Math.ceil(time - windowLength));
    const xAt = t => left + (right - left) * (t - start) / windowLength;
    const wave1 = t => displacementAt(t, first);
    const wave2 = t => displacementAt(t, second);
    const baseline = 73;
    const yAt = displacement => baseline - 28 * displacement;
    ctx.strokeStyle = '#e4eef1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let offset = 1; offset <= windowLength; offset++) {
      const x = xAt(start + offset);
      ctx.moveTo(x, yAt(2));
      ctx.lineTo(x, yAt(-2));
    }
    ctx.stroke();
    ctx.strokeStyle = '#b5cad3';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, yAt(2));
    ctx.lineTo(left, yAt(-2));
    ctx.moveTo(left, baseline);
    ctx.lineTo(right, baseline);
    ctx.stroke();

    [wave1, wave2, t => wave1(t) + wave2(t)].forEach((signal, index) => {
      ctx.fillStyle = COLORS[index];
      ctx.strokeStyle = COLORS[index];
      ctx.lineWidth = index === 2 ? 4 : 3;
      // Offset the dashes so both colors stay visible when the waves coincide.
      ctx.setLineDash(index === 2 ? [] : [10, 10]);
      ctx.lineDashOffset = index === 1 ? 10 : 0;
      ctx.beginPath();
      ctx.moveTo(left, yAt(signal(start)));
      for (let step = 1; step <= 240; step++) {
        const t = start + (time - start) * step / 240;
        ctx.lineTo(xAt(t), yAt(signal(t)));
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(xAt(time), yAt(signal(time)), index === 2 ? 5 : 3.5, 0, PERIOD);
      ctx.fill();
    });
    ctx.fillStyle = '#315f72';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'right';
    for (const [amplitude, label] of [[2, '+2A'], [0, '0'], [-2, '−2A']]) {
      ctx.fillText(label, left - 9, yAt(amplitude) + 7);
    }
    ctx.textAlign = 'center';
    for (let offset = 0; offset <= windowLength; offset++) {
      const t = start + offset;
      ctx.fillText(t === 0 ? '0' : t === 1 ? 'T' : t + 'T', xAt(t), 158);
    }
    ctx.textAlign = 'left';
  }, [first, second, time]);
  return <figure className="interference-plot">
    <div className="interference-legend interference-plot-legend">
      {['波1', '波2', '合成波'].map((label, index) =>
        <span key={label}><i className={index < 2 ? 'trough' : ''} style={{borderColor: COLORS[index]}}/>{label}</span>
      )}
    </div>
    <canvas ref={ref} width={WIDTH} height={PLOT_HEIGHT} role="img" aria-label="同じ座標軸に重ねた波1、波2、合成波。波1と波2は破線、合成波は実線。"/>
  </figure>;
}

function useWaveClock() {
  const [steps, setSteps] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [playbackRun, setPlaybackRun] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => setSteps(value => value + 1), 1000);
    return () => window.clearInterval(interval);
  }, [playing, playbackRun]);
  return {
    steps,
    time: steps / STEPS_PER_PERIOD,
    playing,
    toggle: () => setPlaying(value => !value),
    advance: () => {setPlaying(false); setSteps(value => value + 1);},
    reset: () => {setPlaying(false); setSteps(0);},
    restart: () => {
      setSteps(0);
      setPlaybackRun(value => value + 1);
      setPlaying(true);
    },
  };
}

function PlaybackButtons({clock}) {
  return <>
    <button type="button" onClick={clock.toggle}>{clock.playing ? '一時停止' : clock.time === 0 ? '波を発生' : '再生'}</button>
    <button type="button" onClick={clock.advance}>T/8 進む</button>
    <button type="button" onClick={clock.reset} disabled={clock.time === 0}>最初へ</button>
    <span className="interference-time">
      <MathFormula expression={'t=\\frac{' + clock.steps + '}{' + STEPS_PER_PERIOD + '}T'}/>
    </span>
  </>;
}

function WavefrontLegend({showLoci = false}) {
  return <div className="interference-legend">
    <span><i/>山</span><span><i className="trough"/>谷</span><span><i className="leading"/>波が届いた範囲</span>
    {showLoci && <>
      <span><i className="overlap"/>山と山が重なる点</span>
      <span><i className="weak-locus"/>弱め合う位置</span>
    </>}
  </div>;
}

function SingleSourceLab() {
  const clock = useWaveClock();
  return <div className="interference-lab interference-single">
    <div className="wave-phase-controls"><PlaybackButtons clock={clock}/></div>
    <div className="interference-map-panel">
      <WavefrontLegend/>
      <WaveMap candidates={SINGLE_POINTS} time={clock.time}/>
    </div>
    <div className="interference-dials interference-single-dials">
      <PhaseDial label="波源 O" value={clock.time} color="#315f72">
        <small>距離 0</small><small>位相の基準</small>
      </PhaseDial>
      {SINGLE_POINTS.map(({name, length, quarterWavelengths}) =>
        <PhaseDial key={name} label={'点 ' + name} value={phaseAt(clock.time, length)} color={COLORS[0]}>
          <small>O から <MathFormula expression={(quarterWavelengths === 4 ? '' : dyadicFraction(quarterWavelengths, 4)) + '\\lambda'}/></small>
          <small>位相は <MathFormula expression={(quarterWavelengths === 2 ? '' : dyadicFraction(quarterWavelengths, 2)) + '\\pi'}/> 遅れる</small>
        </PhaseDial>
      )}
    </div>
  </div>;
}

function PhaseLab() {
  const candidates = PAIR_POINTS;
  const [selected, setSelected] = useState(Math.floor(candidates.length / 2));
  const point = candidates[selected];
  const clock = useWaveClock();
  const {time} = clock;
  const [first, second] = PAIR_SOURCES.map(x => Math.hypot(x - point.x, PAIR_SOURCE_Y - point.y) / WAVELENGTH);
  const firstPhase = phaseAt(time, first);
  const secondPhase = phaseAt(time, second);
  const bothArrived = firstPhase !== null && secondPhase !== null;
  const difference = Math.abs(point.cycles);
  const amplitude = 2 * Math.abs(Math.cos(Math.PI * difference));
  const status = amplitude < 1e-8 ? '逆位相・打ち消し合う'
    : 2 - amplitude < 1e-8 ? '同位相・最も強め合う' : '位相がずれている';

  return <div className="interference-lab interference-paired">
    <div className="wave-phase-controls">
      <PlaybackButtons clock={clock}/>
    </div>
    <p className="interference-point-label" id="interference-position-label">点 P の位置と経路差</p>
    <div className="wave-phase-controls interference-point-options" role="group" aria-labelledby="interference-position-label">
      {candidates.map(({label}, index) =>
        <button type="button" key={label} aria-pressed={selected === index} onClick={() => {
          setSelected(index);
          clock.restart();
        }}>
          {label}
        </button>
      )}
    </div>
    <div className="interference-map-panel">
      <WavefrontLegend/>
      <WaveMap point={point} candidates={candidates} time={time} paired/>
    </div>
    <div className="interference-reading">
      <div className="interference-dials">
        <PhaseDial label="波1の位相" value={firstPhase} color={COLORS[0]}/>
        <PhaseDial label="波2の位相" value={secondPhase} color={COLORS[1]}/>
      </div>
      <DisplacementPlot first={first} second={second} time={time}/>
    </div>
    <div className="interference-measure">
      <span>ℓ₁ ≈ {format(first)}λ　ℓ₂ ≈ {format(second)}λ</span>
      <span>|ℓ₁ − ℓ₂| = {format(difference)}λ</span>
      {bothArrived ? <>
        <span>|θ₁ − θ₂| = {format(2 * difference)}π</span>
        <strong>{status}（合成振幅 {difference === .25 ? '≈' : '='} {format(amplitude)}A）</strong>
      </> : <strong>{firstPhase !== null ? '波1だけが到達' : secondPhase !== null ? '波2だけが到達' : 'どちらの波も未到達'}</strong>}
    </div>
  </div>;
}

function ConstructiveLociLab() {
  const clock = useWaveClock();
  const [showLines, setShowLines] = useState(true);
  const [showWeakLines, setShowWeakLines] = useState(true);
  const [wavelength, setWavelength] = useState(WAVELENGTH);
  const [sourceSpacing, setSourceSpacing] = useState(SOURCES[1] - SOURCES[0]);
  const [secondPhaseOffset, setSecondPhaseOffset] = useState(0);
  return <div className="interference-lab">
    <div className="wave-phase-controls">
      <PlaybackButtons clock={clock}/>
    </div>
    <div className="interference-loci-settings">
      <label className="interference-range-control">
        <span>波長 <output>{format(wavelength / WAVELENGTH)}倍（標準比）</output></span>
        <input type="range" min="24" max="144" step="1" value={wavelength}
          aria-valuetext={format(wavelength / WAVELENGTH) + '倍（標準比）'}
          onChange={event => setWavelength(Number(event.target.value))}/>
      </label>
      <label className="interference-range-control">
        <span>波源の間隔 <output>{format(sourceSpacing / (SOURCES[1] - SOURCES[0]))}倍（標準比）</output></span>
        <input type="range" min="96" max="320" step="1" value={sourceSpacing}
          aria-valuetext={format(sourceSpacing / (SOURCES[1] - SOURCES[0])) + '倍（標準比）'}
          onChange={event => setSourceSpacing(Number(event.target.value))}/>
      </label>
      <label>波源どうしの位相
        <select value={secondPhaseOffset} onChange={event => setSecondPhaseOffset(Number(event.target.value))}>
          <option value={0}>同位相</option>
          <option value={.5}>逆位相</option>
        </select>
      </label>
    </div>
    <div className="interference-loci-visibility" role="group" aria-label="通り道の表示">
      <label className="interference-check">
        <input type="checkbox" checked={showLines} onChange={event => setShowLines(event.target.checked)}/>
        <i className="strong-locus" aria-hidden="true"/>
        <span>強め合う点の通り道</span>
      </label>
      <label className="interference-check">
        <input type="checkbox" checked={showWeakLines} onChange={event => setShowWeakLines(event.target.checked)}/>
        <i className="weak-locus" aria-hidden="true"/>
        <span>弱め合う点の通り道</span>
      </label>
    </div>
    <div className="interference-map-panel">
      <WavefrontLegend showLoci/>
      <WaveMap time={clock.time} paired showLoci showLines={showLines} showWeakLines={showWeakLines} lociWavelength={wavelength} sourceSpacing={sourceSpacing} secondPhaseOffset={secondPhaseOffset}/>
    </div>
    <p className="interference-note">紫の点は、同じ時刻に二つの山が届く位置。紫の実線は強め合う位置を、黄土色の破線は二つの波が届くと弱め合う位置を示す。</p>
    <p className="interference-note">{secondPhaseOffset === 0
      ? '波源が同位相なら、経路差が 0、λ、2λ、… の位置で強め合う。'
      : '波源が逆位相なら、経路差が λ/2、3λ/2、5λ/2、… の位置で強め合う。中央では山と谷が重なる。'}</p>
  </div>;
}

export function Dialogue({turns}) {
  return <div className="concept-dialogue-list huygens-dialogue">
    {turns.map(([speaker, text], index) => <div key={index} className={'concept-dialogue-turn ' + speaker + (speaker === 'owl' ? ' strong' : '')}>
      {speaker === 'owl' ? <img src="/assets/vector-owl.png" alt="案内役のフクロウ"/> : <SotaCharacter/>}
      <div><p>{text}</p></div>
    </div>)}
  </div>;
}

function Equation({children}) {
  return <div className="interference-equation"><MathFormula expression={children} display/></div>;
}

export function StepHeader({number, kicker, title, children}) {
  return <header className="huygens-step-header">
    <b>{number}</b>
    <div><span>{kicker}</span><h3>{title}</h3><p>{children}</p></div>
  </header>;
}

export default function WaveInterferenceLesson() {
  return <section className="huygens-page interference-page">
    <header className="huygens-hero">
      <h2>二つの波が出会うとき</h2>
      <p>点 P に届く波の位相を比べ、強め合う場所と弱め合う場所を見つけよう。</p>
    </header>
    <section className="huygens-step">
      <StepHeader number="1" kicker="PHASE DELAY" title="波源から離れると、位相が遅れる">波源からの距離を、位相の遅れに換算しよう。</StepHeader>
      <Dialogue turns={[
        ['owl','それでは、いよいよ波の本番だ。干渉について学ぶぞ。これまでは、一直線上を逆向きに進む波が重なって、定在波ができる様子を見たな。今度は、水面のように二次元に広がる波を考えよう。水面上に点を一つ取って、そこに届く二つの波がどう重なるかを調べるぞ。'],
        ['ryota','水面のどこかに点 P を決めて、そこでの揺れを見るんだね。まず何を調べればいいの？'],
      ]}/>
      <Dialogue turns={[
        ['owl','まずは波源を原点 O に一つ置いて、右斜めに並ぶ P、Q、R、S を比べよう。正弦波の式で学んだ位相の遅れは、波が水面を円形に広がるときも使えるぞ。'],
        ['ryota','斜めに並んでいるときは、どの距離を測るの？'],
        ['owl','原点 O と各点をまっすぐ結んだ距離 ℓ だ。波長一つ分の距離なら、波が届くまでに1周期かかる。だから、その点の位相は原点より2π遅れる。'],
      ]}/>
      <p>到着までの時間は ℓ/v。これを周期 T で割ると、何周分遅れるかが分かる。vT = λ だから、その遅れは ℓ/λ 周だ。P から S まで、原点よりも位相がどれだけ遅れているかを見比べよう。</p>
      <SingleSourceLab/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="2" kicker="SUPERPOSITION" title="点 P に届いた二つの波を足す">位相の針と、波を足したときの振幅を見比べよう。</StepHeader>
      <Dialogue turns={[
        ['owl','今度は S₁ と S₂ を同位相で振動させよう。同じ速さ・同じ波長の波を出していても、点 P までの距離が違えば、届いた波の位相はずれる。'],
        ['ryota','波源ではそろっているのに、届いたところではずれるのか。'],
        ['owl','二つの針が同じ向きなら同位相で、山と山、谷と谷が重なる。正反対なら逆位相で、山と谷が重なる。この図では P に届いた波の振幅をどちらも A としているから、逆位相だとぴったり打ち消し合うぞ。'],
      ]}/>
      <PhaseLab/>
    </section>
    <section className="huygens-step">
      <StepHeader number="3" kicker="PHASE DIFFERENCE" title="位相の差で、強め合う条件を表現する">位相の差が何周分なら、針の向きがそろう？</StepHeader>
      <Dialogue turns={[
        ['owl','点 P で最も強め合うのは、届いた二つの波が同位相のときだ。'],
        ['ryota','つまり、二つの波の位相が θ₁ = θ₂ になっているってことだね。'],
        ['owl','悪くない。ただ、答えはそれ以外にもあるだろう。位相の針は一周すれば元の向きに戻る。片方がちょうど1周遅れてても針は同じ向きになる。'],
        ['ryota','あ、そうか。ぴったり何周かずれていればいいんだ。つまり、２つの差を考えて、 θ₁ - θ₂ = 2π でも良いってことだ。'],
        ['owl','そのとおり、ただこれはちょうど１周差の時だけを表現している。別に何周遅れれても良いわけだから、整数 n（n=0,1,2,...)を表してみよう。'],
        ['ryota','θ₁ - θ₂ = 2πn ってわけだ。いいね。'],        
        ['owl','そのとおり。ただし、さらに追加だ。必ずしもθ₁の方が大きいわけではない。２つの位相の差の「大きさ」を考慮したいから、マイナスにならないように絶対値をつける。これで条件式の出来上がりだ。'],
      ]}/>
      <Equation>{'|\\theta_1-\\theta_2|=2\\pi n'}</Equation>
      <figure style={{ maxWidth: 360, margin: '1rem auto', textAlign: 'center' }}>
        <svg viewBox="0 0 360 124" width="100%" role="img" aria-label="2本の位相の針はどちらも右を向いている。片方が1周遅れても針の向きは同じ。">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".45">
            <circle cx="85" cy="52" r="32"/>
            <circle cx="275" cy="52" r="32"/>
          </g>
          <g fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M85 52h24m-6-5 6 5-6 5" stroke="#0e7490"/>
            <path d="M275 52h24m-6-5 6 5-6 5" stroke="#a21caf"/>
          </g>
          <g fill="currentColor" textAnchor="middle" fontSize="15">
            <text x="85" y="108">位相 θ₁</text>
            <text x="275" y="108">位相 θ₂</text>
            <text x="180" y="57">1周差（2π）</text>
          </g>
        </svg>
        <figcaption>1周ずれても、針は同じ向き。</figcaption>
      </figure>
      <Dialogue turns={[
       ['ryota','おお、式がスッキリしたね。つまり、強め合う条件は「２つの位相の差がちょうど2πの整数倍である」ということか。'],
        ['owl','その通り。本来はここで終わっても良いんだけどな、なかなか位相というものを扱うのは難しいから、もっと簡単なもので比較する方法も覚えておこう。'],         
       ['ryota','どういうこと？'],
        ['owl','例えば、家から学校までに向かうルートが２つあったとする。まっすぐ進むルートと、ぐるっと遠回りするルートお前ならどっちの道で学校にむかう？'],         
       ['ryota','？？？　そりゃまっすぐ進むルートでしょ。当たり前じゃん。'],
        ['owl','ふっ、無知な人間ほど疑問を持たないよな。俺は別に「両方とも同じ速さで進む」なんて一言も言ってないぜ。まっすぐ進むルートはすごく渋滞しているかもしれないだろ。比較するべきは時間であって距離ではない。'], 
       ['ryota','...（なんじゃこいつ、きもっ）'],
        ['owl','まあとにかく、お前のように人は距離で比較することに慣れているわけだ。それは今回も同様だ。「２つの波が同じ速さ、同じ周期で進む」という条件においては、２つの波は距離だけで比較することができる。ということで、距離の差で表す式を作っていくぞ。'], 
       ['ryota','...（もっと普通に教えられただろ。教育者として失格だろ、こいつ）'],
      ]}/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="4" kicker="PATH DIFFERENCE" title="強め合う条件を「距離の差」で表現する">二つの波源から点 P までの距離を比べよう。</StepHeader>
      <Dialogue turns={[
        ['owl','じゃあ、強め合う条件を、位相の差から距離の差で表す式に直してみよう。前に、波源から距離 x だけ離れた点での位相は、2π(t/T − x/λ) と表せただろ。これを使うぞ。S₁、S₂ それぞれから点 P までの距離を ℓ₁、ℓ₂ として、x に入れてみよう。'],
      ]}/>
      <Equation>{'\\theta_1=2\\pi\\left(\\frac{t}{T}-\\frac{\\ell_1}{\\lambda}\\right)'}</Equation>
      <Equation>{'\\theta_2=2\\pi\\left(\\frac{t}{T}-\\frac{\\ell_2}{\\lambda}\\right)'}</Equation>
      <Dialogue turns={[
        ['owl','θ₁ - θ₂の式にこれらを代入する。すると、共通の時刻の項が消える。'],
        ['ryota','２つの波の周期が同じだから消えるんだね。'],
        ['owl','つまり、整えるとこのようになる。'],        
      ]}/>
      <div className="interference-equation interference-equation-pair">
        <MathFormula expression={'|\\theta_1-\\theta_2|=2\\pi\\frac{|\\ell_1-\\ell_2|}{\\lambda}'} display/>
      </div>
      <Dialogue turns={[
        ['owl','この式と、強め合う条件「θ₁ - θ₂ = 2πn」の式を合わせる。']
      ]}/>
      <div className="interference-equation interference-equation-pair">
        <MathFormula expression={'2\\pi\\frac{|\\ell_1-\\ell_2|}{\\lambda}=2\\pi n'} display/>
      </div>      
      <Dialogue turns={[
        ['owl','最後に式を整える。両辺の2πを約分すると、出来上がりだ。']
      ]}/>
      <Equation>{'|\\ell_1-\\ell_2|=n\\lambda'}</Equation>
      <figure style={{ maxWidth: 360, margin: '1rem auto', textAlign: 'center' }}>
        <svg viewBox="0 0 360 182" width="100%" role="img" aria-label="S₁ から P までが3波長、S₂ から P までが2波長で、差は λ。">
          <path d="M300 44v96M60 54v105M140 120v39" fill="none" stroke="currentColor" strokeDasharray="4 4" opacity=".4"/>
          <g fill="none" strokeWidth="3">
            <path d="M60 54 Q80 26 100 54 T140 54 T180 54 T220 54 T260 54 T300 54" stroke="#0e7490"/>
            <path d="M140 120 Q160 92 180 120 T220 120 T260 120 T300 120" stroke="#a21caf"/>
          </g>
          <path d="M60 151v10m0-5h80m0-5v10" fill="none" stroke="currentColor"/>
          <g fill="currentColor" textAnchor="middle" fontSize="15">
            <text x="60" y="33">S₁</text>
            <text x="140" y="99">S₂</text>
            <text x="315" y="59">P</text>
            <text x="315" y="125">P</text>
            <text x="100" y="177">差は λ</text>
          </g>
        </svg>
        <figcaption>点 P までの距離の差は、ちょうど1波長。</figcaption>
      </figure>

      <Dialogue turns={[
        ['ryota','おお、これまたシンプルな形だ。距離と波長だけで表現できてる。'],
        ['owl','そうだ。これが２つの波の距離の差（経路差）で表したバージョンだ。「経路差が波長の整数倍のとき、２つの波は強め合う」と表現できる。'],
        ['ryota','ちょうど一周差して同じところにいる、みたいな感じだね。確かに角度とか難しいこと考えなくていいから、この方が理解しやすいかも。'],
        ['owl','だろ？　だから、普段はこれを使うことの方が多い。ただし、「２つの波が周期や波長が同じである」という条件で出来上がった式だということを忘れるなよ。同じ速さだから、距離だけで比較できるんだ。'],
        ['ryota','オーケー。'],
      ]}/>

      <h4>最も強め合う条件（波源が同位相の場合）</h4>
      <Equation>{'|\\ell_1-\\ell_2|=n\\lambda'}</Equation>
      <figure style={{ maxWidth: 360, margin: '1rem auto', textAlign: 'center' }}>
        <svg viewBox="0 0 360 166" width="100%" role="img" aria-label="S₁ から点 P までの距離は ℓ₁、S₂ から点 P までの距離は ℓ₂。">
          <g fill="none" strokeWidth="3" strokeLinecap="round">
            <path d="M46 116L211 44" stroke="#0e7490"/>
            <path d="M307 116L211 44" stroke="#a21caf"/>
          </g>
          <g fill="currentColor" textAnchor="middle" fontSize="15">
            <circle cx="46" cy="116" r="4"/>
            <circle cx="307" cy="116" r="4"/>
            <circle cx="211" cy="44" r="4"/>
            <text x="46" y="139">S₁</text>
            <text x="307" y="139">S₂</text>
            <text x="211" y="30">P</text>
            <text x="106" y="73">ℓ₁</text>
            <text x="279" y="77">ℓ₂</text>
          </g>
        </svg>
        <figcaption>経路差は ℓ₁ と ℓ₂ の差の大きさ。</figcaption>
      </figure>

    </section>
    <section className="huygens-step">
      <StepHeader number="5" kicker="DESTRUCTIVE INTERFERENCE" title="最も弱め合う条件">山と谷が重なるとき、経路差はいくらになる？</StepHeader>
      <Dialogue turns={[
        ['owl','じゃあ、点 P で最も弱め合うとき、二つの位相の針はどんな向きだ？'],
        ['ryota','正反対だね。片方の山と、もう片方の谷が重なる。半周ずれていればいいんだ。'],
        ['owl','そうだ。そこからさらに1周、2周ずれても針は正反対のままだ。1波長で1周分ずれるから、距離の差はどうなる？'],
        ['ryota','半波長、1波長半、2波長半……。波長の整数倍に、半波長を足せばいいんだ！'],
      ]}/>
      <Equation>{'|\\ell_1-\\ell_2|=\\left(n+\\frac{1}{2}\\right)\\lambda'}</Equation>
      <Dialogue turns={[
        ['ryota','弱め合う式も、強め合う式と同じく n = 0、1、2、… なんだね。弱め合う式で n = 0 なら、経路差は半波長か。'],
        ['owl','そのとおり。点 P に届いた二つの波の振幅が等しければ、逆位相のときに完全に打ち消し合うぞ。'],
      ]}/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="6" kicker="OUT-OF-PHASE SOURCES" title="補足：波源が初めから逆位相なら？">波源での半周のずれも、点 P での位相差に効いてくる。</StepHeader>
      <Dialogue turns={[
        ['owl','ここまでの経路差の式は、波源が同位相の場合だ。今度は S₁ が山を出すときに、S₂ が谷を出すとしよう。点 P までの距離が同じなら、どうなる？'],
        ['ryota','山と谷が同時に届くから、経路差がゼロでも弱め合うね。'],
        ['owl','そうだ。じゃあ、片方の経路が半波長長かったら？'],
        ['ryota','波源で半周ずれていて、進む間にもう半周分ずれる。位相の針が同じ向きになるから、今度は強め合うんだ。'],
        ['owl','そのとおり。波源が逆位相なら、距離の差が波長の整数倍のときに弱め合い、整数倍に半波長を足した長さのときに強め合う。次の図でも、波源の位相を切り替えて確かめてみろ。'],
      ]}/>
    </section>
    <section className="huygens-step">
      <StepHeader number="7" kicker="INTERFERENCE PATTERN" title="山が重なる点を結ぶと、強め合う線になる">点 P を動かして、強め合う点の並びを追ってみよう。</StepHeader>
      <Dialogue turns={[
        ['owl','今度は水面全体で、山と山が重なる場所を追ってみよう。まず波源を「同位相」にして、紫の点の動きを見てみろ。'],
      ]}/>
      <ConstructiveLociLab/>
      <Dialogue turns={[
        ['ryota','紫の点が線に沿って動いてる。強め合う場所をつなぐと、二つの波源の間を通る曲線になるの？'],
        ['owl','真ん中をよく見ろ。まっすぐだろう。波源が同位相なら、両方から同じ距離にある点が、真ん中の直線に並ぶんだ。'],
        ['ryota','あ、真ん中だけまっすぐだ。じゃあ、左右の曲がった線は？'],
        ['owl','波源が同位相なら、内側の曲線は経路差が1波長、その外側は2波長だ。どの線も、波源を結ぶ線分と交わるぞ。'],
        ['ryota','じゃあ、3波長、4波長って、線はいくらでも増えるの？'],
        ['owl','近い方の波源から P までの道に、波源どうしを結ぶ区間を足してみろ。それで遠い方の波源からも P へ行ける。遠い方からまっすぐ行くならさらに短くなるから、経路差が波源の間隔を超えることはないぞ。'],
        ['ryota','じゃあ、波長を短くすれば、その間隔にもっと何波長分も入るのか。'],
        ['owl','そうだ。波源の間隔を広げても、入る波長の整数倍は増える。せっかく設定を変えられるんだ。両方試して、線の本数を数えてみろ。'],
      ]}/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="8" kicker="SUMMARY" title="まとめ">波源でのずれと経路差から、点 P での重なり方を判断しよう。</StepHeader>
      <Dialogue turns={[
        ['owl','今日のまとめだ。点 P までに片方が1波長分だけ余計に進むと、位相はどれだけずれる？'],
        ['ryota','ちょうど1周、つまり2πだね。波源が同位相なら、経路差が波長の整数倍のときに山と山が重なって最も強め合う。'],
      ]}/>
      <Equation>{'|\\ell_1-\\ell_2|=n\\lambda'}</Equation>
      <Dialogue turns={[
        ['owl','そこから半波長ずれると、山と谷が重なって最も弱め合う。点 P に届く二つの波の振幅が等しければ、完全に打ち消し合うぞ。'],
      ]}/>
      <Equation>{'|\\ell_1-\\ell_2|=\\left(n+\\frac{1}{2}\\right)\\lambda'}</Equation>
      <Dialogue turns={[
        ['ryota','どちらの式も n = 0、1、2、… だね。波源が逆位相なら、初めから半周ずれているから、経路差で見た強め合う条件と弱め合う条件が入れ替わる。'],
        ['owl','そうだ。最後に、同じ経路差になる点をつないでみろ。波源が同位相なら、経路差ゼロの強め合う点は真ん中の直線に並び、1波長、2波長と差があるところには曲線ができるんだ。'],
      ]}/>
    </section>
  </section>;
}
