import React, {useEffect, useState} from 'react';

const animals = {
  dolphin: {name: 'イルカ', target: '魚', speed: 1500, medium: '水中'},
  bat: {name: 'コウモリ', target: '虫', speed: 340, medium: '空気中'},
};

function Animal({dolphin}) {
  return dolphin
    ? <g fill="#9be4ef">
      <path d="M92 76q-9-10-22-9l-12 2q-7-8-13-10l3 13q-12 5-23 3l-9-6 3 11-6 7 14-1q20 5 39 1l-10 11q12-2 21-13l13-2 13-4-11-3Z"/>
      <circle cx="84" cy="75" r="2" fill="#10293b"/>
    </g>
    : <g fill="#d8cff7">
      <path d="M74 79q-20-22-49-21 11 10 11 25 12-7 20 5 8-8 18 1l-4 9 11-6 8 5-1-10 7-6-5-12-8 7-5-8Z"/>
      <circle cx="88" cy="80" r="1.6" fill="#152137"/>
    </g>;
}

export default function EcholocationLab() {
  const [kind, setKind] = useState('dolphin');
  const [distance, setDistance] = useState(10);
  const [hidden, setHidden] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const animal = animals[kind];
  const sourceX = 106;
  const targetX = sourceX + 5.1 * distance;
  const oneWay = distance * .10;
  const total = 2 * oneWay;
  const returned = elapsed >= total;
  const returning = elapsed >= oneWay;
  const waveX = sourceX + (targetX - sourceX) * (returning ? (total - elapsed) : elapsed) / oneWay;
  const travelTime = (2000 * distance / animal.speed).toFixed(1);
  const reset = () => {setPlaying(false); setElapsed(0);};

  useEffect(() => {
    if (!playing) return;
    let frame;
    let previous;
    function tick(now) {
      if (previous !== undefined) {
        const seconds = Math.min(now - previous, 50) / 1000;
        setElapsed(value => Math.min(total, value + seconds));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, total]);
  useEffect(() => {
    if (returned) setPlaying(false);
  }, [returned]);

  return <section className="interference-lab huygens-dialogue" style={{maxWidth: 680}}>
    <h4>アニメーション：音で見る世界</h4>
    <div className="wave-lab-controls" aria-label="動物を選ぶ">
      {Object.entries(animals).map(([key, item]) => <button key={key} type="button" aria-pressed={kind === key}
        onClick={() => {setKind(key); reset();}}>{item.name}</button>)}
    </div>
    <div className="wave-lab-controls">
      <label>{animal.target}までの距離：{distance} m{' '}
        <input type="range" min="5" max="50" step="1" value={distance}
          onChange={event => {setDistance(Number(event.target.value)); reset();}}/>
      </label>
      <label><input type="checkbox" checked={hidden} onChange={event => setHidden(event.target.checked)}/> {animal.target}を隠す</label>
      <button type="button" onClick={() => {
        if (returned) setElapsed(0);
        setPlaying(value => !value);
      }}>{playing ? '一時停止' : elapsed > 0 && !returned ? '再開' : '音を出す'}</button>
      <button type="button" onClick={reset}>最初から</button>
    </div>
    <svg viewBox="0 0 400 155" width="100%" role="img"
      aria-label={animal.name + 'から出た音が' + animal.target + 'に当たり、反射音が戻る模式図'}>
      <rect width="400" height="155" rx="12" fill={kind === 'dolphin' ? '#103951' : '#201f3b'}/>
      <text x="15" y="22" fill="#fff" fontSize="12">{animal.medium}の音速：約 {animal.speed.toLocaleString('ja-JP')} m/s</text>
      <path d={`M${sourceX} 83H${targetX}`} stroke="#c4d9e1" opacity=".65" strokeDasharray="4 5"/>
      <Animal dolphin={kind === 'dolphin'}/>
      {(!hidden || returned) && <g transform={`translate(${targetX} 83)`} fill={returned ? '#85efb9' : '#e2ecf7'}>
        {kind === 'dolphin' ? <path d="M-9 0Q-1-10 9-2L15-7V7L9 2Q-1 10-9 0Z"/>
          : <path d="M-2-3Q-12-14-14-5Q-13 3-2 2Q-8 11-2 8L0 5 2 8Q8 11 2 2Q13 3 14-5Q12-14 2-3L0-5Z"/>}
      </g>}
      {elapsed > 0 && !returned && <g transform={`translate(${waveX} 83) scale(${returning ? -1 : 1} 1)`}
        fill="none" stroke={returning ? '#ffbf78' : '#58dcff'} strokeWidth="2.5">
        <path d="M-12-9Q-4 0-12 9M-5-13Q6 0-5 13M2-17Q16 0 2 17"/>
      </g>}
      <text x="48" y="125" fill="#fff" fontSize="12">{animal.name}</text>
      {(!hidden || returned) && <text x={targetX} y="125" textAnchor="middle" fill="#fff" fontSize="12">{animal.target}</text>}
    </svg>
    <p role="status">{returned ? '反射音が戻った！ 実際の往復時間は約 ' + travelTime + ' ms。'
      : elapsed === 0 ? '音を出して、反射音が戻るまでを追ってみよう。'
        : returning ? '反射音が戻ってくる。' : '短い音が相手に向かって進む。'}</p>
    <p>水色は出した音、オレンジは反射音。動きは観察用にゆっくり表示しています。</p>
  </section>;
}
