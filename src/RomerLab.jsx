import React, {useEffect, useState} from 'react';

const minutesPerDay = 1440;
const minutesPerAu = 8.32;
const ioPeriod = (42 * 60 + 28) / minutesPerDay;
const observationCount = 32;
const orbitScale = 35;
const sun = {x: 245, y: 190};

function orbit(radius, period, phase, day) {
  const angle = phase + 2 * Math.PI * day / period;
  return {x: radius * Math.cos(angle), y: radius * Math.sin(angle)};
}

const earthAt = day => orbit(1, 365.25, -Math.PI / 6, -day);
const jupiterAt = day => orbit(5.2, 4332.6, 0, -day);
const distanceBetween = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const pointOnDiagram = point => ({x: sun.x + point.x * orbitScale, y: sun.y + point.y * orbitScale});

function observationAt(index) {
  const emitted = index * ioPeriod;
  const origin = jupiterAt(emitted);
  let arrival = emitted;
  for (let i = 0; i < 3; i++) {
    arrival = emitted + distanceBetween(origin, earthAt(arrival)) * minutesPerAu / minutesPerDay;
  }
  return {emitted, arrival, origin, travelMinutes: (arrival - emitted) * minutesPerDay};
}

const observations = Array.from({length: observationCount + 1}, (_, index) => observationAt(index));
const firstTravel = observations[0].travelMinutes;
const lastDelay = observations.at(-1).travelMinutes - firstTravel;
const graphTop = Math.ceil(lastDelay / 2) * 2;
const xOnGraph = day => 54 + day / (observationCount * ioPeriod) * 440;
const yOnGraph = delay => 124 - delay / graphTop * 83;
const lightStage = .72;
const playbackMs = 22000;

export default function RomerLab() {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const index = Math.min(Math.floor(position), observationCount);
  const stage = position - index;
  const {emitted, arrival, origin, travelMinutes} = observations[index];
  const arrived = position >= index + lightStage;
  const completedIndex = arrived ? index : index - 1;
  const transit = Math.min(1, stage / lightStage);
  const nextEmission = observations[index + 1]?.emitted ?? arrival;
  // Slow down the flight itself and speed up the interval until the next eclipse.
  const day = arrived ? arrival + (nextEmission - arrival) * (stage - lightStage) / (1 - lightStage)
    : emitted + (arrival - emitted) * transit;
  const earth = pointOnDiagram(earthAt(day));
  const jupiter = pointOnDiagram(jupiterAt(day));
  const start = pointOnDiagram(origin);
  const destination = pointOnDiagram(earthAt(arrival));
  const light = {x: start.x + (destination.x - start.x) * transit, y: start.y + (destination.y - start.y) * transit};
  const ioAngle = Math.atan2(origin.y, origin.x) + (day - emitted) / ioPeriod * 2 * Math.PI;
  const delay = travelMinutes - firstTravel;
  const recorded = observations.slice(0, completedIndex + 1);
  const delayCurve = recorded.map(({emitted: dayOfEmission, travelMinutes: minutes}, i) =>
    (i ? 'L' : 'M') + xOnGraph(dayOfEmission) + ' ' + yOnGraph(minutes - firstTravel)).join(' ');
  const maxPosition = observationCount + lightStage;

  useEffect(() => {
    if (!playing) return;
    let frame;
    let previous;
    function tick(now) {
      if (previous !== undefined) {
        setPosition(value => Math.min(maxPosition, value + (now - previous) * maxPosition / playbackMs));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, maxPosition]);

  const finished = position >= maxPosition;
  const running = playing && !finished;

  return <section className="interference-lab romer-lab">
    <h4>シミュレーション：イオを時計にして光の遅れを測る</h4>
    <p>イオは約42時間28分ごとに木星の影から出る。地球で最初の光を受け取った時刻を基準に、同じ間隔で次の光も届くと予報してみよう。</p>
    <div className="wave-lab-controls">
      <button type="button" onClick={() => {
        if (finished) setPosition(0);
        setPlaying(!running);
      }}>{running ? '一時停止' : '再生'}</button>
      <button type="button" onClick={() => {setPlaying(false); setPosition(0);}}>最初から</button>
      <label>イオが影から出る {index + 1} 回目
        <input type="range" min="0" max={maxPosition} step="any" value={position}
          onChange={event => {setPlaying(false); setPosition(Number(event.target.value));}}/>
      </label>
    </div>
    <svg viewBox="0 0 540 226" width="100%" role="img"
      aria-label="地球と木星は太陽を回り、イオは木星を回る。黄色い光が木星のそばから地球に届く。">
      <rect x="8" y="8" width="524" height="210" rx="12" fill="#eef5f8"/>
      <path d="M63 190A182 182 0 0 1 427 190" fill="none" stroke="#c0d3dc" strokeDasharray="4 4"/>
      <circle cx={sun.x} cy={sun.y} r={orbitScale} fill="none" stroke="#85a4b1"/>
      <circle cx={sun.x} cy={sun.y} r="8" fill="#eaa72d"/>
      <text x={sun.x - 14} y={sun.y + 4} textAnchor="end" fontSize="13" fill="#294956">太陽</text>
      {!arrived && <line x1={start.x} y1={start.y} x2={destination.x} y2={destination.y} stroke="#a96c08" strokeDasharray="4 4"/>}
      <circle cx={jupiter.x} cy={jupiter.y} r="23" fill="none" stroke="#85a4b1"/>
      <circle cx={jupiter.x} cy={jupiter.y} r="10" fill="#9c6448"/>
      <circle cx={jupiter.x + 23 * Math.cos(ioAngle)} cy={jupiter.y + 23 * Math.sin(ioAngle)} r="4" fill="#704c92"/>
      <text x={jupiter.x} y={jupiter.y - 31} textAnchor="middle" fontSize="13" fill="#294956">木星とイオ</text>
      <circle cx={earth.x} cy={earth.y} r="7" fill="#14748f"/>
      <text x={earth.x} y={earth.y - 14} textAnchor="middle" fontSize="13" fill="#294956">地球</text>
      {!arrived && <circle cx={light.x} cy={light.y} r="6" fill="#ffcb50" stroke="#875700" strokeWidth="2"/>}
      {arrived && <circle cx={earth.x} cy={earth.y} r="12" fill="none" stroke="#d99118" strokeWidth="3"/>}
      <text x="23" y="32" fontSize="14" fill="#294956">黄色の点：イオが影から出たことを伝える光</text>
    </svg>
    <p>光の到着まで <strong>{travelMinutes.toFixed(1)} 分</strong>。{arrived
      ? '予報との差は ' + delay.toFixed(1) + ' 分。光の移動時間の変化を予報に足すと、モデルでの到着と一致する。'
      : '光は地球へ移動中。到着すると、予報との差がグラフに記録される。'}</p>
    <svg viewBox="0 0 540 181" width="100%" role="img" aria-label="観測を続けると、一定の周期で届くという予報からの遅れが増えるグラフ。">
      <text x="16" y="20" fontSize="14" fontWeight="700" fill="#294956">予報より遅れた時間（分）</text>
      <path d="M54 41V124H494" stroke="#638a9b" fill="none"/>
      {[0, graphTop / 2, graphTop].map(tick => <g key={tick}>
        <line x1="54" x2="494" y1={yOnGraph(tick)} y2={yOnGraph(tick)} stroke="#d3e1e7"/>
        <text x="46" y={yOnGraph(tick) + 4} textAnchor="end" fontSize="13" fill="#294956">{tick}</text>
      </g>)}
      <path d={delayCurve} stroke="#14748f" strokeWidth="3" fill="none"/>
      {recorded.at(-1) && <circle cx={xOnGraph(recorded.at(-1).emitted)} cy={yOnGraph(recorded.at(-1).travelMinutes - firstTravel)} r="5" fill="#14748f"/>}
      {[0, 20, 40, 56].map(day => <text key={day} x={xOnGraph(day)} y="144" textAnchor="middle" fontSize="13" fill="#294956">{day}</text>)}
      <text x="275" y="168" textAnchor="middle" fontSize="14" fill="#294956">観測を始めてからの日数</text>
    </svg>
    <small>軌道を円とした説明用モデル。光が進む時間と次の観測までの時間はそれぞれ引き伸ばしたり縮めたりして表示する。イオの軌道と天体の大きさは模式的。</small>
  </section>;
}
