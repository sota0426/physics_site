import React, {useEffect, useState} from 'react';
import MathFormula from './MathFormula';
import {Dialogue, StepHeader} from './WaveInterferenceLesson';

const soundSpeed = 340;
const sourceFrequency = 440;

export function receivedFrequency(mode, approaching, speed) {
  const signedSpeed = approaching ? speed : -speed;
  return mode === 'source'
    ? sourceFrequency * soundSpeed / (soundSpeed - signedSpeed)
    : sourceFrequency * (soundSpeed + signedSpeed) / soundSpeed;
}

function usePlayback(limit, secondsOnScreen) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reset = () => {setPlaying(false); setTime(0);};
  const toggle = () => {
    if (time >= limit) setTime(0);
    setPlaying(value => !value);
  };
  useEffect(() => {
    if (!playing) return;
    let previous;
    let frame;
    function tick(now) {
      if (previous !== undefined) {
        const step = Math.min(now - previous, 50) * limit / (1000 * secondsOnScreen);
        setTime(value => Math.min(limit, value + step));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, limit, secondsOnScreen]);
  useEffect(() => {
    if (time >= limit) setPlaying(false);
  }, [time, limit]);
  return {time, setTime, playing, reset, toggle, pause: () => setPlaying(false)};
}

const comparisonWaves = 4;
const comparisonOrigin = 64;
const comparisonSpeed = 360;
const movingSourceSpeed = 100;
const sushiCustomer = 352;

function countFirstSecond(events, elapsed) {
  return events.filter(event => event < 1 - 1e-9 && event <= elapsed + 1e-9).length;
}

function SushiTimer({name, action, elapsed, count, color}) {
  const waiting = elapsed < 0;
  const clock = Math.max(0, Math.min(1, elapsed));
  const status = waiting ? '最初の皿を待っています' : clock === 1 ? '計測完了' : '計測中';
  return <div className={'sushi-timer sushi-timer-' + color}>
    <div className="sushi-timer-heading"><strong>{name}</strong><span>{status}</span></div>
    <div className="sushi-timer-reading">
      <strong>{clock.toFixed(2)}<small> / 1.00 秒</small></strong>
      <span>1秒あたりの{action} <strong>{count}枚</strong></span>
    </div>
    <progress max="1" value={clock} aria-label={name + 'の1秒間の計測'}/>
  </div>;
}

function SourceComparisonLab({sushi = false, stationaryOnly = false, movingCustomer = false}) {
  const [beltRate, setBeltRate] = useState(1);
  const beltSpeed = comparisonSpeed * beltRate;
  const customerSpeed = movingCustomer ? movingSourceSpeed : 0;
  const encounterSpeed = beltSpeed + customerSpeed;
  const sushiStart = (sushiCustomer - comparisonOrigin) / encounterSpeed;
  const limit = sushi ? sushiStart + 1 : 1;
  const {time, setTime, playing, reset, toggle, pause} = usePlayback(limit, sushi ? limit * 7 / 1.8 : 4);
  const customerX = sushiCustomer - customerSpeed * time;
  const leading = comparisonOrigin + beltSpeed * time;
  const waveCount = Math.floor(time * comparisonWaves);
  const emitted = Array.from({length: sushi ? Math.ceil(limit * comparisonWaves) : comparisonWaves},
    (_, i) => i / comparisonWaves).filter(t => t <= time);
  const customerElapsed = time - sushiStart;
  const placedInFirstSecond = countFirstSecond(emitted, time);
  const chefSpeed = sushi && !stationaryOnly && !movingCustomer ? movingSourceSpeed : 0;
  const arrivalSpacingRatio = (beltSpeed - chefSpeed) / encounterSpeed;
  const eatenInFirstSecond = countFirstSecond(emitted.map(t => t * arrivalSpacingRatio), customerElapsed);
  const rows = sushi
    ? [{y: 62, speed: chefSpeed,
      label: movingCustomer ? 'お客が職人へ歩きながら皿を取る' : stationaryOnly ? '職人もお客も動かない' : '職人がお客へ歩きながら皿を置く'}]
    : [{y: 62, speed: 0, label: '音源が止まっている'},
      {y: 164, speed: movingSourceSpeed, label: '音源が観測者へ近づく'}];
  return <section className="interference-lab huygens-dialogue">
    <h4>{movingCustomer ? 'シミュレーション：お客が寿司を迎えに行く' : stationaryOnly ? 'シミュレーション：職人もお客も動かない回転寿司'
      : sushi ? 'シミュレーション：職人が歩きながら皿を置く回転寿司' : 'シミュレーション：音の波の山を追う'}</h4>
    <div className="wave-lab-controls">
      <button type="button" onClick={toggle}>{playing ? '一時停止' : sushi ? '寿司を流す' : '1秒間を再生'}</button>
      <button type="button" onClick={reset}>最初から</button>
      {stationaryOnly && <label>ベルトの速さ：標準の {beltRate.toFixed(1)} 倍{' '}
        <input type="range" min=".5" max="1.5" step=".1" value={beltRate}
          onChange={e => {setBeltRate(Number(e.target.value)); reset();}}/>
      </label>}
      <label>{sushi ? '再生位置' : '経過時間：' + time.toFixed(2) + ' 秒'}{' '}
        <input type="range" min="0" max={limit} step={sushi ? 'any' : '.01'} value={time}
          aria-label="再生位置" aria-valuetext={time.toFixed(2) + '秒'}
          onChange={e => {pause(); setTime(Number(e.target.value));}}/>
      </label>
    </div>
    <p>{movingCustomer ? '職人は同じ場所で皿を置く。お客はベルトに沿って左へ歩き、最初の皿に出会った瞬間から1秒間、食べた枚数を数える。' : stationaryOnly ? '職人は最初に皿を置いてからの1秒間、お客は最初の皿が届いてからの1秒間を数える。'
      : sushi ? '職人は最初に皿を置いた瞬間、お客は最初の皿が届いた瞬間から、それぞれ1秒間数える。'
        : 'どちらの音源も1秒に4回振動する。最初は山の位置だけを追い、1秒後に波形全体を表示する。'}</p>
    <svg viewBox={sushi ? '0 0 550 123' : '0 0 550 224'} width="100%" role="img"
      aria-label={movingCustomer ? '皿は等間隔で右へ流れ、お客は左へ歩きながら皿を取る。' : stationaryOnly ? '職人とお客は動かず、皿だけがベルトで運ばれる。1秒に置く皿と食べる皿は同じ4枚。'
        : sushi ? '職人が歩きながら同じリズムで置くと皿の間隔が狭くなる。' : '先頭の波の位置は同じだが、動く音源の前方では同じ数の波が短い距離に収まる。'}>
      {(!sushi || leading < 495) && <line x1={leading} x2={leading} y1="24" y2={sushi ? 96 : 206} stroke="#6591a4" strokeDasharray="4 4"/>}
      {sushi && <line x1={customerX} x2={customerX} y1="30" y2="96" stroke="#b45309" strokeDasharray="3 4"/>}
      {rows.map(({y, speed, label}) => {
        const source = comparisonOrigin + speed * time;
        const width = (beltSpeed - speed) * time;
        const previousCrest = leading - (beltSpeed - speed) / comparisonWaves;
        const spacingColor = speed ? '#a14d14' : '#0e647c';
        const served = emitted.map(t => {
          const offset = t * (beltSpeed - speed) / encounterSpeed;
          return {t, arrival: sushiStart + offset, x: leading - (beltSpeed - speed) * t};
        });
        const visiblePlates = served.filter(plate => plate.x < 492);
        const [frontPlate, nextPlate] = visiblePlates;
        const wave = Array.from({length: 125}, (_, i) => {
          const x = i / 124;
          const phase = 2 * Math.PI * comparisonWaves * time * (1 - x);
          return (i ? 'L' : 'M') + (source + width * x) + ' ' + (y - 17 * Math.cos(phase));
        }).join(' ');
        return <g key={label}>
          <text x="12" y={y - 31} fontSize="14" fontWeight="700" fill="#315f72">{label}</text>
          {sushi ? <>
            <rect x="44" y={y - 8} width="454" height="16" rx="8" fill="#d4e3e7" stroke="#8baab5"/>
            <path d={'M452 ' + y + 'h28m-5-4 5 4-5 4'} fill="none" stroke="#527482" strokeWidth="1.5"/>
            {visiblePlates.map(({t, x, arrival}, i) => {
              return <g key={t} transform={'translate(' + x + ' ' + y + ')'}>
                <ellipse rx="13" ry="6" fill="white" stroke="#739ba8"/>
                {arrival > time && <>
                  <rect x="-6" y="-7" width="12" height="7" rx="3" fill="#fff5df"/>
                  <path d="M-7-5q6-6 14-2" stroke={i % 2 ? '#ce8752' : '#e6645c'} strokeWidth="4" strokeLinecap="round"/>
                </>}
              </g>;
            })}
            {nextPlate && <g fill="#315f72" fontSize="11" textAnchor="middle">
              <line x1={nextPlate.x} x2={frontPlate.x} y1={y + 16} y2={y + 16} stroke="#527482"/>
              <text x={(nextPlate.x + frontPlate.x) / 2} y={y + 32}>皿の間隔＝波長</text>
            </g>}
            {[[source, '#0e7490', '職人'], [customerX, '#b45309', 'お客']].map(([x, color, name]) =>
              <g key={name} fill={color} textAnchor="middle">
                <circle cx={x} cy={y - 23} r="5"/>
                <path d={'M' + (x - 7) + ' ' + (y - 12) + 'q7-12 14 0Z'}/>
                <text x={x} y={y + 47} fontSize="12">{name}</text>
              </g>)}
          </> : <>
          {time === 1 && <g fill={spacingColor} stroke={spacingColor}>
            <rect x={previousCrest} y={y - 27} width={leading - previousCrest} height="50"
              rx="2" fill={speed ? '#ffe1bb' : '#d0edf3'} stroke="none"/>
            <path d={'M' + previousCrest + ' ' + (y - 35) + 'v10m0 -5H' + leading + 'm0 -5v10'}
              fill="none" strokeWidth="1.7"/>
            <text x={(previousCrest + leading) / 2} y={y - 38} textAnchor="middle" stroke="none"
              fontSize="13" fontWeight="700">{speed ? '1波長 λ′' : '1波長 λ'}</text>
          </g>}
          <line x1={comparisonOrigin} x2="498" y1={y} y2={y} stroke="#a4bac3" strokeDasharray="3 4"/>
          {time === 1 && <path d={wave} fill="none" stroke="#0e7490" strokeWidth="2.4"/>}
          {emitted.map(t => {
            const x = leading - (beltSpeed - speed) * t;
            return <path key={t} d="M-5-8Q5 0-5 8"
              transform={'translate(' + x + ' ' + (y - 17) + ')'}
              fill="none" stroke="#345c87" strokeWidth="2.6" strokeLinecap="round"/>;
          })}
          {time > 0 && <>
            <path d={'M' + source + ' ' + (y + 25) + 'v8m0 -4H' + leading + 'm0 -4v8'}
              fill="none" stroke="#537986" strokeWidth="1.2"/>
            <text x={(source + leading) / 2} y={y + 48} textAnchor="middle" fontSize="13" fill="#315f72">
              {time === 1 ? (speed ? '4波長分：(v − u) × 1秒' : '4波長分：v × 1秒') : ''}
            </text>
          </>}
          <circle cx={source} cy={y} r="6" fill="#0e7490" stroke="white" strokeWidth="1.5"/>
          <circle cx="498" cy={y} r="7" fill="#b45309" stroke="white" strokeWidth="1.5"/>
          <text x="498" y={y + 29} textAnchor="middle" fill="#985000" fontSize="12">観測者</text>
          </>}
        </g>;
      })}
    </svg>
    {sushi ? <>
      <div className="sushi-timers">
        <SushiTimer name="職人" action="置いた数" elapsed={time} count={placedInFirstSecond} color="chef"/>
        <SushiTimer name="お客" action="食べた数" elapsed={customerElapsed} count={eatenInFirstSecond} color="customer"/>
      </div>
      <p role="status">{time >= limit && (stationaryOnly
        ? '1秒間に置いた数：' + placedInFirstSecond + '枚 ＝ 1秒間に食べた数：' + eatenInFirstSecond + '枚。'
        : movingCustomer ? '皿の間隔は同じ。お客が迎えに行くと、職人が1秒間に置く' + placedInFirstSecond + '枚に対し、お客は1秒間に' + eatenInFirstSecond + '枚食べた。'
        : '職人が1秒間に置いたのは' + placedInFirstSecond + '枚。皿の間隔が狭くなり、お客は1秒間に' + eatenInFirstSecond + '枚食べた。')}</p>
    </> : <p>{time === 1
      ? '色を付けた部分が、山から次の山までの1波長。右端をそろえて見ると、この例では近づく音源の波長 λ′ が約' + Math.round(100 * movingSourceSpeed / comparisonSpeed) + '%短い。'
      : '音源の振動：' + waveCount + '回完了。縦の点線は上下で同じ位置にある、先頭の波。'}</p>}
    {stationaryOnly && <p>ベルトの速さを変えると<strong>皿の間隔（波長）は変わる</strong>。職人が皿を置くリズムは同じなので、お客に1秒あたりに届く数（振動数）は変わらない。</p>}
  </section>;
}

function CircularSourceLab() {
  const [moving, setMoving] = useState(true);
  const {time, setTime, playing, toggle, reset, pause} = usePlayback(4, 9);
  const origin = 280;
  const centerY = 160;
  const sourceSpeed = moving ? 25 : 0;
  const waveSpeed = 52;
  const period = .75;
  const fronts = Array.from({length: Math.floor(time / period) + 1}, (_, index) => {
    const emittedAt = index * period;
    return {emittedAt, center: origin + sourceSpeed * emittedAt, radius: waveSpeed * (time - emittedAt)};
  });
  const [outer, inner] = fronts;
  const wavelengthMarkers = inner && time >= 1.25 ? [
    {label: '後方の波長 λ', color: '#895015', start: outer.center - outer.radius, end: inner.center - inner.radius},
    {label: '前方の波長 λ', color: '#145c76', start: inner.center + inner.radius, end: outer.center + outer.radius},
  ] : [];
  return <section className="interference-lab huygens-dialogue">
    <h4>シミュレーション：円形の波面で見るドップラー効果</h4>
    <div className="wave-lab-controls" aria-label="音源の動き">
      <button type="button" aria-pressed={!moving} onClick={() => {setMoving(false); reset();}}>止まった音源</button>
      <button type="button" aria-pressed={moving} onClick={() => {setMoving(true); reset();}}>右へ動く音源</button>
      <button type="button" onClick={toggle}>{playing ? '一時停止' : '再生'}</button>
      <button type="button" onClick={reset}>最初から</button>
      <label>経過時間 {time.toFixed(2)} 秒{' '}
        <input type="range" min="0" max="4" step="any" value={time}
          onChange={event => {pause(); setTime(Number(event.target.value));}}/>
      </label>
    </div>
    <svg viewBox="0 0 560 320" width="100%" role="img"
      aria-label={moving ? '右に進む音源が別々の位置から円形の波面を出す。前方では波面が詰まり、後方では間隔が広い。'
        : '止まった音源を中心に、等間隔の円形の波面が広がる。'}>
      <rect width="560" height="320" rx="12" fill="#eef7fa"/>
      <svg width="560" height="320" overflow="hidden">
        <path d="M20 160H540" fill="none" stroke="#a4bac3" strokeDasharray="5 5"/>
        {fronts.map(({emittedAt, center, radius}) =>
          <circle key={emittedAt} cx={center} cy={centerY} r={radius} fill="none" stroke="#35849c" strokeWidth="2"/>)}
        {fronts.map(({emittedAt, center}) =>
          <circle key={emittedAt} cx={center} cy={centerY} r="3" fill="#638393"/>)}
        <circle cx={origin + sourceSpeed * time} cy={centerY} r="8" fill="#b45309" stroke="white" strokeWidth="2"/>
        {wavelengthMarkers.map(({label, color, start, end}) => {
          const midpoint = (start + end) / 2;
          return <g key={label} fill={color} stroke={color}>
            <path d={`M${start} ${centerY}v24 M${end} ${centerY}v24`} fill="none" strokeDasharray="3 3"/>
            <path d={`M${start} 179v10 M${start} 184H${end} M${end} 179v10`} fill="none" strokeWidth="1.8"/>
            <text x={midpoint} y="208" textAnchor="middle" fontSize="13" fontWeight="700"
              stroke="#eef7fa" strokeWidth="5" paintOrder="stroke">{label}</text>
          </g>;
        })}
      </svg>
    </svg>
    <p>橙の点は今の音源、灰色の点は波を出した位置。青い円は、それぞれの位置から同じ速さで広がる波面だ。</p>
  </section>;
}

function ObserverLab() {
  const [speed, setSpeed] = useState(65);
  const {time, setTime, playing, reset, toggle, pause} = usePlayback(1, 6);
  const scale = .68;
  const sourceX = 52;
  const observerStart = 245;
  const wavelength = soundSpeed / comparisonWaves;
  const wavelengthPx = wavelength * scale;
  const waveDistance = soundSpeed * time;
  const observerDistance = speed * time;
  const stationaryDistance = waveDistance;
  const relativeDistance = waveDistance + observerDistance;
  const crestAt = observerStart + waveDistance * scale;
  const crests = Array.from({length: 13}, (_, index) => crestAt - index * wavelengthPx)
    .filter(x => x >= sourceX);
  const rows = [
    {y: 65, label: '観測者が止まっている', distance: stationaryDistance, observerX: observerStart},
    {y: 148, label: '観測者が音源へ近づく', distance: relativeDistance, observerX: observerStart - observerDistance * scale},
  ];
  return <section className="interference-lab huygens-dialogue">
    <h4>シミュレーション：1秒間に観測者をどれだけの波が通り過ぎる？</h4>
    <div className="wave-lab-controls">
      <button type="button" onClick={toggle}>{playing ? '一時停止' : '1秒間を再生'}</button>
      <button type="button" onClick={reset}>最初から</button>
      <label>近づく観測者の速さ：{speed} m/s{' '}
        <input type="range" min="0" max="100" step="5" value={speed}
          onChange={event => {setSpeed(Number(event.target.value)); reset();}}/>
      </label>
      <label>経過時間：{time.toFixed(2)} / 1.00 秒{' '}
        <input type="range" min="0" max="1" step="any" value={time}
          onChange={event => {pause(); setTime(Number(event.target.value));}}/>
      </label>
    </div>
    <p>赤い波は、計測を始めてから観測者を通り過ぎた部分。1秒後の赤い区間の長さが、観測者から見た波の速さに対応する。下のバーでは、その距離を波が進んだ分（青）と観測者が進んだ分（橙）で示す。</p>
    <svg viewBox="0 0 580 306" width="100%" role="img"
      aria-label="上下で波長は同じ。観測者を通り過ぎた波の区間は赤く伸びる。">
      {rows.map(({y, label, distance, observerX}) => {
        const wavePath = (start, end) => Array.from({length: 150}, (_, index) => {
          const x = start + (end - start) * index / 149;
          const displacement = 10 * Math.cos(2 * Math.PI * (x - crestAt) / wavelengthPx);
          return (index ? 'L' : 'M') + x + ' ' + (y - displacement);
        }).join(' ');
        const wavelengthStart = crests.filter(x => x >= sourceX + 45).at(-1);
        const encounter = distance % wavelength;
        const nearCrest = Math.min(encounter, wavelength - encounter) < 4;
        return <g key={label}>
          <text x="16" y={y - 35} fontSize="15" fontWeight="700" fill="#315f72">{label}</text>
          <rect x="16" y={y - 24} width="548" height="56" rx="10" fill="#eef7fa"/>
          <path d={`M${sourceX} ${y}H548`} stroke="#a4bac3" strokeDasharray="4 4"/>
          <path d={wavePath(sourceX, crestAt)} fill="none" stroke="#0e7490" strokeWidth="2"/>
          {time > 0 && <>
            <line x1={observerX} x2={crestAt} y1={y} y2={y} stroke="#c33838" strokeOpacity=".35" strokeWidth="3"/>
            <path d={wavePath(observerX, crestAt)} fill="none" stroke="#c33838" strokeWidth="3"/>
          </>}
          {crests.map(x => <path key={x} d="M-3-6Q3 0-3 6" transform={`translate(${x} ${y - 10})`}
            fill="none" stroke={time > 0 && x >= observerX && x <= crestAt ? "#c33838" : "#315f72"} strokeWidth="2"/>)}
          <circle cx={sourceX} cy={y} r="6" fill="#0e7490" stroke="white"/>
          <text x={sourceX} y={y + 24} textAnchor="middle" fontSize="12" fill="#0e647c">音源</text>
          {nearCrest && <circle cx={observerX} cy={y} r="14" fill="#ffd586"/>}
          <circle cx={observerX} cy={y} r="7" fill="#b45309" stroke="white"/>
          <text x={observerX} y={y + 24} textAnchor="middle" fontSize="12" fill="#985000">観測者</text>
          {wavelengthStart !== undefined && <>
            <path d={`M${wavelengthStart} ${y + 5}v8m0-4h${wavelengthPx}m0-4v8`}
              fill="none" stroke="#527482"/>
            <text x={wavelengthStart + wavelengthPx / 2} y={y + 25} textAnchor="middle"
              fontSize="12" fill="#315f72">波長 λ</text>
          </>}
        </g>;
      })}
      <text x="16" y="207" fontSize="15" fontWeight="700" fill="#315f72">観測者を通り過ぎた波の長さ</text>
      {rows.map(({label, distance}, index) => {
        const y = 235 + index * 44;
        return <g key={label}>
          <text x="16" y={y + 5} fontSize="13" fill="#315f72">{index ? '近づく' : '静止'}</text>
          <rect x="76" y={y - 8} width={440 * scale} height="16" rx="4" fill="#e7eff2"/>
          <rect x="76" y={y - 8} width={waveDistance * scale} height="16" fill="#0e7490"/>
          {index === 1 && <rect x={76 + waveDistance * scale} y={y - 8} width={observerDistance * scale}
            height="16" fill="#b45309"/>}
          <text x={84 + distance * scale} y={y + 5} fontSize="14" fontWeight="700"
            fill="#315f72">{Math.round(distance)} m</text>
        </g>;
      })}
    </svg>
    {time === 1 && <p role="status">1秒間で、静止なら {soundSpeed} m、近づくと {soundSpeed} ＋ {speed} ＝ <strong>{soundSpeed + speed} m</strong> 分の波が観測者を通り過ぎる。波長は上下で同じだ。</p>}
  </section>;
}

function RoadsideDopplerLab() {
  const {time, setTime, playing, toggle, reset, pause} = usePlayback(1, 9);
  const range = 180;
  const offset = 40;
  const sourceSpeed = 65;
  const emittedX = (2 * time - 1) * range;
  const distance = Math.hypot(emittedX, offset);
  const delay = distance / soundSpeed;
  const frequencyAt = x => sourceFrequency * soundSpeed /
    (soundSpeed + sourceSpeed * x / Math.hypot(x, offset));
  const frequency = frequencyAt(emittedX);
  const towardSpeed = -sourceSpeed * emittedX / distance;
  const xOnGraph = x => 280 + x;
  const emissionX = xOnGraph(emittedX);
  const componentEnd = {
    x: emissionX - towardSpeed * emittedX / distance,
    y: 62 + towardSpeed * offset / distance,
  };
  const componentDirection = Math.atan2(componentEnd.y - 62, componentEnd.x - emissionX);
  const componentMagnitude = Math.abs(towardSpeed);
  const componentLabel = componentMagnitude < .05 ? '0.0 m/s（真横）'
    : componentMagnitude.toFixed(1) + ' m/s（' + (towardSpeed > 0 ? '近づく' : '遠ざかる') + '）';
  const signedComponent = componentMagnitude < .05 ? '0.0'
    : (towardSpeed < 0 ? '-' : '+') + componentMagnitude.toFixed(0);
  const yOnGraph = f => 205 - (f - 340) * .82;
  const curve = Array.from({length: 121}, (_, index) => {
    const x = (index / 60 - 1) * range;
    return (index ? 'L' : 'M') + xOnGraph(x) + ' ' + yOnGraph(frequencyAt(x));
  }).join(' ');
  return <section className="interference-lab huygens-dialogue roadside-doppler">
    <h4>シミュレーション：道路脇では、どこで出た音がいちばん高い？</h4>
    <div className="wave-lab-controls">
      <button type="button" onClick={toggle}>{playing ? '一時停止' : '再生'}</button>
      <button type="button" onClick={reset}>最初から</button>
      <label>音を出した位置：{Math.round(emittedX)} m{' '}
        <input type="range" min="0" max="1" step="any" value={time}
          onChange={event => {pause(); setTime(Number(event.target.value));}}/>
      </label>
      <button type="button" onClick={() => {pause(); setTime(.5);}}>真横の音を確認</button>
    </div>
    <div className="roadside-doppler-visuals">
      <section className="roadside-doppler-panel">
        <h5>道路を上から見た図</h5>
        <svg viewBox="0 21 560 114" width="100%" role="img"
          aria-label={'音を出した位置は ' + Math.round(emittedX) + ' メートル。観測者との距離を変える速度成分は ' + componentLabel}>
          <rect x="16" y="23" width="528" height="109" rx="12" fill="#eef7fa"/>
          <path d="M53 62H532" stroke="#7999a6" strokeWidth="2"/>
          <path d="M280 62V102" stroke="#7999a6" strokeDasharray="4 4"/>
          <line x1={emissionX} y1="62" x2="280" y2="102" stroke="#7999a6" strokeDasharray="4 4"/>
          <path d={'M' + emissionX + ' 62h65m-8-5 8 5-8 5'} fill="none" stroke="#0e7490" strokeWidth="2.5"/>
          <text x={emissionX + 32} y="48" textAnchor="middle" fontSize="14" fill="#0e647c">車の速度</text>
          {componentMagnitude >= .05 && <>
            <line x1={componentEnd.x} y1={componentEnd.y} x2={emissionX + sourceSpeed} y2="62"
              stroke="#ad4828" strokeDasharray="3 3"/>
            <line x1={emissionX} y1="62" x2={componentEnd.x} y2={componentEnd.y} stroke="#ad4828" strokeWidth="3"/>
            <path d="M-8-5L0 0-8 5" transform={'translate(' + componentEnd.x + ' ' + componentEnd.y +
              ') rotate(' + componentDirection * 180 / Math.PI + ') scale(' + Math.min(1, componentMagnitude / 8) + ')'}
              fill="none" stroke="#ad4828" strokeWidth="3"/>
          </>}
          {componentMagnitude < .05 && <path d="M280 73h11V62" fill="none" stroke="#ad4828" strokeWidth="2"/>}
          <circle cx={emissionX} cy="62" r="5" fill="#0e7490"/>
          <circle cx="280" cy="102" r="5" fill="#b45309"/>
          <text x="280" y="122" textAnchor="middle" fontSize="14" fill="#985000">観測者</text>
        </svg>
        <p className="roadside-doppler-component">観測者との距離を変える速度成分 <strong>{componentLabel}</strong></p>
      </section>
      <section className="roadside-doppler-panel">
        <p>届いた振動数 (Hz)</p>
        <svg viewBox="35 26 480 237" width="100%" role="img"
          aria-label={'音を出した位置と届いた振動数のグラフ。現在は ' + frequency.toFixed(1) + ' ヘルツ。'}>
          <path d="M100 34V205H460" fill="none" stroke="#7999a6"/>
          <path d="M280 34V205" stroke="#7999a6" strokeDasharray="4 4"/>
          <path d={'M' + emissionX + ' 34V205'} stroke="#0e7490" strokeOpacity=".5" strokeDasharray="4 4"/>
          {[360, 440, 520].map(f => <g key={f}>
            <line x1="100" x2="460" y1={yOnGraph(f)} y2={yOnGraph(f)}
              stroke={f === sourceFrequency ? '#7999a6' : '#d8e6ec'} strokeDasharray={f === sourceFrequency ? '5 4' : undefined}/>
            <text x="91" y={yOnGraph(f) + 4} textAnchor="end" fontSize="19" fill="#315f72">{f}</text>
          </g>)}
          <path d={curve} fill="none" stroke="#0e7490" strokeWidth="3"/>
          <circle cx={emissionX} cy={yOnGraph(frequency)} r="6" fill="#0e7490" stroke="white" strokeWidth="2"/>
          {[-180, 0, 180].map(x => <text key={x} x={xOnGraph(x)} y="228" textAnchor="middle"
            fontSize="19" fill="#315f72">{x}</text>)}
          <text x="280" y="253" textAnchor="middle" fontSize="19" fill="#315f72">音を出した位置 (m)</text>
        </svg>
      </section>
      <div className="interference-equation doppler-source-formula roadside-doppler-formula">
        <p>観測者に聞こえる振動数</p>
        <p>（<MathFormula expression={"u"}/>は観測者に向かう方向の速度成分）</p>
        <MathFormula expression={
          "\\begin{aligned}f'&=\\frac{v}{v-u_{\\parallel}}f_0\\\\"
          + "&=\\frac{" + soundSpeed + "}{" + soundSpeed
          + "-\\underbrace{(" + signedComponent + ")}_{u_{\\parallel}}}"
          + "\\times " + sourceFrequency + "\\approx " + frequency.toFixed(0)
          + "\\,\\mathrm{Hz}\\end{aligned}"
        } display/>
      </div>
    </div>
  </section>;
}

export default function DopplerEffectLesson() {
  return <section className="huygens-page interference-page">
    <header className="huygens-hero">
      <h2>ドップラー効果</h2>
      <p>音を出す側や聞く側が動くと、耳に届く波の間隔はどう変わる？</p>
    </header>
    <section className="huygens-step alternate">
      <h3>通り過ぎる救急車の音は、なぜ低くなる？</h3>
      <Dialogue turns={[
        ['owl','道ばたで救急車を見送ると、サイレンは近づくときに高く、遠ざかるときに低く聞こえる。'],
        ['ryota','通り過ぎた瞬間に、運転手さんが音程を変えているの？'],
        ['owl','そこまで忙しくないぞ。サイレンは同じ音を出していても、耳に届く波の間隔は変わる。これがドップラー効果だ。'],
        ['ryota','波だとまだピンとこないな。僕は寿司が好きだから、回転寿司で説明してくれない？'],
        ['owl','いいぞ。寿司職人が音源、皿を取って食べるお客が観測者だ。聞こえる振動数を上げるってことは、お客が同じ時間にもっとたくさん食べるってことだな。'],
        ['ryota','じゃあ、まず普通に座って待っていたら、どれくらい食べられるの？'],
        ['owl','職人もお客も動かず、ベルトだけを流してみよう。ここでは職人が1秒に4皿置いて、お客も届いたそばから食べる。とんでもない速さの寿司屋だが、そこは気にするな。'],
      ]}/>
      <SourceComparisonLab sushi stationaryOnly/>
      <Dialogue turns={[
        ['ryota','皿が届くまで少し待つけど、流れ始めたら、職人が1秒で置くのも僕が1秒で食べるのも4皿だ。'],
        ['owl','そのとおり。じゃあ、職人が皿を置くリズムはそのままで、お客が1秒にもっと食べるにはどうする？'],
        ['ryota','ベルトコンベアをもっと速くすればいいんじゃない？'],
        ['owl','いい考えだ。じゃあ、さっきのアニメーションに戻って、ベルトを速くしてみろ。先頭の皿は早く届くけど、そのあとの1秒間に食べた枚数はどうだ？'],
        ['ryota','あれ、やっぱり4皿だ。ベルトが速くなった分だけ、皿どうしの間隔が広がったんだね。'],
        ['owl','そう。1秒に届く数、つまり振動数は変わらない。じゃあ、今度はベルトの速さを固定して考えよう。振動数を変える方法は何がある？'],
        ['ryota','職人がお客の方へ歩きながら皿を置くか、お客が職人の方へ近づきながら食べるか。二つあるね。'],
        ['owl','そうだ。その二つを、今度は音の式で見分けてみよう。'],
      ]}/>
      <div className="interference-equation"><MathFormula expression={'v=f\\lambda'} display/></div>
      <Dialogue turns={[
        ['owl','振動数は「波の速さ ÷ 波長」だ。聞く人から見れば、波に出会う速さが変わる場合と、波長が変わる場合がある。どちらなのか、一つずつ見ていこう。'],
      ]}/>
    </section>
    <section className="huygens-step">
      <StepHeader number="1" kicker="MOVING SOURCE" title="音源が動く場合：波長が変わる">音源の前方に観測者を置き、右向きの波だけを考える。</StepHeader>
      <Dialogue turns={[
        ['owl','まずは止まっている音源だ。1秒に f₀ 回振動するなら、1秒で f₀ 個分の波ができる。先頭の波が音速 v で1秒進むから、その間隔すべてを足すと v × 1秒。波長は、この距離を波の数 f₀ で割ればいい。'],
        ['ryota','たとえば1秒に4個なら、音源から先頭までに4波長分が並ぶんだね。'],
        ['owl','次は音源が速さ u で観測者に近づく場合だ。1秒で出す波の数も、先頭の波の位置も同じ。でも、音源はその間に u × 1秒 だけ前へ進むぞ。'],
        ['ryota','さっきの一つ目、職人がお客の方へ歩く場合だね。先頭はそのままで、どうして後ろだけ詰まるんだろう？'],
        ['owl','今度は職人に歩きながら皿を置いてもらおう。ベルトの速さも皿を置くリズムも、さっき職人が止まっていたときと同じだぞ。'],
      ]}/>
      <SourceComparisonLab sushi/>
      <Dialogue turns={[
        ['ryota','職人があとから歩いても、先頭の皿の進み方は変わらないね。次の皿を、前の皿に近いところへ置くだけなんだ。'],
        ['owl','そう。さて、次は実際に波として考えよう。まずは山の位置だけ追ってみろ。1秒たったら、波の全体も見えるぞ。'],
      ]}/>
      <SourceComparisonLab/>
      <Dialogue turns={[
        ['ryota','波形が出るとよく分かるね。先頭の山は同じ位置なのに、音源が近づく方は山どうしの間隔が狭い。'],
        ['owl','音源が近づくと、1秒間にできた f₀ 個分の波が (v − u) × 1秒 の距離に収まる。波長は波1個分の長さだ。だから、「1秒間にできた波全体の長さ」を、その「1秒間にできた波の数 f₀ 」で割れば、前方の波長 λ′ が求まるぞ。'],
      ]}/>
      <div className="interference-equation">
        <MathFormula expression={"\\lambda'=\\frac{v-u}{f_0}"} display/>
      </div>
      <Dialogue turns={[
        ['owl','波長 λ′ は求まったな。聞こえる振動数 f′ を求めるには、波が進む速さも確かめよう。職人が歩くと皿を置く位置が変わる。じゃあ、ベルトに乗った皿はどんな速さで進む？'],
        ['ryota','皿はベルトの速さで進むよ。職人が歩いても、ベルトの速さは同じだね。'],
        ['owl','音も同じだ。音源が近づくと、次の波を出す位置が前にずれて、波の間隔は狭くなる。出た波は、同じ空気の中を同じ音速で進むぞ。'],
        ['owl','音源が止まっているときと、近づいてくるときの式を並べよう。最初の振動数は f₀、近づいてくるときに聞こえる振動数は f′ とするぞ。'],
      ]}/>
      <div className="interference-equation">
        <MathFormula expression={"\\begin{aligned}\\text{音源が止まっているとき}\\quad &v=f_0\\lambda\\\\\\text{音源が近づくとき}\\quad &v'=f'\\lambda'\\end{aligned}"} display/>
      </div>
      <Dialogue turns={[
        ['owl','そして、波が観測者に届く速さは変わらない。つまり v′ = v だ。以上より、後の式を f′ について解いて、さっき求めた λ′ を代入すればいい。'],
      ]}/>
      <div className="interference-equation">
        <MathFormula expression={"f'=\\frac{v'}{\\lambda'}=\\frac{v}{\\lambda'}=\\frac{v}{(v-u)/f_0}=\\frac{v}{v-u}f_0"} display/>
      </div>
      <section className="doppler-source-summary">
        <h4>小まとめ：音源が動くと、波長はどう変わる？</h4>
        <Dialogue turns={[
          ['ryota','前では波が詰まるから、高く聞こえるんだね。じゃあ、音源の後ろではどう聞こえるの？'],
          ['owl','音源を上から見て、前と後ろを比べよう。止まっていれば、波は毎回同じ場所から出る。右へ動けば、新しい波が出る位置も右へずれる。灰色の点が、それぞれの円の中心だ。'],
        ]}/>
        <CircularSourceLab/>
        <Dialogue turns={[
          ['ryota','前は波面が詰まっていて、後ろは間隔が広い。後ろにいる人には、低く聞こえるんだね。'],
          ['owl','そうだ。止まっている観測者に音源が近づくと波長は短くなり、遠ざかると長くなる。音速は同じだから、近づくときは分母が v − u、遠ざかるときは v ＋ u になるぞ。'],
        ]}/>
        <div className="interference-equation doppler-source-formula">
          <h5>音源が動くときに聞こえる振動数</h5>
          <MathFormula expression={"\\begin{aligned}\\text{近づくとき}\\quad & f'=\\frac{v}{v-u}f_0\\\\\\text{遠ざかるとき}\\quad & f'=\\frac{v}{v+u}f_0\\end{aligned}"} display/>
          <p>観測者は静止。<i>v</i> は音速、<i>u</i> は音源の速さ、<i>f</i>₀ は音源の振動数。</p>
        </div>
      </section>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="2" kicker="MOVING OBSERVER" title="観測者が動く場合：波に出会う速さが変わる">止まった音源が作る波面の間隔は同じ。</StepHeader>
      <Dialogue turns={[
        ['ryota','今度は、僕がお皿を迎えに行く番だね。職人が同じ場所で皿を置いていても、たくさん食べられるのかな？'],
        ['owl','ベルトの横を、皿が流れてくる方へ歩いてみろ。職人が1秒で置く枚数と、最初の皿に出会ってからお客が1秒で食べる枚数を比べてみよう。'],
      ]}/>
      <SourceComparisonLab sushi movingCustomer/>
      <Dialogue turns={[
        ['ryota','僕が歩いても食べる枚数が増えた。さっき職人が歩いたときと同じじゃない？'],
        ['owl','よく見ろ。さっきは皿の間隔が狭くなったけど、今回は同じ間隔のままだ。じゃあ、何が変わった？'],
        ['ryota','僕のほうから皿に近づいてる。同じ間隔でも、次の皿に早く出会うんだ！'],
        ['owl','そう。皿が進む分に、お客が迎えに行く分が加わる。お客と皿の間の距離が縮まる速さ、つまりお客から見た皿の相対速度が大きくなったんだ。'],
        ['owl','音でも、止まっている音源が作る波の間隔、つまり波長 λ は同じだ。観測者が音源に向かって進むと、観測者から見た波の速さ v′ が大きくなる。上下の図で波面の間隔を比べたら、1秒間に何メートル分の波が自分を通り過ぎるかを、赤い部分で比べてみよう。'],
      ]}/>
      <ObserverLab/>
      <Dialogue turns={[
        ['owl','波が音速 v で進み、観測者が速さ w で迎えに行くと、波面との距離は v ＋ w の速さで縮まる。これが、観測者から見た波の速さ v′ だ。'],
        ['ryota','音源が動くときは波長が変わったけど、今回は僕が波に出会う速さが変わったんだね。'],
        ['owl','そうだ。観測者が止まっているときと、音源に近づくときの式を並べよう。'],
      ]}/>
      <div className="interference-equation">
        <MathFormula expression={"\\begin{aligned}\\text{観測者が止まっているとき}\\quad &v=f_0\\lambda\\\\\\text{観測者が近づくとき}\\quad &v'=f'\\lambda'\\end{aligned}"} display/>
      </div>
      <Dialogue turns={[
        ['owl','音源は同じ場所から同じリズムで波を出すから、観測者が動いても波長は λ′ = λ のままだ。後の式を f′ について解き、v′ = v ＋ w と、最初の式から求めた λ = v ÷ f₀ を代入しよう。'],
      ]}/>
      <div className="interference-equation">
        <MathFormula expression={"f'=\\frac{v'}{\\lambda'}=\\frac{v+w}{\\lambda}=\\frac{v+w}{v/f_0}=\\frac{v+w}{v}f_0"} display/>
      </div>
      <Dialogue turns={[
        ['owl','遠ざかるときは、観測者も波と同じ向きへ進む。だから波が追いつく速さは v − w になるぞ。'],
      ]}/>
      <div className="interference-equation doppler-source-formula">
        <h5>観測者が動くときに聞こえる振動数</h5>
        <MathFormula expression={"\\begin{aligned}\\text{近づくとき}\\quad &f'=\\frac{v+w}{\\lambda}=\\frac{v+w}{v}f_0\\\\\\text{遠ざかるとき}\\quad &f'=\\frac{v-w}{\\lambda}=\\frac{v-w}{v}f_0\\end{aligned}"} display/>
        <p>音源は静止。<i>v</i> は音速、<i>w</i> は観測者の速さ、<i>f</i>₀ は音源の振動数。</p>
      </div>
    </section>
    <section className="huygens-step">
      <StepHeader number="3" kicker="SUMMARY" title="まとめ：動くのは音源か、観測者か">どちらが動くかで、振動数が変わる理由が違う。</StepHeader>
      <Dialogue turns={[
        ['ryota','職人が歩くと皿の間隔が変わる。僕が歩くと、皿に出会う速さが変わる。音でも同じだったね。'],
        ['owl','そうだ。音源だけが動くと波長 λ が変わり、観測者だけが動くと波に出会う速さが変わる。次は、その二つを組み合わせてみよう。'],
      ]}/>
      <p><a className="secondary" href="#/learn/part-3-chapter-2-section-2/part-3-chapter-2-section-2-lesson-21-B">次へ：音源と観測者がともに動く場合</a></p>
    </section>
  </section>;
}

export function MovingSourceAndObserverLesson() {
  return <section className="huygens-page interference-page">
    <header className="huygens-hero">
      <h2>音源と観測者がともに動く場合</h2>
      <p>波長の変化と、波に出会う速さの変化を一つの式にまとめる。</p>
    </header>
    <section className="huygens-step">
      <StepHeader number="1" kicker="MOVING SOURCE AND OBSERVER" title="音源と観測者がともに動く場合">波長と、観測者が波に出会う速さの両方を考える。</StepHeader>
      <Dialogue turns={[
        ['owl','音源が動くと波長が変わり、観測者が動くと波に出会う速さが変わる。じゃあ、両方が動いたらどうなる？'],
        ['ryota','お互いに近づくときは、波の間隔も、次の波に出会う速さも変わるのかな？'],
        ['owl','図で確かめよう。左の音源が右へ進むと、前方の波面が詰まる。右の観測者は左へ進むから、右向きに進む波を迎えに行くことになるぞ。'],
      ]}/>
      <figure className="interference-lab">
        <svg viewBox="0 0 560 225" width="100%" role="img"
          aria-label="右へ進む音源の前方では波長が短くなる。右へ進む波と左へ進む観測者が近づく速さは、波の速さ v と観測者の速さ w の和。">
          <rect width="560" height="225" rx="12" fill="#eef7fa"/>
          <path d="M35 107H525" stroke="#a4bac3" strokeDasharray="5 5"/>
          <g textAnchor="middle" fontSize="16" fontWeight="700">
            <text x="68" y="50" fill="#0e647c">音源</text>
            <text x="492" y="50" fill="#985000">観測者</text>
            <text x="114" y="87" fill="#0e647c">u</text>
            <text x="447" y="87" fill="#985000">w</text>
            <text x="310" y="31" fill="#315f72">波の速さ v</text>
          </g>
          <circle cx="68" cy="107" r="9" fill="#0e7490"/>
          <circle cx="492" cy="107" r="9" fill="#b45309"/>
          <path d="M86 107h56m-8-6 8 6-8 6" fill="none" stroke="#0e7490" strokeWidth="2.5"/>
          <path d="M474 107h-55m8-6-8 6 8 6" fill="none" stroke="#b45309" strokeWidth="2.5"/>
          <path d="M276 47h68m-8-6 8 6-8 6" fill="none" stroke="#315f72" strokeWidth="2.5"/>
          {[177, 225, 273, 321, 369].map(x => <path key={x} d="M-5-19Q7 0-5 19"
            transform={'translate(' + x + ' 107)'} fill="none" stroke="#35849c" strokeWidth="2.5"/>)}
          <path d="M274 139v10m0-5h48m0-5v10" fill="none" stroke="#315f72" strokeWidth="2"/>
          <text x="298" y="169" textAnchor="middle" fontSize="17" fill="#315f72">短くなった波長 λ′</text>
          <text x="280" y="205" textAnchor="middle" fontSize="17" fontWeight="700" fill="#315f72">
            観測者が波に出会う速さ v′ = v ＋ w
          </text>
        </svg>
        <figcaption>音源の動きで決まる波長 λ′ と、観測者の動きで決まる出会う速さ v′ を使って、聞こえる振動数を求める。</figcaption>
      </figure>
      <div className="interference-equation">
        <MathFormula expression={"\\lambda'=\\frac{v-u}{f_0},\\qquad v'=v+w"} display/>
        <MathFormula expression={"v'=f'\\lambda'\\quad\\Longrightarrow\\quad f'=\\frac{v'}{\\lambda'}=\\frac{v+w}{(v-u)/f_0}=\\frac{v+w}{v-u}f_0"} display/>
      </div>
      <Dialogue turns={[
        ['ryota','分子は僕が波に出会う速さで、分母の v − u は音源が作る波長から来ているんだね。'],
        ['owl','そのとおり。互いに遠ざかるときは、音源が作る波長は長くなり、観測者には波がゆっくり追いつく。だから分母は v ＋ u、分子は v − w になるぞ。'],
      ]}/>
      <div className="interference-equation doppler-source-formula">
        <h5>音源と観測者がともに動くときに聞こえる振動数</h5>
        <MathFormula expression={"\\begin{aligned}\\text{互いに近づくとき}\\quad &f'=\\frac{v+w}{v-u}f_0\\\\\\text{互いに遠ざかるとき}\\quad &f'=\\frac{v-w}{v+u}f_0\\end{aligned}"} display/>
        <p>風のない空気中で、音源と観測者は一直線上を動く。<i>v</i> は音速、<i>u</i> は音源の速さ、<i>w</i> は観測者の速さ、<i>f</i>₀ は音源の振動数。</p>
      </div>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="2" kicker="ROADSIDE DOPPLER" title="補足：道路脇で聞くドップラー効果">車がどこで出した音が、いちばん高く聞こえる？</StepHeader>
      <Dialogue turns={[
        ['owl','今度は道路脇に立って、近づいてくる車の音を聞こう。車がどこにいるときに出した音が、いちばん高く聞こえると思う？'],
        ['ryota','いちばん近い、僕の真横に車が来たときかな？'],
        ['owl','ではグラフで確かめよう。青い矢印は車の速度。赤い矢印は、その速度を車と君を結ぶ点線の方向に分けた成分だ。真横では青い矢印と点線が直角になるから、赤い成分はゼロになる。'],
      ]}/>
      <RoadsideDopplerLab/>
      <Dialogue turns={[
        ['ryota','真横で出た音は元と同じ高さだ。グラフでは、まだ遠くから近づいている左端のほうが高いんだね。'],
        ['owl','そう。接近側で遠くにいるほど、車の進む向きがこちらへ向かう方向に近くなる。赤い矢印が長くなり、君との距離をより速く縮めるから、音は高くなる。接近側では、さらに遠くなるほど真正面から近づく場合の振動数に近づくぞ。'],
        ['ryota','でも、車が近くに来ると音が高くなった気がするよ。あれは音が大きく聞こえるから？'],
        ['owl','そう。近くでは音は大きく聞こえやすい。音の高さを決めるのは振動数だ。真横で出た音は大きく聞こえても、高さは元の音と同じだぞ。'],
      ]}/>
    </section>
  </section>;
}
