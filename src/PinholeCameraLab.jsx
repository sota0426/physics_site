import React, {useState} from 'react';
import './light-lens.css';

const options = {
  small: {label: '小さな穴', height: 3, brightness: .48, blur: '1px',
    explanation: '一点から来た光のうち、穴を通るのはごくわずか。スクリーン上では小さな範囲に届くので、像は比較的くっきりするが暗い。'},
  wide: {label: '大きな穴', height: 15, brightness: .8, blur: '5px',
    explanation: '通る光は増えるが、物体の同じ一点から来た光がスクリーンの広い範囲に広がる。隣の点から来た光と重なるので、像がぼける。'},
  lens: {label: '凸レンズ', height: 46, brightness: 1, blur: '0px',
    explanation: '物体の同じ一点から別々の方向に進んだ光を、レンズが曲げてスクリーン上の一点に集める。ピントが合えば、明るく、輪郭もはっきりする。'},
};

const openingX = 270;
const screenX = 464;
const axis = 128;
const points = [
  {y: 76, color: '#ac4b37'},
  {y: axis, color: '#246e85'},
];

export function ScreenImagePreview({blur, brightness = 1, label}) {
  return (
  <figure className="pinhole-preview">
    <figcaption>スクリーンに映る像</figcaption>
    <svg viewBox="0 0 200 145" role="img"
      aria-label={label}>
      <rect width="200" height="145" rx="9" fill="#162a35"/>
      <g transform="rotate(180 100 72.5)" style={{opacity: brightness, filter: 'blur(' + blur + ')'}}>
        <path d="M25 104h150" stroke="#91b587" strokeWidth="4"/>
        <rect x="65" y="62" width="70" height="40" rx="2" fill="#fff0c8"/>
        <path d="M54 65l46-31 46 31Z" fill="#dc735e"/>
        <rect x="93" y="78" width="14" height="24" fill="#855c46"/>
        <path d="M74 74h12v13H74Zm40 0h12v13h-12Z" fill="#568eaa"/>
      </g>
    </svg>
  </figure>
  );
}

export default function PinholeCameraLab() {
  const [mode, setMode] = useState('small');
  const {height, brightness, blur, explanation} = options[mode];
  const hasLens = mode === 'lens';
  return <section className="interference-lab lens-ray-lab">
    <h4>シミュレーション：穴だけのカメラと、レンズ付きのカメラ</h4>
    <div className="wave-lab-controls" role="group" aria-label="箱の入り口">
      {Object.entries(options).map(([key, {label}]) =>
        <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)}>{label}</button>)}
    </div>
    <div className="pinhole-display">
    <svg viewBox="0 0 540 254" width="100%" role="img" aria-label={explanation}>
      <rect x="6" y="6" width="528" height="242" rx="12" fill="#eef5f8"/>
      <rect x={openingX} y="48" width={screenX - openingX} height="158" fill="#e0ecf2" stroke="#9bb4c1"/>
      <path d="M40 128H503" stroke="#93aab5" strokeDasharray="4 4"/>
      {hasLens && <path d="M270 82Q296 128 270 174Q244 128 270 82Z"
        fill="#b5d9e7" stroke="#39758d" strokeWidth="2"/>}
      {points.map(({y, color}) => {
        const ends = [-.8, 0, .8].map(fraction => {
          const passY = axis + fraction * height;
          return {passY, endY: hasLens ? 2 * axis - y : 2 * passY - y};
        });
        return <g key={color}>
          {ends.map(({passY, endY}) => <path key={passY}
            d={'M76 ' + y + 'L270 ' + passY + 'L464 ' + endY}
            fill="none" stroke={color} strokeOpacity={mode === 'small' ? '.55' : '.72'} strokeWidth="1.8"/>)}
          <circle cx="76" cy={y} r="4" fill={color}/>
          <line x1={screenX} x2={screenX} y1={ends[0].endY - 3} y2={ends[2].endY + 3}
            stroke={color} strokeWidth="7" strokeLinecap="round" opacity={brightness}/>
        </g>;
      })}
      {!hasLens && <path d={'M270 48V' + (axis - height) + ' M270 ' + (axis + height) + 'V206'}
        stroke="#344f60" strokeWidth="5"/>}
      <path d="M76 128V80m-7 9 7-9 7 9" fill="none" stroke="#344f60" strokeWidth="2"/>
      <path d="M464 48V206" stroke="#344f60" strokeWidth="1.5"/>
      <g textAnchor="middle" fill="#294956" fontSize="15">
        <text x="76" y="156">物体</text>
        <text x="270" y="228">{options[mode].label}</text>
        <text x="464" y="228">スクリーン</text>
      </g>
    </svg>
      <ScreenImagePreview blur={blur} brightness={brightness}
        label={options[mode].label + 'で映る上下逆の家。' + explanation}/>
    </div>
    <div role="status">
      <ul className="pinhole-qualities" aria-label="スクリーン像の特徴">
        <li className={mode === 'small' ? 'pinhole-quality-low' : 'pinhole-quality-high'}>
          {mode === 'small' ? '暗い' : '明るい'}
        </li>
        <li className={mode === 'wide' ? 'pinhole-quality-low' : 'pinhole-quality-high'}>
          {mode === 'wide' ? 'ぼやける' : mode === 'small' ? '比較的くっきり' : 'くっきり'}
        </li>
      </ul>
      <p>{explanation}</p>
    </div>
  </section>;
}
