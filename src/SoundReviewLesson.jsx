import React, {useEffect, useId, useState} from 'react';
import MathFormula from './MathFormula';
import {Dialogue, StepHeader} from './WaveInterferenceLesson';
import {LongitudinalTranslationLab} from './WaveMediumReviewLesson';

const nextLesson = '#/learn/part-3-chapter-2-section-1/part-3-chapter-2-section-1-lesson-20-A';

function InstrumentIllustration({position, caption}) {
  return <figure className="interference-lab huygens-dialogue" style={{maxWidth: 300, textAlign: 'center'}}>
    <div role="img" aria-label={caption} style={{
      aspectRatio: '716 / 733',
      backgroundImage: 'url(/assets/sound-review-instruments.png)',
      backgroundPosition: position,
      backgroundSize: '300% 100%',
      borderRadius: 12,
    }}/>
    <figcaption>{caption}</figcaption>
  </figure>;
}

const STRING_MIN_LENGTH = .1;
const STRING_MAX_LENGTH = 2.4;
const STRING_SCALE = 315 / STRING_MAX_LENGTH;
const PIPE_MAX_LENGTH = 1.2;
const PIPE_SCALE = 315 / PIPE_MAX_LENGTH;

function EndCorrectionFigure() {
  const correction = 24;
  const quarterWavelength = 104;
  const antinode = 32;
  const mouth = antinode + correction;
  const shortWall = antinode + quarterWavelength;
  const longWall = antinode + 3 * quarterWavelength;
  return <figure className="interference-lab huygens-dialogue" style={{maxWidth: 620}}>
    <svg viewBox="0 0 400 294" width="100%" role="img"
      aria-label="二つの閉管の左の開口端と開口端補正をそろえると、右の閉口端の位置の差 L₂ − L₁ が半波長になる。">
      <g fill="none" strokeDasharray="4 4">
        <path d={'M' + antinode + ' 105V158M' + mouth + ' 85V158'} stroke="#b85f1f"/>
        <path d={'M' + shortWall + ' 85V258M' + longWall + ' 211V258'} stroke="#618096"/>
      </g>
      {[1, 3].map((quarters, index) => {
        const y = 53 + index * 126;
        const effective = quarters * quarterWavelength;
        const wall = antinode + effective;
        return <g key={quarters} fill="currentColor" fontSize="12">
          <text x="32" y={y - 35}>{index === 0 ? '1回目：基本振動（λ/4）' : '2回目：3倍振動の形（3λ/4）'}</text>
          <rect x={antinode} y={y - 21} width={correction} height="42" fill="#ffebce"/>
          <path d={'M' + mouth + ' ' + (y - 21) + 'H' + wall + 'v42H' + mouth} fill="none" stroke="#315f72" strokeWidth="2"/>
          <path d={'M' + antinode + ' ' + y + 'H' + wall} stroke="#879ba4" strokeDasharray="3 4"/>
          <path d={sampleWave(x => -Math.cos(quarters * Math.PI * x / 2), y, 16, effective)}
            fill="none" stroke="#0e7490" strokeWidth="2" strokeDasharray="5 4" opacity=".75"/>
          <path d={sampleWave(x => Math.cos(quarters * Math.PI * x / 2), y, 16, effective)}
            fill="none" stroke="#0e7490" strokeWidth="2.4"/>
          <circle cx={wall} cy={y} r="3" fill="#315f72"/>
          <circle cx={antinode} cy={y - 16} r="3" fill="#b85f1f"/>
          <path d={'M' + mouth + ' ' + (y + 32) + 'H' + wall + 'm0 -5v10M' + mouth + ' ' + (y + 27) + 'v10'} stroke="#315f72"/>
          <path d={'M' + mouth + ' ' + (y + 32) + 'H' + antinode + 'm0 -5v10'} stroke="#b85f1f"/>
          <text x={(mouth + wall) / 2} y={y + 52} textAnchor="middle">{index === 0 ? 'L₁' : 'L₂'}</text>
          <text x={antinode + correction / 2} y={y + 52} textAnchor="middle" fill="#985000">Δℓ</text>
        </g>;
      })}
      <path d={'M' + shortWall + ' 252v12m0 -6H' + longWall + 'm0 -6v12'}
        fill="none" stroke="#0e7490" strokeWidth="2"/>
      <text x={(shortWall + longWall) / 2} y="280" textAnchor="middle" fill="#0e647b" fontSize="15" fontWeight="700">
        L₂ − L₁ = λ/2
      </text>
    </svg>
    <figcaption>左の開口端と補正 Δℓ をそろえると、右の閉口端までに増えた長さが半波長になる。青の破線は、実線の半周期後の変位。</figcaption>
  </figure>;
}

function sampleWave(displacement, baseline, amplitude, width, samples = 120) {
  return Array.from({length: samples + 1}, (_, i) => {
    const x = i / samples;
    return `${i ? 'L' : 'M'}${32 + width * x} ${baseline - amplitude * displacement(x)}`;
  }).join(' ');
}

function OpenEndFlowDiagram({stage}) {
  const id = useId();
  const pipeEnd = stage === 'inside' ? 305 : 172;
  const arrow = (color) => 'url(#' + id + color + ')';
  return <svg viewBox="0 0 320 106" aria-hidden="true">
    <defs>
      {['blue', 'orange'].map((color, i) => <marker key={color} id={id + color}
        viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0L10 5L0 10Z" fill={i === 0 ? '#0e7490' : '#b45512'}/>
      </marker>)}
    </defs>
    <path d={`M15 19H${pipeEnd}M15 87H${pipeEnd}`} stroke="#315f72" strokeWidth="3"/>
    {stage !== 'reflection' && [37, 53, 69].flatMap(y =>
      (stage === 'inside' ? [25, 49, 73, 94, 105, 116, 127, 138, 162, 186, 210, 234, 258, 282]
        : [25, 49, 73, 97, 121, 145]).map(x =>
        <circle key={x + '-' + y} cx={x} cy={y} r="2.2" fill="#8ca3ae"/>))}
    {stage === 'inside' && <path d="M146 53H279" stroke="#0e7490" strokeWidth="3" markerEnd={arrow('blue')}/>}
    {stage === 'outside' && <g fill="none" stroke="#0e7490" strokeWidth="2" markerEnd={arrow('blue')}>
      <path d="M177 53L253 10"/><path d="M177 53L281 29"/><path d="M177 53H296"/>
      <path d="M177 53L281 77"/><path d="M177 53L253 96"/>
    </g>}
    {stage === 'reflection' && <>
      <path d="M44 42H158" stroke="#0e7490" strokeWidth="2.5" markerEnd={arrow('blue')}/>
      <path d="M158 67H44" stroke="#b45512" strokeWidth="2.5" markerEnd={arrow('orange')}/>
      <text x="98" y="36" textAnchor="middle" fill="#0e7490" fontSize="11">入射波</text>
      <text x="98" y="81" textAnchor="middle" fill="#985000" fontSize="11">反射波</text>
      <path d="M188 37Q210 53 188 69M207 26Q246 53 207 80M226 16Q280 53 226 90"
        fill="none" stroke="#0e7490" strokeWidth="1.7" opacity=".7"/>
      <text x="268" y="100" textAnchor="middle" fill="#315f72" fontSize="11">外へ放射する波</text>
    </>}
  </svg>;
}

function OpenEndReflectionFlow() {
  const steps = [
    ['管内：一次元的に伝わる', 'inside', '管の壁が横への広がりを制限するので、細い管の中では音は主に管の軸に沿って進む。'],
    ['管外：三次元的に広がる', 'outside', '開口を出ると壁による制約がなくなり、音は空間に広がる。'],
    ['開口端：波の伝わる条件が急に変わる', null, '管の内外で媒質は同じ空気。波の広がり方が変わる開口端が、伝わる条件の境界になる。'],
    ['境界：音の一部が管内に戻る', 'reflection', '開口端で波の一部が反射し、残りの一部は管の外へ伝わる。'],
  ];
  return <ol className="acoustic-flow huygens-dialogue" aria-label="開口端で反射が生じるまで">
    {steps.map(([title, stage, description], index) => <li key={title}>
      <h4>{index + 1}．{title}</h4>
      {stage && <OpenEndFlowDiagram stage={stage}/>}
      <p>{description}</p>
    </li>)}
  </ol>;
}

function OpenEndReflectionLab() {
  const arrowId = useId();
  const [position, setPosition] = useState(.24);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    let previous;
    let frame;
    function tick(now) {
      if (previous !== undefined) {
        const elapsed = Math.min(now - previous, 50);
        setPosition(value => Math.min(1.84, value + elapsed / 4000));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  useEffect(() => {
    if (position >= 1.84) setPlaying(false);
  }, [position]);

  const pulse = offset => Math.abs(offset) < .24 ? .5 + .5 * Math.cos(Math.PI * offset / .24) : 0;
  const incoming = x => pulse(x - position);
  const reflected = x => .3 * pulse(x - (2 - position));
  const displacement = x => incoming(x) + reflected(x);
  const outsideWidth = 216;
  const transmitted = x => .7 * pulse(1 + x * outsideWidth / 200 - position);
  const radius = Math.max(0, (position - 1) * 200);
  const status = position < .78 ? '（１）管の中を、変位の山が右へ進む。'
    : position < 1.24 ? '（２）開口で音が外へ広がり始め、一部が管内へ反射する。'
    : '（３）音は外へ広がり、管内には変位の山が左向きに戻る。';

  return <section className="interference-lab huygens-dialogue">
    <h4>シミュレーション：開口端で変位の山が反射する</h4>
    <div className="wave-lab-controls">
      <button type="button" onClick={() => {
        if (position >= 1.84) setPosition(.24);
        setPlaying(value => !value);
      }}>{playing ? '一時停止' : '再生'}</button>
      <button type="button" onClick={() => {setPlaying(false); setPosition(.24);}}>最初から</button>
      <label>時間 <input type="range" min=".24" max="1.84" step=".001" value={position}
        onChange={event => {setPlaying(false); setPosition(Number(event.target.value));}}/></label>
    </div>
    <p>{status}</p>
    <svg viewBox="0 0 460 204" width="100%" role="img"
      aria-label="開口を示す縦の点線の左に管内の合成波を青、右に外へ進む波をオレンジで表示">
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0L10 5L0 10Z" fill="#b45512"/>
        </marker>
      </defs>
      <text x="32" y="22" fill="currentColor" fontSize="13">管の中</text>
      <text x="232" y="22" textAnchor="middle" fill="currentColor" fontSize="13">開口端</text>
      <text x="323" y="22" textAnchor="middle" fill="currentColor" fontSize="13">外の空気</text>
      <path d="M32 49h200M32 101h200" stroke="#315f72" strokeWidth="3"/>
      <path d="M232 30v162" stroke="#526f7b" strokeWidth="1.5" strokeDasharray="4 4"/>
      {Array.from({length: 50}, (_, i) => {
        const value = displacement((i + .5) / 50);
        return <rect key={i} x={32 + 4 * i} y="52" width="4.2" height="46"
          fill="#0e7490" opacity={.7 * value}/>;
      })}
      {position >= .78 && <g fill="none" stroke="#b45512" strokeWidth="1.7"
        opacity={Math.min(1, (position - .78) / .2) * Math.max(.25, 1 - radius / 180)}
        markerEnd={'url(#' + arrowId + ')'}>
        <path d="M234 72Q256 61 276 44"/>
        <path d="M234 75H285"/>
        <path d="M234 78Q256 89 276 106"/>
      </g>}
      {radius > 0 && <path d={'M232 ' + (75 - radius * .32) + ' A' + radius + ' ' + (radius * .32) + ' 0 0 1 232 ' + (75 + radius * .32)}
        fill="none" stroke="#b45512" strokeWidth="2.5" opacity={.8 / (1 + radius / 85)}/>}
      <text x="32" y="129" fill="currentColor" fontSize="12">空気の変位（上が右向き）</text>
      <line x1="32" x2={232 + outsideWidth} y1="166" y2="166" stroke="#a4b4ba"/>
      <path d={sampleWave(displacement, 166, 23, 200)} fill="none" stroke="#0e7490" strokeWidth="2.5"/>
      <path d={sampleWave(transmitted, 166, 23, outsideWidth)} transform="translate(200 0)"
        fill="none" stroke="#b45512" strokeWidth="2.5"/>
      <text x="32" y="191" fill="#0e6490" fontSize="12">管内の合成波</text>
      <text x="249" y="191" fill="#985000" fontSize="12">外へ進む波 →</text>
    </svg>
  </section>;
}

// Exact response of a damped mode driven by a sinusoid and released from rest.
export function drivenMode(frequency, drive, damping, force, time) {
  const natural = 2 * Math.PI * frequency;
  const omega = 2 * Math.PI * drive;
  const delta = natural ** 2 - omega ** 2;
  const loss = 2 * damping * omega;
  const denominator = delta ** 2 + loss ** 2;
  const a = force * delta / denominator;
  const b = force * loss / denominator;
  const damped = Math.sqrt(natural ** 2 - damping ** 2);
  const steady = a * Math.cos(omega * time) + b * Math.sin(omega * time);
  const transient = -a * Math.cos(damped * time)
    - (b * omega + damping * a) / damped * Math.sin(damped * time);
  return steady + Math.exp(-damping * time) * transient;
}

function resonancePowerRatio(frequency, drive, damping) {
  const natural = 2 * Math.PI * frequency;
  const omega = 2 * Math.PI * drive;
  const detuning = (natural - omega) * (natural + omega);
  const loss = 2 * damping * omega;
  // Average absorbed power divided by this mode's on-resonance power.
  return loss ** 2 / (detuning ** 2 + loss ** 2);
}

function ResonanceLab({string = false}) {
  const densityId = useId();
  const [length, setLength] = useState(string ? .8 : 1);
  const [mass, setMass] = useState(.4);
  const [temperature, setTemperature] = useState(15);
  const [closed, setClosed] = useState(true);
  const [drive, setDrive] = useState(string ? 20 : 85);
  const [driveRange, setDriveRange] = useState([5, 130]);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const tension = mass * 9.81;
  const linearDensity = .004;
  const speed = string ? Math.sqrt(tension / linearDensity) : 331 + .6 * temperature;
  const fundamental = speed / ((string || !closed ? 2 : 4) * length);
  const harmonics = string ? [1, 2, 3] : closed ? [1, 3, 5, 7, 9] : [1, 2, 3, 4, 5];
  const damping = .055 * 2 * Math.PI * fundamental;
  const ratio = drive / fundamental;
  const roundedRatio = Math.round(ratio);
  const closedEvenHarmonic = !string && closed && roundedRatio >= 2 && roundedRatio % 2 === 0
    && Math.abs(ratio - roundedRatio) <= .051 / fundamental + 1e-9;
  const closest = string ? Math.max(1, roundedRatio) : harmonics.reduce((best, n) =>
    Math.abs(n - ratio) <= Math.abs(best - ratio) ? n : best);
  const activeModes = string && closest > 3 ? [...harmonics, closest] : harmonics;
  const halfWavelength = speed / (2 * drive);
  const visibleHalfWaves = STRING_MAX_LENGTH / halfWavelength;
  const resonantLength = closest * halfWavelength / (string || !closed ? 1 : 2);
  const width = length * (string ? STRING_SCALE : PIPE_SCALE);
  const end = 32 + width;
  const targetFrequency = closest * fundamental;
  const powerRatio = resonancePowerRatio(targetFrequency, drive, damping);
  const isTuned = Math.abs(targetFrequency - drive) < targetFrequency * 1e-9;
  const resonanceScore = isTuned ? 100 : Math.min(99, Math.round(100 * powerRatio));
  const resonanceHighlight = resonanceScore >= 95
    ? {label: '非常に強い共鳴', color: '#08734b', background: '#d9f7e7'}
    : resonanceScore >= 80
      ? {label: '強い共鳴', color: '#985000', background: '#ffebce'}
      : {label: '振動数を合わせよう', color: '#405965', background: '#edf3f5'};

  useEffect(() => {
    if (!running) return;
    let frame;
    let previous;
    function tick(now) {
      if (previous !== undefined) {
        const scale = string ? .000035 : .00078 / Math.max(fundamental, drive);
        setTime(t => t + Math.min(now - previous, 50) * scale);
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, fundamental, drive, string]);

  const change = (setter, value) => {
    setter(value);
    setTime(0);
  };
  function tuneDrive(n) {
    const frequency = n * fundamental;
    if (string) {
      setDriveRange(([min, max]) => [Math.min(min, frequency), Math.max(max, Math.ceil(frequency))]);
    }
    change(setDrive, string ? frequency : Math.round(frequency * 10) / 10);
  }
  const response = activeModes.map(n => {
    const frequency = n * fundamental;
    const force = .75 * 2 * damping * 2 * Math.PI * fundamental * Math.sqrt(n);
    return drivenMode(frequency, drive, damping, force, time);
  });
  function displacement(x) {
    return activeModes.reduce((sum, n, index) => {
      const phase = Math.PI * n * x;
      const shape = string ? Math.sin(phase) : Math.cos(closed ? phase / 2 : phase);
      return sum + response[index] * shape;
    }, 0);
  }
  const pipeWaveNumber = n => Math.PI * n / (closed ? 2 : 1);
  // Magnify the motion while bounding compression so neighboring markers stay in order.
  const maxSlope = string ? 0 : harmonics.reduce(
    (bound, n, index) => bound + Math.abs(response[index]) * pipeWaveNumber(n), 0);
  const particleGain = Math.min(30, .8 * width / Math.max(maxSlope, 1e-9));
  function densityOpacity(x) {
    const slope = harmonics.reduce((sum, n, index) => {
      const k = pipeWaveNumber(n);
      const derivative = -Math.sin(k * x);
      return sum + response[index] * k * derivative;
    }, 0);
    const compression = -particleGain * slope / width;
    return .37 + .53 * Math.tanh(6 * compression);
  }
  const pipeReferenceWidth = Math.min(PIPE_MAX_LENGTH, resonantLength) * PIPE_SCALE;
  const pipeMarkers = Array.from({length: closest + 1}, (_, index) => ({
    x: index / closest,
    node: index % 2 === 1,
  }));

  return <section className="interference-lab huygens-dialogue">
    <h4>{string ? 'シミュレーション：おもりで張った弦を振動させる' : 'シミュレーション：気柱を振動させて共鳴を探す'}</h4>
    {!string && <fieldset className="sound-pipe-picker">
      <legend>管の種類を選ぶ</legend>
      <div>
        <button type="button" aria-pressed={closed} onClick={() => change(setClosed, true)}>
          <strong>閉管</strong><span>片側が閉じている · クラリネット</span>
        </button>
        <button type="button" aria-pressed={!closed} onClick={() => change(setClosed, false)}>
          <strong>開管</strong><span>両側が開いている · フルート</span>
        </button>
      </div>
    </fieldset>}
    <div className="wave-lab-controls">
      <button type="button" onClick={() => setRunning(on => !on)}>{running ? '一時停止' : '再生'}</button>
      <button type="button" onClick={() => {setRunning(false); setTime(0);}}>最初から</button>
    </div>
    <div style={{display: 'grid', gap: 8}}>
      {!string && <fieldset><legend>空気</legend>
        <label>温度：{temperature} °C{' '}
          <input type="range" min="-10" max="40" step="1" value={temperature}
            onChange={e => change(setTemperature, Number(e.target.value))}/>
        </label>
        <span> ／ 音の速さ：<strong>{speed.toFixed(1)} m/s</strong></span>
        <p>空気中の音速の近似：<MathFormula expression={'v\\approx 331+0.6t\\ \\mathrm{(m/s)}'}/>（<i>t</i> は摂氏温度）</p>
      </fieldset>}
      {string && <fieldset><legend>おもり</legend><label>質量：{mass.toFixed(2)} kg{' '}
        <input type="range" min=".1" max=".6" step=".01" value={mass} onChange={e => change(setMass, Number(e.target.value))}/>
      </label>
      <span> ／ 弦を伝わる波の速さ：<strong>{speed.toFixed(1)} m/s</strong></span></fieldset>}
      <fieldset><legend>{string ? '糸' : '気柱'}</legend>
      <label>長さ：{length.toFixed(2)} m{' '}
        <input type="range" min={string ? STRING_MIN_LENGTH : .45} max={string ? STRING_MAX_LENGTH : PIPE_MAX_LENGTH}
          step={string ? 'any' : '.01'} value={length} onChange={e => change(setLength, Number(e.target.value))}/>
      </label>
        {string && <div className="wave-lab-controls" aria-label="糸の長さを共鳴に合わせる">
          {harmonics.map(n => {
            const target = n * halfWavelength;
            const outOfRange = target < STRING_MIN_LENGTH || target > STRING_MAX_LENGTH;
            return <button key={n} type="button" disabled={outOfRange} onClick={() => change(setLength, target)}>
              {n === 1 ? '基本振動' : n + '倍振動'}
            </button>;
          })}
        </div>}
      </fieldset>
      <fieldset><legend>{string ? '加振器' : '音源'}</legend>
      <label style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8}}>
        <span>加える振動：<output style={{display: 'inline-block', width: '10ch', textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>{drive.toFixed(1)} Hz</output></span>
        <input type="range" min={string ? driveRange[0] : 5} max={string ? driveRange[1] : 1600} step={string ? 'any' : '0.1'} value={drive} onChange={e => change(setDrive, Number(e.target.value))}/>
        {!string && <span>（周期 {(1000 / drive).toFixed(1)} ms）</span>}
      </label>
        <div className="wave-lab-controls" aria-label="固有振動数を試す">
          {(string || !closed ? [1, 2, 3] : [1, 2, 3, 5]).map(n => <button key={n} type="button" onClick={() => tuneDrive(n)}>
            {n === 1 ? '基本振動' : string ? n + '倍振動' : `基本の${n}倍で加振`}
          </button>)}
        </div>
      </fieldset>
    </div>
    {!string && <p>基本振動数：<strong>{fundamental.toFixed(1)} Hz</strong> ／ 現在：基本振動数の {(drive / fundamental).toFixed(2)} 倍</p>}
    <div>
      <div style={{padding: '10px 14px', borderRadius: 12, background: resonanceHighlight.background, color: resonanceHighlight.color}}>
        共鳴率：<strong style={{fontSize: '1.25em'}}>{resonanceScore}%</strong> ／ <strong>{resonanceHighlight.label}</strong>
        <span>（{closest === 1 ? '基本振動' : closest + '倍振動'}）</span>
        <div role="meter" aria-label={closest + '倍振動の共鳴率'} aria-valuemin={0} aria-valuemax={100}
          aria-valuenow={resonanceScore} aria-valuetext={resonanceScore + '%、' + resonanceHighlight.label}
          style={{height: 10, borderRadius: 8, background: '#ffffffb3', overflow: 'hidden', marginTop: 6}}>
          <div style={{height: '100%', width: resonanceScore + '%', background: resonanceHighlight.color}}/>
        </div>
        {closedEvenHarmonic && <p>片側を閉じた管では、基本振動数の{roundedRatio}倍では共鳴しない。</p>}
      </div>
      <p>共鳴する長さ（灰色）：{resonantLength.toFixed(2)} m</p>
    </div>
    <svg viewBox={string ? '-60 0 460 190' : '-60 0 460 215'} width="100%" role="img" aria-label={string ? '固定されたメートル目盛り上に青い糸と、半波長ごとに節が現れる灰色の波を表示。' : '左のスピーカーから管の開口端に音を送る。管内に空気の疎密、下に変位のグラフを表示。'}>
      {string ? <>
        <rect x="-52" y="45" width="38" height="40" rx="6" fill="#315f72"/>
        <path d="M-43 65h6l8-7v14l-8-7m13-6q5 6 0 12" fill="none" stroke="white" strokeWidth="2"/>
        <path d="M-9 65h28m-5-4 5 4-5 4" fill="none" stroke="#315f72" strokeWidth="2"/>
        <text x="-52" y="103" fontSize="12" fill="currentColor">加振器</text>
        <path d={`M32 65h${width}`} stroke="#8399a1" strokeDasharray="4 4"/>
        <circle cx="32" cy="65" r="4" fill="#315f72"/>
        <circle cx={end} cy="65" r="7" fill="#315f72"/>
        <path d={`M${end + 7} 65v54`} stroke="#315f72" strokeWidth="2"/>
        <rect x={end - 4} y="119" width="22" height={12 + mass * 25} rx="3" fill="#547985"/>
        {[0, .6, 1.2, 1.8, STRING_MAX_LENGTH].map(mark => {
          const x = 32 + mark * STRING_SCALE;
          return <g key={mark} fill="currentColor" fontSize="11" textAnchor="middle">
            <path d={'M' + x + ' 103v6'} stroke="#8399a1"/>
            <text x={x} y="123">{mark} m</text>
          </g>;
        })}
        {[-1, 1].map(sign => <path key={sign}
          d={sampleWave(x => sign * Math.sin(Math.PI * visibleHalfWaves * x), 65, 26.25 / Math.sqrt(closest),
            315, Math.max(120, Math.ceil(visibleHalfWaves * 16)))}
          fill="none" stroke="#7d858d" strokeOpacity=".48" strokeWidth="1.8"/>)}
        {Array.from({length: Math.floor(visibleHalfWaves)}, (_, i) =>
          <circle key={i} cx={32 + (i + 1) * halfWavelength * STRING_SCALE} cy="65" r="2" fill="#7d858d" opacity=".55"/>)}
        <path d={sampleWave(displacement, 65, 35, width, Math.max(120, closest * 16))} fill="none" stroke="#0e7490" strokeWidth="2.5"/>
        <text x="32" y="159" fontSize="12" fill="currentColor">波が進む速さ（同じ時間尺度）</text>
        <line x1="32" x2="347" y1="175" y2="175" stroke="#8399a1" strokeDasharray="4 4"/>
        <circle cx={32 + 315 * ((2 * time * speed / STRING_MAX_LENGTH) % 1)} cy="175" r="5" fill="#b85f1f"/>
      </> : <>
        <g transform="translate(0 -17)">
          <rect x="-52" y="45" width="38" height="40" rx="6" fill="#315f72"/>
          <path d="M-43 65h6l8-7v14l-8-7m13-6q5 6 0 12" fill="none" stroke="white" strokeWidth="2"/>
          <path d="M-9 65h28m-5-4 5 4-5 4" fill="none" stroke="#315f72" strokeWidth="2"/>
          <text x="-52" y="103" fontSize="12" fill="currentColor">音源</text>
        </g>
        <defs>
          <linearGradient id={densityId}>
            {Array.from({length: 81}, (_, i) =>
              <stop key={i} offset={i / 80} stopColor="#34434e" stopOpacity={Math.max(.015, densityOpacity(i / 80))}/>)}
          </linearGradient>
        </defs>
        <rect x="32" y="29" width={width} height="38" rx="8" fill={'url(#' + densityId + ')'}/>
        <path d={`M32 26H${end}${closed ? 'v44' : `M${end} 70`}H32`} fill="none" stroke="#315f72" strokeWidth="2"/>
        {Array.from({length: 27}, (_, i) => {
          const x = (i + 1) / 28;
          return <circle key={i} cx={32 + width * x + particleGain * displacement(x)} cy="48"
            r="2.4" fill="#253f51" stroke="#fff" strokeWidth=".7"/>;
        })}
        {pipeMarkers.map(({x, node}, i) => {
          const equilibrium = 32 + width * x;
          const color = node ? '#0873a2' : '#a94e0e';
          return <g key={i}>
            <circle cx={equilibrium} cy="48" r="5.5" fill="white" fillOpacity=".6" stroke={color} strokeWidth="1.3"/>
            <circle cx={equilibrium + particleGain * displacement(x)} cy="48" r="3.4" fill={color} stroke="white" strokeWidth=".8"/>
          </g>;
        })}
        <text x="32" y="17" fill="currentColor" fontSize="12">開口端</text>
        <text x={end} y="17" textAnchor="end" fill="currentColor" fontSize="12">{closed ? '閉口端' : '開口端'}</text>
        <text x="32" y="101" fill="currentColor" fontSize="12">空気の変位（右向きが＋）</text>
        <path d="M32 143h315" stroke="#8399a1" strokeDasharray="4 4"/>
        {[-1, 1].map(sign => <path key={sign}
          d={sampleWave(x => {
            const phase = Math.PI * closest * x * (pipeReferenceWidth / PIPE_SCALE) / resonantLength;
            return sign * Math.cos(closed ? phase / 2 : phase);
          }, 143, 24, pipeReferenceWidth)}
          fill="none" stroke="#7d858d" strokeOpacity=".55" strokeWidth="1.8"/>)}
        {resonantLength <= PIPE_MAX_LENGTH &&
          <line x1={32 + pipeReferenceWidth} x2={32 + pipeReferenceWidth} y1="113" y2="173" stroke="#7d858d" strokeDasharray="3 4"/>}
        <path d={sampleWave(displacement, 143, 32, width)} fill="none" stroke="#0e7490" strokeWidth="2.5"/>
        {[0, .3, .6, .9, PIPE_MAX_LENGTH].map(mark => {
          const x = 32 + mark * PIPE_SCALE;
          return <g key={mark} fill="currentColor" fontSize="11" textAnchor="middle">
            <line x1={x} x2={x} y1="186" y2="192" stroke="#8399a1"/>
            <text x={x} y="207">{mark} m</text>
          </g>;
        })}
      </>}
    </svg>
    {!string && <p>濃い灰色ほど密、白に近いほど疎。<strong style={{color: '#0873a2'}}>青は節</strong>、<strong style={{color: '#a94e0e'}}>オレンジは腹</strong>の位置。共鳴すると、節の粒はほとんど動かず、腹の粒は左右に大きく動く。</p>}
    {!string && <p>{closed ? '片側を閉じた管は 1・3・5…倍で共鳴する。2倍や4倍でも試してみよう。' : '両側が開いた管は 1・2・3…倍で共鳴する。'}</p>}
  </section>;
}

export default function SoundReviewLesson() {
  return <section className="huygens-page interference-page">
    <header className="huygens-hero">
      <h2>音と振動を振り返る</h2>
      <p>空気を伝わる音と、弦や管の中にできる定常波をつなげよう。</p>
    </header>
    <section className="huygens-step alternate">
      <StepHeader number="1" kicker="NATURAL FREQUENCY AND RESONANCE" title="固有振動と共鳴：ブランコはいつ大きく揺れる？">小さな力でも、揺れに合わせて押せばエネルギーを少しずつ渡せる。</StepHeader>
      <Dialogue turns={[
        ['owl','ブランコを少し引いて手を離すと、自分のリズムで往復する。これが固有振動で、1秒あたりの往復の回数が固有振動数だ。弦や気柱には、形の違う固有振動がいくつもあるぞ。'],
        ['ryota','ブランコが前へ進むときに毎回前向きに押せば、押す力が小さくてもだんだん大きく揺れるね。'],
        ['owl','そうだ。揺れと同じ周期で押せば、動きを助けるタイミングが続き、エネルギーを少しずつ渡せる。外から加える振動数が固有振動数に近いと、振幅が大きくなる。これを共鳴という。振動数がずれると押すタイミングもずれ、揺れを助けるときと妨げるときができるぞ。'],
      ]}/>
    </section>
    <section className="huygens-step">
      <StepHeader number="2" kicker="LONGITUDINAL WAVES" title="縦波：空気の密な部分と疎な部分が伝わる">空気の振動方向と、音の進む方向を比べよう。</StepHeader>
      <Dialogue turns={[
        ['owl','スピーカーの膜が前へ動くと、すぐ前の空気が押されて密になる。膜が後ろへ動くと、空気は疎になる。これが繰り返されて、圧力の高いところと低いところが伝わっていくぞ。'],
        ['ryota','音が右へ進むなら、空気の粒は右へ流れていくの？'],
        ['owl','空気の粒は元の位置のまわりを左右に振動する。振動と波の進む向きが平行だから縦波だ。ひもの横波では、この二つの向きが垂直だったな。'],
        ['ryota','密なところから次の密なところまでが波長 λ。1秒間の振動の回数が振動数 f だから、音速は v = fλ だ。同じ空気中なら、振動数が大きい高い音ほど波長が短いね。'],
      ]}/>
      <div className="longitudinal-explanation huygens-dialogue">
        <span>縦波の読み替え</span>
        <h4>実際の左右運動を、上下の変位グラフで表している</h4>
        <LongitudinalTranslationLab/>
      </div>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="3" kicker="VIBRATING STRINGS" title="弦の振動：固定した両端が節になる">ギターの弦を短く押さえると、なぜ音が高くなる？</StepHeader>
      <InstrumentIllustration position="left" caption="ギター：両端を支えられた弦が振動する。"/>
      <Dialogue turns={[
        ['owl','張った弦をはじくと、弦を進む波は両端で反射する。行きと帰りの波が重なって、振動しない節と、大きく振動する腹の位置が決まる。これが定常波だ。'],
        ['ryota','固定された端は動けないから、両端とも節だね。いちばん低い振動では真ん中に腹が一つできる。'],
      ]}/>
      <ResonanceLab string/>
      <h4>補足：弦を伝わる波の速さ</h4>
      <div className="interference-equation"><MathFormula expression={'v=\\sqrt{\\frac{S}{\\rho}},\\qquad S\\simeq mg'} display/></div>
      <Dialogue turns={[
        ['owl','そのとき弦の長さ L に半波長が収まる。弦を伝わる波の速さを一定とすれば、押さえて振動する部分を短くすると、波長が短くなり、振動数は上がる。'],
        ['ryota','半波長が二つ、三つと入る振動もあって、振動数は基本振動の2倍、3倍になるんだね。'],
        ['owl','おもりを重くすると張力 S が増す。弦を横にずらしたときに戻そうとする力が強くなり、波は速く進む。オレンジの目印で比べてみろ。'],
        ['ryota','分母の ρ は、弦1 m あたりの質量、つまり線密度なんだね。同じ張力なら、線密度が大きい弦ほど波はゆっくり進む。'],
        ['owl','面密度は、膜などの1 m² あたりの質量だ。幅が一定の薄い帯なら、面密度に幅を掛けると線密度になる。この弦のモデルでは線密度を 4 g/m に固定しているぞ。'],
      ]}/>
    </section>
    <section className="huygens-step">
      <StepHeader number="4" kicker="AIR COLUMNS" title="気柱の振動：開口端と閉口端で変位が違う">管の中の空気も、反射した波と重なって定常波を作る。</StepHeader>
      <Dialogue turns={[
        ['owl','管の中の空気の柱を気柱という。管の中で進む音と端で反射した音が重なり、気柱の固有振動数に近い振動を加えると大きく響く。これが気柱の共鳴だ。'],
        ['ryota','フルートもクラリネットも管だけど、同じように響くの？'],
        ['owl','フルートは吹き口が外の空気に開いていて、反対側も開いているとみなせる。だから開管の例だ。クラリネットはリードのある吹き口側が音の反射に対して閉じた端に近く、反対側は開いている。こちらは片側を閉じた管として考えられるぞ。'],
      ]}/>
      <InstrumentIllustration position="right" caption="フルート：吹き口と、開いた音孔または管の端を開口端とみなせる。"/>
      <Dialogue turns={[
        ['ryota','壁で閉じている端では、空気がその先へ動けないから、変位はゼロ。そこが節なんだね。'],
        ['owl','そうだ。開いた端には空気の動きを止める壁がなく、その付近で空気が大きく振動する。ここでは開口端を変位の腹として扱おう。だから閉管では片端が節で反対側が腹、開管では両端が腹になる。'],
        ['ryota','いちばん低い音なら、閉管には節から腹までの4分の1波長が入る。開管には腹から次の腹までの半波長が入るんだね。'],
        ['owl','下のボタンで閉管と開管を切り替え、端にある粒の動きを比べよう。次に基本振動の2倍や3倍で加振して、どちらが強く響くか確かめてみろ。'],
      ]}/>
      <ResonanceLab/>
      <Dialogue turns={[
        ['ryota','閉管は基本振動の2倍で押してもあまり揺れないのに、3倍ではよく揺れるね。両端が開いた管だと、2倍でも揺れる。'],
        ['owl','閉管では片端を節、もう一方を腹にする必要がある。管に入るのは波長の4分の1、4分の3、4分の5……だ。両端が開いた管は、両端を腹にして半波長を一つ、二つ、三つと入れられる。'],
      ]}/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="5" kicker="END CORRECTION" title="開口端補正：変位の腹は管の少し外にできる">二つの共鳴の長さを引き算すると、開口端補正が消える。</StepHeader>
      <Dialogue turns={[
        ['ryota','さっきは、開口端が変位の腹だと考えたよね。実際も管の端ぴったりなの？'],
        ['owl','実際には管のすぐ外の空気も一緒に揺れるから、変位の腹は開口端より少し外にできる。このずれを開口端補正 Δℓ と呼ぶ。閉口端の節から腹までは、測った気柱の長さ L より Δℓ だけ長いんだ。'],
        ['owl','同じ管に同じ振動数の音を当て、気柱の長さだけを変えてみよう。最初に響く長さを L₁、次に響く長さを L₂ とすると、どう違う？'],
      ]}/>
      <EndCorrectionFigure/>
      <Dialogue turns={[
        ['ryota','最初は L₁ ＋ Δℓ が4分の1波長。次は L₂ ＋ Δℓ が4分の3波長だ。2番目の共鳴だけど、閉管だから振動の形は3倍振動なんだね。'],
        ['owl','そうだ。同じ管の開口部を使い、音の振動数も同じだから、二つの Δℓ は同じとみなせる。長い方から短い方を引くと、補正が消えて半波長だけが残るぞ。'],
        ['ryota','じゃあ、測った長さの差 L₂ − L₁ を2倍すれば、Δℓ を測らなくても波長が分かる！'],
      ]}/>
      <div className="interference-equation"><MathFormula expression={'\\lambda=2(L_2-L_1)'} display/></div>
    </section>
    <section className="huygens-step">
      <StepHeader number="6" kicker="REFLECTION AT AN OPEN END" title="補足：壁のない開口端で、なぜ音が反射する？">管の中と外では、空気の動きやすさが違う。</StepHeader>
      <Dialogue turns={[
        ['ryota','開口端補正があるってことは、管の外の空気まで動いているんだよね。でも、壁がないのにどうして波が戻ってくるの？ 管の中と外で圧力や密度が違って、それが壁みたいに働くのかな。'],
        ['owl','管の内外は同じ空気だから、音が来る前の圧力や密度はほぼ同じだ。細い管の中では音が主に軸方向へ進むが、外では三次元的に広がる。波の伝わる条件が開口で急に変わり、音の一部が管内へ戻るんだ。'],
        ['ryota','同じ材質でも、太さの違う弦をつなぐと境目で波が反射するのと似ているね。開口端にも、波の伝わり方が変わる境目がある。'],
      ]}/>
      <OpenEndReflectionFlow/>
      <OpenEndReflectionLab/>
      <Dialogue turns={[
        ['ryota','管に戻る波がわずかでも、次の波がちょうどいいタイミングで来れば、振幅は少しずつ大きくなるの？'],
        ['owl','そうだ。音源から来る波と、管を往復して戻る波が毎回強め合えば、音源から少しずつエネルギーを受け取れる。気柱の固有振動数に近いと、同じ位相の波が重なっていき、管の中で定在波が育つんだ。'],
        ['ryota','なるほど。ちょっとずつブランコを揺らしていく感じだ。'],
      ]}/>
      <p><a className="secondary" href={nextLesson}>次へ：音の性質</a></p>
    </section>
  </section>;
}
