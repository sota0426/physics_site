import React, {useState} from 'react';
import './light-boundary.css';

const acrylicIndex = 1.49;
const center = {x: 280, y: 155};
const normalAngle = Math.PI / 2;
const point = (angle, radius) => [center.x + radius * Math.cos(angle), center.y + radius * Math.sin(angle)];
const degrees = radians => radians * 180 / Math.PI;
const formatAngle = angle => angle.toFixed(1) + '°';

function Ray({from, to, color}) {
  const [x, y] = to;
  const direction = Math.atan2(y - from[1], x - from[0]);
  const midX = (x + from[0]) / 2;
  const midY = (y + from[1]) / 2;
  return <g stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <line x1={from[0]} y1={from[1]} x2={x} y2={y}/>
    <path d="M-7-5L0 0-7 5" transform={'translate(' + midX + ' ' + midY + ') rotate(' + degrees(direction) + ')'}/>
  </g>;
}

function AngleArc({start, end, radius, color}) {
  const a = point(start, radius);
  const b = point(end, radius);
  return <path d={'M' + a.join(' ') + 'A' + radius + ' ' + radius + ' 0 0 ' + Number(end > start) + ' ' + b.join(' ')}
    fill="none" stroke={color} strokeWidth="2"/>;
}

export function ReflectionLawDiagram() {
  const angle = Math.PI / 4;
  const origin = [center.x, center.y];
  return <figure className="interference-lab seeing-flower">
    <svg viewBox="0 0 560 208" width="100%" role="img"
      aria-label="鏡に垂直な法線を挟んで、入射角と反射角が同じになる図。">
      <rect x="8" y="8" width="544" height="192" rx="12" fill="#eef5f8"/>
      <path d="M85 155H475" stroke="#4b7185" strokeWidth="4"/>
      <path d="M280 41V155" stroke="#66808e" strokeWidth="2" strokeDasharray="5 5"/>
      <Ray from={point(-normalAngle - angle, 135)} to={origin} color="#856017"/>
      <Ray from={origin} to={point(-normalAngle + angle, 135)} color="#ae3e2d"/>
      <AngleArc start={-normalAngle - angle} end={-normalAngle} radius={46} color="#856017"/>
      <AngleArc start={-normalAngle} end={-normalAngle + angle} radius={46} color="#ae3e2d"/>
      <circle cx={center.x} cy={center.y} r="4" fill="#294956"/>
      <g textAnchor="middle" fontSize="16" fill="#294956">
        <text x="164" y="53" fill="#856017">入射光</text>
        <text x="396" y="53" fill="#ae3e2d">反射光</text>
        <text x="280" y="32">法線</text>
        <text x="252" y="95" fill="#856017">θᵢ</text>
        <text x="308" y="95" fill="#ae3e2d">θᵣ</text>
        <text x="280" y="182">鏡の面</text>
      </g>
    </svg>
    <figcaption>入射光も反射光も、鏡の面に垂直な法線から角度を測る。法線を挟んだ二つの角度は等しい。</figcaption>
  </figure>;
}

export function RefractionLawDiagram() {
  const incident = Math.PI / 3;
  const refracted = Math.asin(1 / acrylicIndex * Math.sin(incident));
  const incoming = -normalAngle - incident;
  const transmitted = normalAngle - refracted;
  const origin = [center.x, center.y];

  return <figure className="interference-lab seeing-flower">
    <svg viewBox="0 0 560 310" width="100%" role="img"
      aria-label="空気からアクリルに入る光の屈折。入射角と屈折角を、境界面に垂直な法線から測る。">
      <path d="M8 155V20Q8 8 20 8H540Q552 8 552 20V155Z" fill="#f2f7fb"/>
      <path d="M8 155V290Q8 302 20 302H540Q552 302 552 290V155Z" fill="#dbeef0"/>
      <path d="M8 155H552" stroke="#547682" strokeWidth="2"/>
      <path d="M280 41V281" stroke="#66808e" strokeWidth="2" strokeDasharray="5 5"/>
      <Ray from={point(incoming, 155)} to={origin} color="#856017"/>
      <Ray from={origin} to={point(transmitted, 144)} color="#126f8a"/>
      <AngleArc start={incoming} end={-normalAngle} radius={42} color="#856017"/>
      <AngleArc start={normalAngle} end={transmitted} radius={48} color="#126f8a"/>
      <circle cx={center.x} cy={center.y} r="4" fill="#294956"/>
      <g fontSize="16" fill="#294956">
        <text x="25" y="37">空気（屈折率 n₁）</text>
        <text x="25" y="279">アクリル（屈折率 n₂）</text>
        <text x="280" y="31" textAnchor="middle">法線</text>
        <text x="474" y="147">境界面</text>
        <text x="139" y="66" fill="#856017">入射光</text>
        <text x="366" y="250" fill="#126f8a">屈折光</text>
        <text x="251" y="106" fill="#856017">θᵢ</text>
        <text x="295" y="221" fill="#126f8a">θₜ</text>
      </g>
    </svg>
    <figcaption>入射角 θᵢ と屈折角 θₜ は、どちらも法線から測る。空気から屈折率の大きいアクリルに入ると、屈折角は入射角より小さくなる。</figcaption>
  </figure>;
}

const waterIndex = 1.33;
const surfaceY = 116;
const chest = [117, 230];
const criticalAngle = degrees(Math.asin(1 / waterIndex));

function chestRay(angle, fromWater) {
  const radians = angle * Math.PI / 180;
  const hitX = chest[0] + (chest[1] - surfaceY) * Math.tan(radians);
  const hit = [hitX, surfaceY];
  const sine = (fromWater ? waterIndex : 1 / waterIndex) * Math.sin(radians);
  if (Math.abs(sine) > 1 + 1e-9) {
    const length = Math.min(90, (532 - hitX) / Math.sin(radians));
    return {hit, end: [hitX + length * Math.sin(radians), surfaceY + length * Math.cos(radians)], total: true};
  }
  const refracted = Math.asin(Math.max(-1, Math.min(1, sine)));
  const dx = Math.sin(refracted);
  const dy = Math.cos(refracted);
  const length = Math.min(200, dy > 0 ? 78 / dy : Infinity,
    dx > 0 ? (528 - hitX) / dx : dx < 0 ? (hitX - 26) / -dx : Infinity);
  return {hit, end: [hitX + length * dx, surfaceY - length * dy], total: false};
}

const rayAngles = [-32, -16, 0, 15, 30, 43, 55, 65];

export default function LightBoundaryLab() {
  const [incident, setIncident] = useState(34);
  const [fromWater, setFromWater] = useState(true);
  const {hit, end, total} = chestRay(incident, fromWater);
  const atCritical = fromWater && Math.abs(incident - criticalAngle) < 1e-8;
  const eye = total || atCritical ? [526, 70] : end;
  const screenY = y => fromWater ? y : 280 - y;
  const screenPoint = ([x, y]) => [x, screenY(y)];
  const boundaryY = screenY(surfaceY);

  const refractiveRatio = fromWater ? waterIndex : 1 / waterIndex;
  const incidentRadians = incident * Math.PI / 180;
  const apparentDepth = (chest[1] - surfaceY) * Math.sqrt(Math.max(0,
    1 - (refractiveRatio * Math.sin(incidentRadians)) ** 2))
    / (refractiveRatio * Math.cos(incidentRadians));
  const apparentY = screenY(surfaceY + apparentDepth);
  const showApparent = !total && !atCritical;
  const apparentInFrame = apparentY >= 15 && apparentY <= 262;
  const extensionY = Math.max(12, Math.min(266, apparentY));
  const extensionX = hit[0] + (chest[0] - hit[0]) * (extensionY - boundaryY) / (apparentY - boundaryY || 1);

  return <section className="interference-lab light-boundary-lab">
    <h4>シミュレーション：宝箱から出た光を、水面の両側で比べよう</h4>
    <p>宝箱は周囲から受けた光をいろいろな向きに反射する。スライダーで、どの光を追うか選ぼう。</p>
    <div className="light-boundary-controls">
      <div className="light-control-group">
        <strong id="light-direction-label">光が進む向き</strong>
        <div className="wave-lab-controls light-direction-options" role="group" aria-labelledby="light-direction-label">
          <button type="button" aria-pressed={fromWater} onClick={() => setFromWater(true)}>水 → 空気</button>
          <button type="button" aria-pressed={!fromWater} onClick={() => setFromWater(false)}>空気 → 水</button>
        </div>
      </div>
      <label className="light-angle-control">
        <span>入射角 <small>法線から測る</small></span>
        <strong>{formatAngle(incident)}</strong>
        <input type="range" min="0" max="70" step="any" value={incident}
          onChange={event => setIncident(Number(event.target.value))}/>
      </label>
    </div>
    <svg viewBox="0 -36 560 316" width="100%" role="img"
      aria-label={total ? '選んだ光は水面で全反射して、水の中に戻る。'
        : atCritical ? '選んだ光は水面に沿う。' : '選んだ光は水面で屈折して、反対側にある目に届く。'}>
      <rect x="377" y="-31" width="175" height="32" rx="16" fill={total ? '#fce7de' : '#e3eef3'}/>
      <text x="464.5" y="-10" textAnchor="middle" fontSize="16" fontWeight="700" fill={total ? '#963b28' : '#31586b'}>
        {total ? '全反射が起きた！' : atCritical ? '臨界角' : '全反射は起きない'}
      </text>
      <rect x="8" y="8" width="544" height="264" rx="12" fill="#f2f7fb"/>
      <path d={'M8 ' + boundaryY + 'H552V260Q552 272 540 272H20Q8 272 8 260Z'} fill="#dbeef0"/>
      <line x1="8" x2="552" y1={boundaryY} y2={boundaryY} stroke="#547682" strokeWidth="2"/>
      <g opacity=".45" fill="none" strokeWidth="1.7">
        {rayAngles.map(angle => chestRay(angle, fromWater)).map(ray => <g key={ray.hit[0]}>
          <line x1={chest[0]} y1={screenY(chest[1])} x2={ray.hit[0]} y2={boundaryY} stroke="#a18037"/>
          <line x1={ray.hit[0]} y1={boundaryY} x2={ray.end[0]} y2={screenY(ray.end[1])} stroke={ray.total ? '#ae3e2d' : '#126f8a'}/>
        </g>)}
      </g>
      <line x1={hit[0]} x2={hit[0]} y1={boundaryY - 48} y2={boundaryY + 48} stroke="#66808e" strokeDasharray="4 4"/>
      <Ray from={screenPoint(chest)} to={screenPoint(hit)} color="#856017"/>
      <Ray from={screenPoint(hit)} to={screenPoint(end)} color={total ? '#ae3e2d' : '#126f8a'}/>
      {showApparent && <line x1={chest[0]} x2={chest[0]} y1={boundaryY}
        y2={fromWater ? 266 : 12} stroke="#849aa5" strokeDasharray="2 5" opacity=".65"/>}
      {showApparent && <path d={'M' + hit[0] + ' ' + boundaryY + 'L' + extensionX + ' ' + extensionY}
        fill="none" stroke="#754578" strokeWidth="2.5" strokeDasharray="5 4"/>}
      <circle cx={hit[0]} cy={boundaryY} r="4" fill="#294956"/>
      <g transform={'translate(' + screenPoint(chest).join(' ') + ')'} stroke="#69492f" strokeWidth="2">
        <path d="M-19 0v-5a9 9 0 0 1 9-9h20a9 9 0 0 1 9 9v5Z" fill="#ca9753"/>
        <rect x="-19" width="38" height="16" rx="2" fill="#9f673a"/>
        <rect x="-4" y="-3" width="8" height="9" rx="1" fill="#e9c36b"/>
      </g>
      {showApparent && apparentInFrame && <g>
        <circle cx={chest[0]} cy={apparentY} r="6" fill="#f2e6f2" stroke="#754578" strokeWidth="2"/>
        <text x={chest[0] + 11} y={apparentY - 7} fontSize="14" fontWeight="700" fill="#754578"
          stroke="#f2f7fb" strokeWidth="4" paintOrder="stroke">見かけの位置</text>
      </g>}
      <g transform={'translate(' + screenPoint(eye).join(' ') + ')'} fill="white" stroke="#294956" strokeWidth="2">
        <path d="M-12 0Q0-12 12 0Q0 12-12 0Z"/>
        <circle r="3.5" fill={total || atCritical ? '#77909d' : '#126f8a'}/>
        <text x="0" y="-15" textAnchor="middle" stroke="none" fill="#294956" fontSize="13">目</text>
      </g>
      <g fill="#294956" fontSize="15">
        <text x="23" y="36">空気（屈折率 約1.00）</text>
        <text x="23" y={boundaryY + 27}>水（屈折率 1.33）</text>
        <text x="117" y={screenY(chest[1]) + 34} textAnchor="middle">宝箱</text>
      </g>
    </svg>

    <p><strong>全反射の条件</strong>　光が屈折率の大きい側から小さい側へ進み、入射角が臨界角を超える。</p>
  </section>;
}
