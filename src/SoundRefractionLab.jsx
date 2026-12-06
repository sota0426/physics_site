import React, {useEffect, useState} from 'react';

const temperatures = [14, 18, 22, 26, 30];
const colors = ['#c7e3fa', '#dceefa', '#f3f1d9', '#ffdfbb', '#ffc388'];
const midday = [...temperatures].reverse();
const evening = [24, 23, 22, 21, 20];
const layerCount = 8;
function temperaturesAt(hour) {
  const [start, end, fraction] = hour <= 18
    ? [midday, evening, (hour - 12) / 6]
    : [evening, temperatures, (hour - 18) / 6];
  const hourly = start.map((value, index) => value + fraction * (end[index] - value));
  return Array.from({length: layerCount}, (_, i) => {
    const position = i * (hourly.length - 1) / (layerCount - 1);
    const lower = Math.floor(position);
    return hourly[lower] + (position - lower) * (hourly[Math.min(lower + 1, hourly.length - 1)] - hourly[lower]);
  });
}

function temperatureColor(temperature) {
  const index = (temperature - temperatures[0]) / 4;
  const lower = Math.floor(index);
  if (index === lower) return colors[lower];
  return 'color-mix(in srgb, ' + colors[lower] + ', ' + colors[lower + 1] + ' ' + ((index - lower) * 100) + '%)';
}
const maxHeight = 25;
const layerHeight = maxHeight / layerCount;
const maxDistance = 400;
const house = {left: 340, right: 382, height: 5};
const wall = {x: 125, height: 10};
const rayAngles = [0, 4, 7, 9, 10.5, 12.75, 23, 40];
const radians = angle => angle * Math.PI / 180;

export function traceSoundRay(layers, angle) {
  const speeds = layers.map(t => 331 + .6 * t);
  // Snell's law conserves the horizontal component of slowness across the layers.
  const slowness = Math.cos(radians(angle)) / speeds[0];
  const points = [{x: 0, z: 1}];
  let layer = 0;
  let direction = 1;
  for (let step = 0; step <= 2 * layers.length; step++) {
    const previous = points.at(-1);
    const horizontal = slowness * speeds[layer];
    const slope = direction * Math.sqrt(Math.max(0, 1 - horizontal ** 2)) / horizontal;
    const boundary = (layer + (direction > 0 ? 1 : 0)) * layerHeight;
    const toBoundary = Math.abs(slope) < 1e-9 ? Infinity : (boundary - previous.z) / slope;
    const dx = Math.min(maxDistance - previous.x, toBoundary);
    const dz = slope * dx;
    let fraction = 1;

    const wallAt = (wall.x - previous.x) / dx;
    const blocked = wallAt >= 0 && wallAt <= fraction
      && previous.z + wallAt * dz <= wall.height;
    if (blocked) fraction = wallAt;

    const houseEntry = Math.max(0, (house.left - previous.x) / dx);
    const roofEntry = dz < 0 ? (house.height - previous.z) / dz : 0;
    const hitAt = Math.max(houseEntry, roofEntry);
    const hit = !blocked && hitAt <= fraction && previous.x + hitAt * dx <= house.right
      && previous.z + hitAt * dz >= 0 && previous.z + hitAt * dz <= house.height + 1e-9;
    if (hit) fraction = hitAt;
    const next = {
      x: previous.x + fraction * dx,
      z: previous.z + fraction * dz,
      hit, blocked,
    };
    points.push(next);
    const nextLayer = layer + direction;
    if (blocked || hit || next.x >= maxDistance || nextLayer < 0 || nextLayer >= layers.length) break;
    if (slowness * speeds[nextLayer] > 1) {
      next.event = 'reflection';
      direction = -direction;
    } else {
      next.event = 'refraction';
      layer = nextLayer;
    }
  }
  return points;
}

const plot = {left: 52, top: 22, width: 405, height: 160};
const toX = x => plot.left + x * plot.width / maxDistance;
const toY = z => plot.top + plot.height * (1 - z / maxHeight);

function measureRay(points) {
  let distance = 0;
  return points.map((point, i) => {
    if (i) {
      const previous = points[i - 1];
      distance += Math.hypot(toX(point.x) - toX(previous.x), toY(point.z) - toY(previous.z));
    }
    return {...point, distance};
  });
}

function rayAtDistance(points, traveled) {
  const end = points.at(-1);
  if (traveled >= end.distance) return {visible: points, head: end};
  const index = points.findIndex((point, i) => i > 0 && point.distance > traveled);
  const a = points[index - 1];
  const b = points[index];
  const fraction = (traveled - a.distance) / (b.distance - a.distance);
  const head = {x: a.x + (b.x - a.x) * fraction, z: a.z + (b.z - a.z) * fraction};
  return {visible: [...points.slice(0, index), head], head};
}

export default function SoundRefractionLab() {
  const [hour, setHour] = useState(24);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [preview, setPreview] = useState(false);
  const houseHeight = toY(0) - toY(house.height);
  const layers = temperaturesAt(hour);
  const temperatureDifference = layers[0] - layers.at(-1);
  const temperatureSummary = Math.abs(temperatureDifference) <= 4
    ? '地面近くと上空の気温差は小さい。'
    : temperatureDifference > 0
      ? '地面近くの空気は暖かく、上空は冷たい。'
      : '地面近くの空気は冷たく、上空は暖かい。';
  const rays = rayAngles.map(angle => measureRay(traceSoundRay(layers, angle)));
  const ends = rays.map(points => points.at(-1));
  const longest = Math.max(...ends.map(end => end.distance));
  const traveled = progress * longest;
  const reached = ends.filter(end => end.hit && end.distance <= traveled).length;
  const reset = () => {setProgress(0); setPlaying(false);};
  const path = list => list.map(({x, z}, i) => (i ? 'L' : 'M') + toX(x) + ' ' + toY(z)).join(' ');

  useEffect(() => {
    if (!playing) return;
    let frame;
    let start;
    function tick(now) {
      if (start !== undefined) {
        const step = Math.min(now - start, 50) * .11 / longest;
        setProgress(value => Math.min(1, value + step));
      }
      start = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, longest]);
  useEffect(() => {
    if (progress === 1) setPlaying(false);
  }, [progress]);

  return <section className="interference-lab huygens-dialogue">
    <h4>シミュレーション：昼から夜へ、音の道筋はどう変わる？</h4>
    <p><strong>音は、音速が遅い方へ曲がる。</strong> 冷たい空気では音が遅く進む。夜に地面近くが冷えると、上向きに出た音も地面側へ曲がりやすくなる。</p>
    <div className="sound-refraction-time">
      <div className="sound-refraction-time-reading">
        <strong>{hour}時</strong>
        <span>{temperatureSummary}</span>
      </div>
      <div className="sound-refraction-time-slider">
        <span aria-hidden="true">12時</span>
        <input type="range" min="12" max="24" step="1" value={hour}
          aria-label="時刻" aria-valuetext={hour + '時。' + temperatureSummary}
          onChange={event => {setHour(Number(event.target.value)); reset();}}/>
        <span aria-hidden="true">24時</span>
      </div>
    </div>
    <div className="wave-lab-controls">
      <button type="button" onClick={() => {
        if (progress === 1) setProgress(0);
        setPlaying(value => !value);
      }}>{playing ? '一時停止' : '音を送る'}</button>
      <button type="button" onClick={reset}>最初から</button>
      <button type="button" aria-pressed={preview} onClick={() => setPreview(value => !value)}>
        {preview ? '予想軌道を隠す' : '予想軌道を見る'}
      </button>
    </div>
    <svg viewBox={`0 0 512 ${toY(0) + 33}`} width="100%" role="img"
      aria-label="左の音源から右側へ8方向に広がる音。青い層は冷たく、オレンジの層は暖かい。">
      {layers.map((temperature, i) => {
        const y = toY((i + 1) * layerHeight);
        return <g key={i}>
          <rect x={plot.left} y={y} width={plot.width} height={plot.height / layers.length}
            fill={temperatureColor(temperature)}/>
          <text x={plot.left + plot.width + 9} y={y + 14} fill="#334155" fontSize="11">{Number(temperature.toFixed(1))} ℃</text>
        </g>;
      })}
      <text x="5" y="13" fill="#334155" fontSize="11">高度 (m)</text>
      {[0, 5, 10, 15, 20, 25].map(z => <g key={z}>
        <line x1={plot.left - 5} x2={plot.left} y1={toY(z)} y2={toY(z)} stroke="#52666d"/>
        <text x={plot.left - 9} y={toY(z) + 4} textAnchor="end" fill="#334155" fontSize="11">{z}</text>
      </g>)}
      {rays.map((points, i) => {
        const {visible, head} = rayAtDistance(points, traveled);
        return <g key={i}>
          {preview && <path d={path(points)} fill="none" stroke="#8253a1" strokeDasharray="7 4" strokeWidth="2"/>}
          {traveled > 0 && <path d={path(visible)} fill="none" stroke="#0e647c" strokeWidth="2.5"/>}
          {points.filter(point => point.event && (preview || point.distance <= traveled)).map(point =>
            <circle key={point.x} cx={toX(point.x)} cy={toY(point.z)} r={point.event === 'reflection' ? 3.5 : 2}
              fill={point.event === 'reflection' ? '#b45309' : '#0e7490'} stroke="white"/>)}
          {traveled > 0 && <circle cx={toX(head.x)} cy={toY(head.z)} r="3.8" stroke="white" fill="#234772"/>}
        </g>;
      })}
      <line x1={toX(wall.x)} x2={toX(wall.x)} y1={toY(0)} y2={toY(wall.height)} stroke="#59636b" strokeWidth="5"/>
      <g transform={'translate(' + toX(house.left) + ' ' + toY(house.height) + ')'}>
        <rect width={toX(house.right) - toX(house.left)} height={houseHeight} fill="#fff4df" stroke="#6b4531"/>
        <path d="M-3 0L20-14L44 0Z" fill="#ad6240" stroke="#6b4531"/>
        <rect x="8" y={houseHeight * .25} width="12" height={houseHeight * .38}
          fill={reached ? '#ffb000' : '#e4b875'} stroke="#6b4531"/>
        <rect x="25" y={houseHeight * .4} width="9" height={houseHeight * .6} fill="#ae795c"/>
      </g>
      <circle cx={toX(0)} cy={toY(1)} r="4.5" stroke="white" fill="#234772"/>
      <line x1={plot.left} x2={plot.left + plot.width} y1={toY(0)} y2={toY(0)} stroke="#52666d" strokeWidth="2"/>
      <text x={plot.left} y={toY(0) + 20} fill="#334155" fontSize="12">音源</text>
      <text x={toX(wall.x)} y={toY(0) + 20} textAnchor="middle" fill="#334155" fontSize="12">壁</text>
      <text x={toX((house.left + house.right) / 2)} y={toY(0) + 20} textAnchor="middle" fill="#334155" fontSize="12">家</text>
    </svg>
    <p role="status">
      {progress === 1 && (reached
        ? '届いた！ 家に届いた経路は' + reached + '本。'
        : '家に届いた経路はなかった。時刻を変えて比べてみよう。')}
    </p>
  </section>;
}
