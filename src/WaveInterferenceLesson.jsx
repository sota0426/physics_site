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
    for (let y = 0; y <= SOURCE_Y; y += 1) {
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
      const point = upperIntersection(firstRadius, secondRadius, sources);
      if (!point || point.y < 0 || point.x < 0 || point.x > WIDTH) continue;
      ctx.fillStyle = '#fff';
      dot(ctx, point, 8);
      ctx.fillStyle = '#693d92';
      dot(ctx, point, 5.5);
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
      <label>波長
        <select value={wavelength} onChange={event => setWavelength(Number(event.target.value))}>
          <option value={48}>短い</option>
          <option value={WAVELENGTH}>標準</option>
          <option value={96}>長い</option>
        </select>
      </label>
      <label>波源の間隔
        <select value={sourceSpacing} onChange={event => setSourceSpacing(Number(event.target.value))}>
          <option value={152}>狭い</option>
          <option value={SOURCES[1] - SOURCES[0]}>標準</option>
          <option value={248}>広い</option>
        </select>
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

function Dialogue({turns}) {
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

export default function WaveInterferenceLesson() {
  return <section className="huygens-page interference-page">
    <header className="huygens-hero">
      <h2>二つの波が出会うとき</h2>
      <p>点 P に届く波の位相を比べ、強め合う場所と弱め合う場所を見つけよう。</p>
    </header>
    <section className="huygens-step">
      <h3>1. 波源から離れると、位相が遅れる</h3>
      <Dialogue turns={[
        ['owl','それでは、いよいよ波の本番だ。干渉について学ぶぞ。これまでは、一直線上を逆向きに進む波が重なって、定常波ができる様子を見たな。今度は、水面のように二次元に広がる波を考えよう。水面上に点 P を一つ取って、そこに届く二つの波がどう重なるかを調べるぞ。'],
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
      <h3>2. 点 P に届いた二つの波を足す</h3>
      <Dialogue turns={[
        ['owl','今度は S₁ と S₂ を同位相で振動させよう。同じ速さ・同じ波長の波を出していても、点 P までの距離が違えば、届いた波の位相はずれる。'],
        ['ryota','波源ではそろっているのに、届いたところではずれるのか。'],
        ['owl','二つの針が同じ向きなら同位相で、山と山、谷と谷が重なる。正反対なら逆位相で、山と谷が重なる。この図では P に届いた波の振幅をどちらも A としているから、逆位相だとぴったり打ち消し合うぞ。'],
      ]}/>
      <PhaseLab/>
    </section>
    <section className="huygens-step">
      <h3>3. 位相差の条件を、経路差の条件に直す</h3>
      <Dialogue turns={[
        ['owl','点 P で最も強め合うのは、届いた二つの波が同位相のときだ。位相差が0でも、ちょうど何周かずれていても、針は同じ向きになるぞ。'],
      ]}/>
      <Equation>{'|\\theta_1-\\theta_2|=2\\pi n'}</Equation>
      <Dialogue turns={[
        ['owl','ここで n は 0、1、2、… だ。二つの波源は同位相で、波の速さと波長も同じだから、周期は共通だな。各波源から P までの距離を ℓ₁、ℓ₂ として、位相を書いてみよう。'],
      ]}/>
      <Equation>{'\\theta_1=2\\pi\\left(\\frac{t}{T}-\\frac{\\ell_1}{\\lambda}\\right)'}</Equation>
      <Equation>{'\\theta_2=2\\pi\\left(\\frac{t}{T}-\\frac{\\ell_2}{\\lambda}\\right)'}</Equation>
      <Dialogue turns={[
        ['owl','引き算すると、共通の時刻の項が消える。差の大きさを比べるために、絶対値をとろう。'],
      ]}/>
      <Equation>{'|\\theta_1-\\theta_2|=2\\pi\\frac{|\\ell_1-\\ell_2|}{\\lambda}'}</Equation>
      <Dialogue turns={[
        ['owl','この位相差を 2πn とおくと、距離の差の大きさが波長の整数倍なら強め合うと分かる。'],
        ['ryota','点 P を反対側に動かしたら、今度は ℓ₂ の方が長くなるよね。符号が変わっても、強め合うの？'],
        ['owl','そうだ。1周遅れても1周先に進んでいても、針は同じ向きだろう。どちらの経路が長くても、距離が何波長分違うかが分かるように、差に絶対値をつけるんだ。'],
        ['owl','上の図の「左 λ」と「右 λ」を比べてみろ。ℓ₁ と ℓ₂ が入れ替わっても、差の大きさは λ で、どちらでも針がそろうぞ。'],
      ]}/>
      <h4>最も強め合う条件</h4>
      <Equation>{'|\\ell_1-\\ell_2|=n\\lambda'}</Equation>
      <h4>最も弱め合う条件</h4>
      <Dialogue turns={[
        ['owl','逆位相になるのは、半周、1周半、2周半とずれたときだ。経路差に直すとこうなる。二つの波の振幅が等しければ、完全に打ち消し合うぞ。'],
      ]}/>
      <Equation>{'|\\ell_1-\\ell_2|=\\left(n+\\frac{1}{2}\\right)\\lambda'}</Equation>
      <p>どちらの式も n = 0、1、2、… 。</p>
      <Dialogue turns={[
        ['owl','今の経路差の式は、波源が同位相のときのものだ。波源どうしの位相が初めから違うなら、そのずれも距離による位相のずれと合わせて、点 P での位相差を求めるんだ。強め合う場所や弱め合う場所も変わるぞ。'],
      ]}/>
    </section>
    <section className="huygens-step alternate">
      <h3>4. 山が重なる点を結ぶと、強め合う線になる</h3>
      <Dialogue turns={[
        ['owl','点 P はもう十分見ただろう。今度は水面全体で、山と山が重なる場所を追ってみろ。'],
        ['ryota','紫の点が線に沿って動いてる。強め合う場所をつなぐと、二つの波源の間を通る曲線になるの？'],
        ['owl','真ん中をよく見ろ。まっすぐだろう。波源が同位相なら、両方から同じ距離にある点が、真ん中の直線に並ぶんだ。'],
        ['ryota','あ、真ん中だけまっすぐだ。じゃあ、左右の曲がった線は？'],
        ['owl','内側の曲線は経路差が1波長、その外側は2波長だ。どの線も、波源を結ぶ線分と交わる。この図では同位相にして見てみろ。'],
        ['ryota','じゃあ、3波長、4波長って、線はいくらでも増えるの？'],
        ['owl','近い方の波源から P までの道に、波源どうしを結ぶ区間を足してみろ。それで遠い方の波源からも P へ行ける。遠い方からまっすぐ行くならさらに短くなるから、経路差が波源の間隔を超えることはないぞ。'],
        ['ryota','じゃあ、波長を短くすれば、その間隔にもっと何波長分も入るのか。'],
        ['owl','そうだ。波源の間隔を広げても、入る波長の整数倍は増える。せっかく設定を変えられるんだ。両方試して、線の本数を数えてみろ。'],
      ]}/>
      <ConstructiveLociLab/>
    </section>
  </section>;
}
