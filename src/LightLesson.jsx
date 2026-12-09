import distantTree from './assets/waves/magnifying-glass-distant-tree.png';
import classroomProjection from './assets/waves/convex-lens-classroom-projection.png';
import convexGrid from './assets/waves/convex-lens-grid.png';
import concaveGrid from './assets/waves/concave-lens-grid.png';
import pinholeIntro from './assets/waves/newton-camera-obscura.png';
import PinholeCameraLab from './PinholeCameraLab';
import LightLensLab from './LightLensLab';
import LightBoundaryLab, {ReflectionLawDiagram, RefractionLawDiagram} from './LightBoundaryLab';
import mirrorApple from './assets/waves/apple-plane-mirror.png';
import observerView from './assets/waves/treasure-chest-observer-view.png';
import treasureChest from './assets/waves/treasure-chest-total-reflection.png';
import acrylicRay from './assets/waves/semicircular-acrylic-refraction.png';
import RomerLab from './RomerLab';
import FizeauLab from './FizeauLab';
import React, {useId, useState} from 'react';
import LightSeeingLab, {FlowerVisionComparison, VisibleSpectrum} from './LightSeeingLab';
import {endsWithLessonContent, lightBoundaryLessonId, lightSpeedLessonId, seeingLessonId} from './light-lessons';
import lanterns from './assets/waves/galileo-lantern-experiment.png';
import fizeauExperiment from './assets/waves/fizeau-toothed-wheel-experiment.png';
import fireworks from './assets/waves/fireworks-light-and-sound.png';
import MathFormula from './MathFormula';
import {Dialogue, StepHeader} from './WaveInterferenceLesson';

function FizeauMeasurementDiagram() {
  return <figure className="interference-lab">
    <svg viewBox="0 0 580 453" width="100%" role="img"
      aria-label="光が出たときはすき間の中心、戻ったときは隣の歯の中心が光の通り道に来る。歯から次の歯までの半分、1/(2N) 回転だけ回る。">
      <rect x="4" y="4" width="572" height="445" rx="14" fill="#eef5f8"/>
      {[{x: 147, angle: 22.5, time: '光が出た瞬間', position: 'すき間の中心'},
        {x: 433, angle: 0, time: '光が戻った瞬間', position: '歯の中心'}].map(({x, angle, time, position}) =>
        <g key={time} transform={'translate(' + x + ' 128)'}>
          <circle r="73" fill="#d6e3ea" stroke="#527482" strokeWidth="2"/>
          <g transform={'rotate(' + angle + ')'} fill="#527482">
            {Array.from({length: 8}, (_, i) => <rect key={i} x="-16" y="-94" width="32" height="26"
              transform={'rotate(' + i * 45 + ')'}/>)}
          </g>
          <circle r="12" fill="none" stroke="#527482" strokeWidth="2"/>
          <path d="M0-105V0" stroke="#738a96" strokeWidth="2" strokeDasharray="5 5"/>
          <circle cy="-81" r="9" fill="#ffc548" stroke="#ab7008" strokeWidth="2"/>
          <g textAnchor="middle" fontSize="18" fill="#294956">
            <text y="117" fontWeight="700">{time}</text>
            <text y="143">{position}</text>
          </g>
        </g>)}
      <path d="M249 128H331m-10-8 10 8-10 8" stroke="#294956" fill="none" strokeWidth="2.5"/>
      <text x="290" y="112" textAnchor="middle" fontSize="17" fill="#294956">回転</text>
      <g textAnchor="middle" fontSize="17">
        <path d="M54 338v-13h132v13" fill="none" stroke="#294956" strokeWidth="2"/>
        <text x="120" y="317" fill="#294956">1/N 回転</text>
        {Array.from({length: 8}, (_, i) => <g key={i}>
          <rect x={21 + i * 66} y="347" width="66" height="43"
            fill={i % 2 ? '#fff' : '#527482'} stroke="#91a9b8"/>
          <text x={54 + i * 66} y="375" fill={i % 2 ? '#294956' : 'white'}>{i % 2 ? 'すき間' : '歯'}</text>
        </g>)}
        <path d="M120 397v13h66v-13" fill="none" stroke="#14704f" strokeWidth="2.5"/>
        <text x="153" y="434" fill="#14704f" fontWeight="700">1/(2N) 回転</text>
      </g>
    </svg>
    <figcaption>歯とすき間の幅が等しいと、円周は 2N 等分される。歯車の歯の数は模式的に減らしている。</figcaption>
  </figure>;
}

function FizeauDerivation() {
  const steps = [
    ['歯車が一周する時間', "\\frac{1}{f}\\,\\mathrm{s}"],
    ['一周のうち歯車が回った割合', "\\frac{1}{2N}"],
    ['歯車の回転時間 ＝ 光の往復時間', "t=\\frac{1}{f}\\times\\frac{1}{2N}=\\frac{1}{2Nf}"],
    ['往復距離を時間で割る', "c=\\frac{2L}{t}=4LNf"],
    ['シミュレーションの値を代入', "\\begin{aligned}c&=4\\times8633\\times720\\times12.06\\\\&\\approx3.00\\times10^8\\,\\mathrm{m/s}\\end{aligned}"],
  ];
  return <>
    <dl className="interference-equation fizeau-derivation">
      {steps.map(([label, expression]) => <div key={label}>
        <dt>{label}</dt>
        <dd><MathFormula expression={expression} display/></dd>
      </div>)}
    </dl>
    <Dialogue turns={[
      ['owl','今の計算はシミュレーションの値を使った結果だ。1849年にフィゾーが実際に得た値は、約31万5千 km/s。現在の真空中の値は約29万9,792 km/s だから、約5％大きいだけだった。'],
      ['ryota','えっ、歯車と遠くの鏡で、今の値と5％くらいしか違わなかったの！？'],
      ['owl','ああ。ガリレオがランタンの返事を待ったように、フィゾーも光が戻るのを待った。今度は、光が戻った瞬間を歯車が教えてくれたんだ。'],
    ]}/>
  </>;
}

function MirrorImageDiagram() {
  const mirrorX = 280;
  const apple = {x: 132, y: 82};
  const image = {x: 2 * mirrorX - apple.x, y: apple.y};
  const eyeX = 103;
  return <figure className="interference-lab seeing-flower">
    <svg viewBox="0 0 560 272" width="100%" role="img"
      aria-label="手前のリンゴから出た光が鏡で反射して目に届く。反射光を鏡の奥へ点線で延長すると、鏡に対して対称な位置で交わる。">
      <rect x="8" y="8" width="544" height="251" rx="12" fill="#f1f7fa"/>
      <rect x={mirrorX} y="40" width="250" height="174" fill="#e5eff4"/>
      <path d="M280 43V219" stroke="#4b7185" strokeWidth="5"/>
      <text x={mirrorX} y="33" textAnchor="middle" fontSize="17" fill="#294956">平面鏡</text>
      {[192, 220].map(eyeY => {
        const bounceY = image.y + (eyeY - image.y) * (image.x - mirrorX) / (image.x - eyeX);
        return <g key={eyeY} fill="none" strokeWidth="2.5" strokeLinecap="round">
          <path d={'M' + apple.x + ' ' + apple.y + 'L' + mirrorX + ' ' + bounceY + 'L' + eyeX + ' ' + eyeY}
            stroke="#0e7490"/>
          <path d={'M' + mirrorX + ' ' + bounceY + 'L' + image.x + ' ' + image.y}
            stroke="#895078" strokeDasharray="5 5"/>
        </g>;
      })}
      <circle cx={apple.x} cy={apple.y} r="12" fill="#b54c38"/>
      <circle cx={image.x} cy={image.y} r="12" fill="#f3d5dc" stroke="#895078" strokeWidth="2" strokeDasharray="4 3"/>
      <path d="M63 206Q83 176 103 206Q83 236 63 206Z" fill="white" stroke="#4b7185" strokeWidth="2"/>
      <circle cx="89" cy="206" r="6" fill="#4b7185"/>
      <g textAnchor="middle" fontSize="16" fill="#294956">
        <text x={apple.x} y="60">リンゴ</text>
        <text x={image.x} y="60" fill="#764569">リンゴの虚像</text>
        <text x="83" y="248">目</text>
        <text x="411" y="197" fill="#764569">反射光の延長</text>
      </g>
    </svg>
    <figcaption>実線はリンゴから鏡を経て目に届く光。反射光を鏡の奥へ延長した点線が交わるところに、リンゴがあるように見える。</figcaption>
  </figure>;
}

function LensSurfaceDiagram() {
  return <figure className="interference-lab seeing-flower">
    <svg viewBox="0 0 580 175" width="100%" role="img"
      aria-label="左は凸レンズの表面と裏面で二度曲がる光線。右は薄いレンズの中央で一度だけ曲げて描いた作図。">
      {['実際の光路', '作図のとき'].map((label, index) => <g key={label} transform={'translate(' + index * 290 + ' 0)'}>
        <rect x="5" y="6" width="280" height="161" rx="12" fill="#eef5f8"/>
        <text x="145" y="31" textAnchor="middle" fontSize="17" fontWeight="700" fill="#294956">{label}</text>
        <path d="M18 117H268" stroke="#829ba8" strokeDasharray="4 4"/>
        <path d="M145 47Q201 117 145 159Q89 117 145 47Z" fill="#b7dbeb" stroke="#447c92" strokeWidth="2"/>
        {index === 1 && <path d="M145 47V159" fill="none" stroke="#315f72" strokeWidth="1.7" strokeDasharray="4 4"/>}
        <path d={index === 0 ? 'M20 77H127L170 88L238 117' : 'M20 77H145L238 117'}
          stroke="#a24530" strokeWidth="2.5" fill="none"/>
        {(index === 0 ? [[127, 77], [170, 88]] : [[145, 77]]).map(([x, y]) =>
          <circle key={x} cx={x} cy={y} r="3.5" fill="#a24530"/>)}
        <circle cx="238" cy="117" r="4" fill="#294956"/>
        <text x="238" y="139" textAnchor="middle" fontSize="14" fill="#294956">焦点</text>
      </g>)}
    </svg>
  </figure>;
}

function ConvexImageDiagram({projector = false}) {
  const [hideLens, setHideLens] = useState(false);
  const [screenPlaced, setScreenPlaced] = useState(true);
  const title = projector ? 'プロジェクター：拡大した実像を映す' : '虫眼鏡：大きな虚像を見る';
  return <figure className="interference-lab seeing-flower">
    {projector ? <div className="wave-lab-controls">
      <button type="button" className="lens-visibility-toggle" aria-pressed={screenPlaced}
        onClick={() => setScreenPlaced(value => !value)}>
        {screenPlaced ? 'スクリーンを外す' : 'スクリーンを置く'}
      </button>
    </div> : <div className="wave-lab-controls">
      <button type="button" className="lens-visibility-toggle" aria-pressed={hideLens} onClick={() => setHideLens(value => !value)}>
        {hideLens ? 'レンズの図を表示する' : 'レンズの図を隠す'}
      </button>
    </div>}
    <svg viewBox="0 0 500 192" width="100%" role="img" aria-label={title}>
      <rect x="5" y="5" width="490" height="182" rx="12" fill="#eef5f8"/>
      <path d="M28 100H470" stroke="#829ba8" strokeDasharray="4 4"/>
      {!hideLens && <>
      <path d="M250 30Q288 100 250 166Q212 100 250 30Z" fill="#b7dbeb" stroke="#447c92" strokeWidth="2"/>
      <path d="M250 30V166" stroke="#447c92" strokeDasharray="4 4"/>
      </>}
      {projector ? <>
        {screenPlaced && <rect x="397" y="30" width="6" height="123" rx="2" fill="white" stroke="#7894a3" strokeWidth="2"/>}
        <path d={screenPlaced ? "M175 125H250L400 50 M175 125L400 50" : "M175 125H250L458 21 M175 125L458 30.67"} fill="none" stroke="#a24530" strokeWidth="2"/>
        <path d={screenPlaced ? "M175 100V125m-5-7 5 7 5-7 M400 100V50m-6 9 6-9 6 9" : "M175 100V125m-5-7 5 7 5-7"}
          fill="none" stroke="#285f76" strokeWidth="3"/>
      </> : <>
        <path d={hideLens ? "M250 74L392 110.92 M250 100L392 173.84" : "M200 74H250L392 110.92 M200 74L392 173.84"} fill="none" stroke="#a24530" strokeWidth="2"/>
        <path d="M250 74L150 48 M250 100L150 48 M150 100V48m-6 9 6-9 6 9"
          fill="none" stroke="#754578" strokeWidth="2" strokeDasharray="5 4"/>
        {!hideLens && <path d="M200 100V74m-5 7 5-7 5 7" fill="none" stroke="#285f76" strokeWidth="3"/>}
        <path d="M380 110Q395 92 410 110Q395 128 380 110Z" fill="white" stroke="#285f76" strokeWidth="2"/>
        <circle cx="395" cy="110" r="4" fill="#285f76"/>
      </>}
      {(projector ? [200, 300] : [150, 350]).map(x => <g key={x} fill="#294956">
        <circle cx={x} cy="100" r="3"/>
        <text x={x} y="118" textAnchor="middle" fontSize="12">焦点</text>
      </g>)}
      <g textAnchor="middle" fill="#294956" fontSize="14">
        {!hideLens && <text x="250" y="181">凸レンズ</text>}
        {projector ? <>
          <text x="167" y="150">投影する元の像</text>
          {screenPlaced ? <>
            <text x="400" y="22">スクリーン</text>
            <text x="400" y="173">拡大された実像</text>
          </> : <>
            <circle cx="400" cy="50" r="4" fill="#a24530"/>
            <text x="400" y="82">光が集まる位置</text>
          </>}
        </> : <>
          {!hideLens && <text x="200" y="127">物体</text>}
          <text x="127" y="35" fill="#754578">拡大された虚像</text>
          <text x="395" y="141">目</text>
        </>}
      </g>
    </svg>
    <figcaption aria-live="polite"><strong>{title}。</strong> {projector
      ? screenPlaced ? '光が集まる位置にスクリーンを置くと、鮮明な像が映る。'
        : '光は一点に集まって実像を結び、その先へ進み続ける。この位置にスクリーンを置くと像を映せる。'
      : hideLens ? 'レンズと入射光の描画を隠すと、目に届く光が大きな像の先端から来たように見える。'
        : 'レンズを出て広がる光を破線で延長すると、物体より大きな像の先端が見つかる。'}</figcaption>
  </figure>;
}

function LensTriangleOptions({pair, onChange}) {
  const groupName = useId();
  const throughCenter = pair === 'center';
  return <fieldset className="lens-triangle-options">
      <legend>相似な三角形を選ぶ</legend>
      <label><input type="radio" name={groupName} checked={pair === 'overview'} onChange={() => onChange('overview')}/> 全体図</label>
      <label><input type="radio" name={groupName} checked={throughCenter} onChange={() => onChange('center')}/> レンズの中心を通る光</label>
      <label><input type="radio" name={groupName} checked={pair === 'focus'} onChange={() => onChange('focus')}/> 焦点を通る光</label>
    </fieldset>;
}

function LensTriangleDiagram() {
  const [pair, setPair] = useState('overview');
  const overview = pair === 'overview';
  const throughCenter = pair === 'center';
  const accent = overview ? '#333' : throughCenter ? '#19748a' : '#a24530';

  return <figure className="interference-lab seeing-flower">
    <LensTriangleOptions pair={pair} onChange={setPair}/>
    <svg viewBox="0 0 500 205" width="100%" role="img"
      aria-label={overview ? '凸レンズ、物体、焦点、実像と二本の光線の全体図。' : throughCenter ? 'レンズの中心を挟む青い三角形。底辺は a と b。' : '焦点を挟む橙色の三角形。底辺は f と b − f。'}>
      {!overview && <path d={throughCenter ? 'M114 93V55L200 93Z M200 93L372 169V93Z'
        : 'M200 93V55L257.33 93Z M257.33 93L372 169V93Z'}
        fill={throughCenter ? '#d1eaf3' : '#f3d9c4'} stroke={accent} strokeWidth="1.7"/>}
      <path d="M64 93H465" stroke={overview ? "#555" : "#7894a3"} strokeDasharray="4 4"/>
      <path d="M200 31V179" stroke={overview ? "#555" : "#447c92"} strokeWidth="2" strokeDasharray="4 4"/>
      <g fill="none" strokeWidth="2">
        <path d="M114 55H200L372 169" stroke={overview || !throughCenter ? accent : '#a0b3bd'}/>
        <path d="M114 55L372 169" stroke={overview || throughCenter ? accent : '#a0b3bd'}/>
        {!overview && <path d={throughCenter ? 'M114 85H122V93 M364 93V101H372' : 'M200 85H208V93 M364 93V101H372'}
          stroke={accent}/>}
      </g>
      <circle cx="257.33" cy="93" r="4" fill={accent}/>
      {overview && <path d="M114 93V55l-4 7m4-7 4 7 M372 93V169l-4-7m4 7 4-7"
        fill="none" stroke={accent} strokeWidth="2"/>}
      <g fontSize="14" fill={overview ? "#555" : "#294956"} textAnchor="middle">
        <text x="114" y="44">物体</text><text x="372" y="188">実像</text>
        <text x="200" y="24">凸レンズ</text>
        <text x="257" y={overview || !throughCenter ? 137 : 114}>焦点</text>
      </g>
      <g fontSize="15" fontWeight="bold" fill={accent} textAnchor="middle">
        <text x={overview || throughCenter ? 99 : 185} y="80">h</text><text x="387" y="139">H</text>
        {(overview || throughCenter) && <>
          <text x="157" y="113">a</text><text x="286" y="84">b</text>
        </>}
        {(overview || !throughCenter) && <>
          <text x="228" y="113">f</text><text x="315" y="113">b − f</text>
        </>}
      </g>
    </svg>
    <figcaption aria-live="polite">
      {overview ? '物体から出た二本の光は、凸レンズの右側で交わって実像を結ぶ。' : <>
      二つとも直角三角形で、{throughCenter ? 'レンズの中心' : '焦点'}で向かい合う角も等しい。だから相似になる。
      {throughCenter ? ' 底辺は a と b。' : ' 底辺は f と b − f。左の高さは、入射光が水平なので物体の高さ h と同じ。'}
      <MathFormula expression={throughCenter ? String.raw`\frac{H}{h}=\frac{b}{a}` : String.raw`\frac{H}{h}=\frac{b-f}{f}`} display/>
      </>}
    </figcaption>
  </figure>;
}

function VirtualLensDerivation() {
  const [pair, setPair] = useState('overview');
  const overview = pair === 'overview';
  const throughCenter = pair === 'center';
  const accent = overview ? '#333' : throughCenter ? '#19748a' : '#a24530';
  const steps = [
    ['中心を通る光でできる三角形を比べる', String.raw`\frac{H}{h}=\frac{d}{a}`],
    ['焦点を通る光でできる三角形を比べる', String.raw`\frac{H}{h}=\frac{f+d}{f}`],
    ['二つの底辺の比を等しいと置き、両辺を整理する', String.raw`\frac{d}{a}=\frac{f+d}{f}\quad\Longrightarrow\quad\frac{1}{a}-\frac{1}{d}=\frac{1}{f}`],
    ['物体と同じ側にできる虚像なので、像の位置を b = −d と置く', String.raw`\boxed{\frac{1}{a}+\frac{1}{b}=\frac{1}{f}}`],
  ];
  return <>
    <figure className="interference-lab seeing-flower">
      <LensTriangleOptions pair={pair} onChange={setPair}/>
      <svg viewBox={overview ? "0 0 500 235" : "0 0 500 205"} width="100%" role="img"
        aria-label="凸レンズを出た光を逆に延長すると、物体と同じ側の虚像で交わる。">
        {!overview && <>
        <path d={throughCenter ? 'M80 35V125H260Z' : 'M80 35V125H350Z'}
          fill={throughCenter ? '#d1eaf3' : '#f3d9c4'}/>
        <path d={throughCenter ? 'M200 95V125H260Z' : 'M260 95V125H350Z'}
          fill={accent} fillOpacity=".28" stroke={accent}/>
        <path d={throughCenter ? 'M80 117H88V125 M200 117H208V125' : 'M80 117H88V125 M260 117H268V125'}
          fill="none" stroke={accent}/>
        </>}
        <path d="M35 125H470 M260 24V165" fill="none" stroke={overview ? "#555" : "#7894a3"} strokeDasharray="4 4"/>
        <path d="M200 95L260 125L360 175" fill="none" stroke={overview || throughCenter ? accent : "#a0b3bd"} strokeWidth="2"/>
        <path d="M200 95H260L470 165" fill="none" stroke={overview || !throughCenter ? accent : "#a0b3bd"} strokeWidth="2"/>
        <path d="M80 35L200 95" fill="none" stroke={overview || throughCenter ? accent : "#a0b3bd"} strokeWidth="2" strokeDasharray="5 4"/>
        <path d="M80 35L260 95" fill="none" stroke={overview || !throughCenter ? accent : "#a0b3bd"} strokeWidth="2" strokeDasharray="5 4"/>
        <path d="M80 125V35l-5 8m5-8 5 8" fill="none" stroke={overview ? "#555" : "#536179"} strokeWidth="2" strokeDasharray="4 3"/>
        <path d="M200 125V95l-5 8m5-8 5 8" fill="none" stroke={overview ? "#555" : "#294956"} strokeWidth="2"/>
        <circle cx="350" cy="125" r="4" fill={overview ? accent : "#a24530"}/>
        <g fontSize="14" textAnchor="middle" fill={overview ? "#555" : "#294956"}>
          <text x="80" y="25">虚像</text><text x="65" y="85">H</text>
          <text x="196" y="82">物体</text><text x={overview || throughCenter ? 187 : 247} y="116" fill={accent}>h</text>
          <text x="260" y="19">凸レンズ</text><text x="350" y="113">焦点</text>
          {(overview || throughCenter) && <text x="170" y="191" fill={accent}>d</text>}
          {(overview || !throughCenter) && <text x="215" y={overview ? 221 : 167} fill={accent}>d ＋ f</text>}
          {(overview || throughCenter) && <text x="230" y="160" fill={accent}>a</text>}
          {(overview || !throughCenter) && <text x="305" y="119" fill={accent}>f</text>}
        </g>
        {(overview || throughCenter) && <g fill="none" stroke={accent}>
          <path d="M200 130V141 M80 130V172 M260 130V172" strokeDasharray="2 3"/>
          <path d="M200 136v9H260v-9 M80 166v10H260v-10"/>
        </g>}
        {(overview || !throughCenter) && <path
          d={overview ? 'M80 196v10H350v-10' : 'M80 142v10H350v-10'}
          fill="none" stroke={accent}/>}
      </svg>
      <figcaption aria-live="polite">
        {overview ? '光線を破線で延長すると、虚像の位置が分かる。a は物体からレンズまで、d は虚像からレンズまでの距離。' : <>
        二つとも直角三角形で、{throughCenter ? 'レンズの中心' : '焦点'}の角を共有するので相似になる。
        {throughCenter ? ' 底辺は a と d。a は物体からレンズまで、d は虚像からレンズまでの距離。' : ' 底辺は f と d ＋ f。小さい三角形の高さは、入射光が水平なので物体の高さ h と同じ。'}
        <MathFormula expression={steps[throughCenter ? 0 : 1][1]} display/>
        </>}
      </figcaption>
    </figure>
    <dl className="interference-equation fizeau-derivation">
      {steps.map(([label, expression]) => <div key={label}>
        <dt>{label}</dt>
        <dd><MathFormula expression={expression} display/></dd>
      </div>)}
    </dl>
    <Dialogue turns={[
      ['ryota','あれ、結局さっきと同じ式じゃん。マイナスはどこに行ったの？'],
      ['owl','式の形は同じだ。マイナスは b の値に入っているぞ。b はレンズを原点にした像の位置で、光が進む右向きを正とする。'],
      ['ryota','右にできればプラス、左にできればマイナスってこと？'],
      ['owl','そのとおり。b が正なら、レンズを通った側に実像ができて、そこにスクリーンを置けば映る。b が負なら、物体と同じ側に虚像が見える。式は一つで、符号を見れば像の種類まで分かるぞ。'],
    ]}/>
    <section className="interference-lab lens-formula-summary">
      <LensFormulaSelector convexOnly/>
    </section>
  </>;
}

function ConcaveLensDerivation() {
  const [pair, setPair] = useState('overview');
  const overview = pair === 'overview';
  const throughCenter = pair === 'center';
  const accent = overview ? '#333' : throughCenter ? '#19748a' : '#a24530';
  const centerStroke = overview || throughCenter ? accent : '#a0b3bd';
  const focusStroke = overview || !throughCenter ? accent : '#a0b3bd';
  const steps = [
    ['レンズの中心を通る光でできる相似な三角形を比べる', String.raw`\frac{H}{h}=\frac{d}{a}`],
    ['手前の焦点を通る破線でできる相似な三角形を比べる', String.raw`\frac{H}{h}=\frac{F-d}{F}`],
    ['底辺の比を等しいと置き、整理する', String.raw`\frac{d}{a}=\frac{F-d}{F}\quad\Longrightarrow\quad\frac{1}{a}-\frac{1}{d}=-\frac{1}{F}`],
  ];
  return <>
    <Dialogue turns={[
      ['ryota','物体を焦点の向こうまで動かしても、光は右側で集まらないね。'],
      ['owl','凹レンズは、実物から来た光を通すと、物体が焦点の内側でも外側でも右側に実像を結ばない。破線をたどると、左側の焦点とレンズの間に虚像が見えるぞ。'],
      ['ryota','じゃあ、また三角形の出番？'],
      ['owl','察しがいいな。焦点からレンズまでの距離を F、虚像からレンズまでを d としよう。今度は焦点と虚像の間が F − d だ。'],
    ]}/>
    <figure className="interference-lab seeing-flower">
      <LensTriangleOptions pair={pair} onChange={setPair}/>
      <svg viewBox="0 0 500 218" width="100%" role="img"
        aria-label={overview ? '凹レンズ、物体、焦点、虚像と二本の光線の全体図。'
          : throughCenter ? 'レンズの中心で角を共有する青い三角形。底辺は a と d。'
            : '焦点で角を共有する橙色の三角形。底辺は F と F − d。'}>
        {!overview && <>
          <path d={throughCenter ? 'M110 65V125H260Z' : 'M160 125H260V65Z'}
            fill={throughCenter ? '#d1eaf3' : '#f3d9c4'}/>
          <path d={throughCenter ? 'M200 101V125H260Z' : 'M160 125H200V101Z'}
            fill={accent} fillOpacity=".28"/>
          <path d={throughCenter ? 'M110 118H117V125 M200 118H207V125' : 'M260 118H253V125 M200 118H193V125'}
            stroke={accent} fill="none"/>
        </>}
        <path d="M50 125H465 M260 25V180" stroke="#777" strokeDasharray="4 4"/>
        <g fill="none" strokeWidth="2">
          <path d="M110 65L260 125L440 197" stroke={centerStroke}/>
          <path d="M110 65H260L345 14" stroke={focusStroke}/>
          <path d="M160 125L260 65" stroke={focusStroke} strokeDasharray="5 4"/>
          <path d="M200 125V101l-4 6m4-6 4 6" stroke="#555" strokeDasharray="4 3"/>
          <path d="M110 125V65l-4 6m4-6 4 6" stroke="#444"/>
        </g>
        <circle cx="160" cy="125" r="3" fill={focusStroke}/>
        <g fill="none" stroke={accent}>
          {(overview || throughCenter) && <path d="M200 132v7H260v-7 M110 178v7H260v-7"/>}
          {(overview || !throughCenter) && <path d="M160 155v7H260v-7 M160 132v7H200v-7"/>}
        </g>
        <g fill="#444" fontSize="14" textAnchor="middle">
          <text x="110" y="53">物体</text><text x="205" y="83">虚像</text>
          <text x="260" y="20">凹レンズ</text><text x="145" y="119">焦点</text>
          <text x={overview || throughCenter ? 96 : 274} y="99" fill={accent}>h</text>
          <text x="213" y="116" fill={accent}>H</text>
          {(overview || throughCenter) && <>
            <text x="230" y="153" fill={accent}>d</text><text x="185" y="201" fill={accent}>a</text>
          </>}
          {(overview || !throughCenter) && <>
            <text x="210" y="178" fill={accent}>F</text><text x="180" y="153" fill={accent}>F − d</text>
          </>}
        </g>
      </svg>
      <figcaption aria-live="polite">
        {overview ? '光の延長が交わるところに虚像が見える。a は物体から、d は虚像から、F は焦点からレンズまでの距離。' : <>
          {throughCenter ? 'レンズの中心の角を共有する二つの直角三角形。底辺は a と d。'
            : '焦点の角を共有する二つの直角三角形。底辺は F と F − d。入射光が水平なので、レンズでの高さは物体と同じ h。'}
          <MathFormula expression={steps[throughCenter ? 0 : 1][1]} display/>
        </>}
      </figcaption>
    </figure>
    <dl className="interference-equation fizeau-derivation">
      {steps.map(([label, expression]) => <div key={label}>
        <dt>{label}</dt>
        <dd><MathFormula expression={expression} display/></dd>
      </div>)}
    </dl>
    <Dialogue turns={[
      ['ryota','今度は右辺にもマイナスがついた。やっぱり別の公式？'],
      ['owl','ここで符号をそろえよう。虚像は物体側だから b = −d。凹レンズでは、平行光が物体側の焦点から広がって見えるから f = −F と置く。これで凸レンズと同じ式になるぞ。'],
    ]}/>
    <section className="interference-lab lens-formula-summary">
      <LensFormulaCase kind="concave" showSigns={false}/>
      <div className="lens-concave-summary">
        <h4>凹レンズ（まとめ）</h4>
        <dl>
          <div>
            <dt>焦点距離 <MathFormula expression="f<0"/></dt>
            <dd>レンズから焦点までが 5 cm なら、<MathFormula expression={String.raw`f=-5\,\mathrm{cm}`}/> と表す。</dd>
          </div>
          <div>
            <dt>像の位置 <MathFormula expression="b<0"/></dt>
            <dd>実物をどこに置いても、物体側の焦点とレンズの間に虚像が見える。</dd>
          </div>
        </dl>
      </div>
    </section>
    <LensFormulaSummary/>
  </>;
}

const lensFormula = String.raw`\boxed{\frac{1}{a}+\frac{1}{b}=\frac{1}{f}}`;

const lensFormulaCases = {
  real: {
    title: '凸レンズの実像', objectX: 130, imageX: 400, focalX: 280,
    signs: 'a > f > 0、b > 0。実像はレンズを通った側にでき、スクリーンに映せる。',
  },
  virtual: {
    title: '凸レンズの虚像', objectX: 180, imageX: 100, focalX: 280,
    signs: '0 < a < f、b < 0。虚像は物体側に見え、スクリーンには映せない。',
  },
  concave: {
    title: '凹レンズの虚像', objectX: 100, imageX: 180, focalX: 160,
    signs: 'f < 0、b < 0。虚像は物体側の焦点とレンズの間に見える。',
  },
};

const lensFormulaExamples = {
  real: {distances: [15, 30, 10], given: String.raw`a=15,\quad f=10`, substitution: String.raw`\frac{1}{15}+\frac{1}{b}=\frac{1}{10}`, equation: String.raw`\frac{1}{b}=\frac{1}{10}-\frac{1}{15}=\frac{1}{30}`, result: 'b=+30', image: 'レンズを通った側に実像'},
  virtual: {distances: [10, 30, 15], given: String.raw`a=10,\quad f=15`, substitution: String.raw`\frac{1}{10}+\frac{1}{b}=\frac{1}{15}`, equation: String.raw`\frac{1}{b}=\frac{1}{15}-\frac{1}{10}=-\frac{1}{30}`, result: 'b=-30', image: '物体と同じ側に虚像'},
  concave: {distances: [15, 5, 7.5], given: String.raw`a=15,\quad f=-7.5`, substitution: String.raw`\frac{1}{15}+\frac{1}{b}=\frac{1}{-7.5}`, equation: String.raw`\frac{1}{b}=-\frac{1}{7.5}-\frac{1}{15}=-\frac{1}{5}`, result: 'b=-5', image: '物体と同じ側に虚像'},
};

function LensFormulaExample({kind}) {
  const {given, substitution, equation, result, image} = lensFormulaExamples[kind];
  return <div className="lens-formula-example">
    <h5>数値例（単位 cm）</h5>
    <dl>
      <div><dt>与えられた値</dt><dd><MathFormula expression={given}/></dd></div>
      <div><dt>公式に代入</dt><dd><MathFormula expression={substitution}/></dd></div>
      <div><dt><MathFormula expression={String.raw`\frac{1}{b}`}/> を求める</dt><dd><MathFormula expression={equation}/></dd></div>
      <div className="lens-example-result"><dt>像の位置</dt><dd><strong><MathFormula expression={result}/></strong><span>{image}</span></dd></div>
    </dl>
  </div>;
}

function LensFormulaCase({kind, showFormula = true, showSigns = true, showValues = false}) {
  const {title, objectX, imageX, focalX, signs} = lensFormulaCases[kind];
  const real = kind === 'real';
  const lensX = 220;
  const axisY = 62;
  const imageTip = real ? 86 : kind === 'virtual' ? 26 : 54;
  const dimensions = [
    {x: objectX, y: 104, label: '物体まで', symbol: 'a', color: '#24598b'},
    {x: imageX, y: 134, label: '像まで', symbol: real ? 'b' : '|b|', color: '#754578'},
    {x: focalX, y: 164, label: '焦点まで', symbol: kind === 'concave' ? '|f|' : 'f', color: '#80570f'},
  ];
  return <>
    <h4>{showFormula ? title + 'の公式' : title}</h4>
    {showFormula && <MathFormula expression={lensFormula} display/>}
    <svg className="lens-formula-diagram" viewBox="0 0 440 190" width="100%" role="img"
      aria-label={title + 'の位置図。a は物体、b は像、f は焦点の位置をレンズから測る。'}>
      <path d="M38 62H424" stroke="#7894a3" strokeDasharray="4 4"/>
      <path d={kind === 'concave' ? 'M211 22H229Q217 58 229 94H211Q223 58 211 22Z'
        : 'M220 22Q241 58 220 94Q199 58 220 22Z'} fill="#d1eaf3" stroke="#447c92"/>
      <path d={`M${objectX} ${axisY}V${kind === 'concave' ? 38 : 50}l-3 5m3-5 3 5`} fill="none" stroke="#294956" strokeWidth="2"/>
      <path d={`M${imageX} ${axisY}V${imageTip}l-3 ${real ? -5 : 5}m3 ${real ? 5 : -5} 3 ${real ? -5 : 5}`}
        fill="none" stroke="#536179" strokeWidth="2" strokeDasharray={real ? undefined : '3 2'}/>
      <circle cx={focalX} cy={axisY} r="3" fill="#294956"/>
      <g fontSize="13" textAnchor="middle" fill="#294956">
        <text x={objectX} y={kind === 'concave' ? 30 : 41}>物体</text><text x={imageX} y={real ? 40 : imageTip - 8}>{real ? '実像' : '虚像'}</text>
        <text x={lensX} y="16">{kind === 'concave' ? '凹レンズ' : '凸レンズ'}</text>
        <text x={focalX} y={kind === 'concave' ? 82 : 51}>焦点</text>
        {dimensions.map(({x, y, label, symbol, color}, index) => <g key={symbol}>
          <path d={`M${x} ${y - 5}v5H${lensX}v-5`} fill="none" stroke={color} strokeWidth="1.5"/>
          <text x={(x + lensX) / 2} y={y + 16} fill={color} fontWeight="bold">
            {label} {symbol}{showValues ? ` = ${lensFormulaExamples[kind].distances[index]} cm` : ''}
          </text>
        </g>)}
      </g>
    </svg>
    {showSigns && <p>{signs}</p>}
  </>;
}

function LensFormulaSelector({convexOnly = false}) {
  const [kind, setKind] = useState('real');
  const groupName = useId();
  const cases = convexOnly ? ['real', 'virtual', 'summary'] : ['real', 'virtual', 'concaveReal', 'concave'];
  return <>
    <fieldset className={convexOnly ? "lens-triangle-options" : "lens-triangle-options lens-formula-matrix"}>
      <legend>像のでき方を選ぶ</legend>
      {cases.map(value => <label key={value}>
        <input type="radio" name={groupName} checked={kind === value} onChange={() => setKind(value)}/> {value === 'summary' ? '凸レンズ（まとめ）' : value === 'concaveReal' ? '凹レンズの実像' : lensFormulaCases[value].title}
      </label>)}
    </fieldset>
    <div className="lens-formula-selected" aria-live="polite">
      {kind === 'summary' ? <>
        <h4>凸レンズ（まとめ）</h4>
        <p>凸レンズでは焦点距離 <MathFormula expression="f>0"/>。実像と虚像は同じ公式で表せる。</p>
        <MathFormula expression={lensFormula} display/>
        <div className="lens-formula-signs">
          <MathFormula expression={String.raw`b\begin{cases}>0 & \text{実像の場合}\\<0 & \text{虚像の場合}\end{cases}`} display/>
        </div>
        <p>正ならレンズを通った側、負なら物体と同じ側に像ができる。</p>
        <p><MathFormula expression="a=f"/> のときは、レンズを出た光が平行になり、有限の位置には像ができない。</p>
      </> : kind === 'concaveReal' ? <>
        <h4>凹レンズの実像</h4>
        <p><strong>実像は存在しない。</strong> </p>
      </> : <>
        <LensFormulaCase kind={kind} showFormula={convexOnly} showValues={!convexOnly}/>
        {!convexOnly && <LensFormulaExample kind={kind}/>}
      </>}
    </div>
  </>;
}

function LensFormulaSummary() {
  return <section className="interference-lab lens-formula-summary">
    <h4>レンズの公式（まとめ）</h4>
    <div className="lens-formula-overview">
      <div className="lens-formula-main">
        <MathFormula expression={lensFormula} display/>
      </div>
      <dl>
        <div><dt><i>a</i></dt><dd>物体からレンズまでの距離を正の値として表す。</dd></div>
        <div><dt><i>b</i></dt><dd>レンズから像までの距離を、実像なら正、虚像なら負の値として表す。</dd></div>
        <div><dt><i>f</i></dt><dd>レンズから焦点までの距離を、凸レンズなら正、凹レンズなら負の値として表す。</dd></div>
      </dl>
    </div>
    <LensFormulaSelector/>
  </section>;
}

export default function LightLesson({unit, lesson}) {
  const isLightBoundary = unit.id === lightBoundaryLessonId;
  const isLensIntro = unit.id.endsWith('-lesson-24-A');
  const isSeeing = unit.id === seeingLessonId;
  const isLightSpeed = unit.id === lightSpeedLessonId;
  return <section className="huygens-page interference-page">
    {!isLensIntro && <section className="huygens-step alternate">
      {isLightSpeed && <figure className="seeing-flower">
        <div className="seeing-flower-labels">
          <strong>先に光が見える</strong>
          <strong>あとから音が聞こえる</strong>
        </div>
        <img src={fireworks} width="1774" height="887"
          alt="川の向こうの花火が開いた場面と、同じ花火の音が届くころに光が薄れている場面。"/>
        <figcaption>約1 km先の花火なら、光は約3マイクロ秒（0.000003秒）で届き、音が聞こえるのは約3秒後。</figcaption>
      </figure>}
      <Dialogue turns={isLightSpeed ? [
        ['owl', lesson.intro],
        ['ryota','音のほうが、僕のところに届くまでに時間がかかるから？'],
        ['owl','そう。空気中の音の速さは、だいたい340 m/sだったな。じゃあ、光の速さはどれくらいか知っているか？'],
        ['ryota','ものすごく速いのは分かるけど、数字までは覚えてないな。'],
        ['owl','真空中では約3.0×10⁸ m/s。キロメートルに直すと、毎秒約30万 km だ。地球の一周は約4万 km だから、光が一秒で進む距離は地球の円周のおよそ7周半ぶん。こっちのほうが想像しやすいだろ？'],
        ['ryota','一秒で地球7周半！？ そんなに速いものを、どうやって測ったの？'],
        ['owl','まずは、光が届くまでに時間がかかるのかを確かめるところからだ。ガリレオはそのために、二つのランタンを使おうと考えた。どんな実験だったか、見てみよう。'],
      ] : isLightBoundary ? [
        ['owl', lesson.intro],
        ['ryota','見れば分かるよ。この世界は立体なんだし。'],
        ['owl','世界が立体なのはそうだな。で、目はどうやって奥行きまで分かるんだ？'],
        ['ryota','え、言われてみると、どれくらい遠いかってどうやって分かるんだろう。'],
        ['owl','光線を一本だけ考えると、目に入った向きから、物がどちらにあるかは見当がつく。でも、その方向のどれくらい先かまでは分からない。奥行きは、たとえば左右の目で見え方が少し違うことを手がかりにしているんだ。'],
        ['ryota','じゃあ、光が途中で曲がったら？ 目に入る向きだけ見てたら、違うところにリンゴがあると思いそう。'],
        ['owl','そのとおり。光が途中で向きを変えると、実際とは違う場所に物が見えることがある。まずは、光の向きを変える反射と屈折を押さえよう。最初は鏡に映ったリンゴだ。'],
      ] : [['owl', lesson.intro]]}/>
    </section>}
    {lesson.topics.map(({title, owl, ryota, reply, formula, followUp}, index) =>
      <section className={'huygens-step' + (index % 2 ? ' alternate' : '')} key={title}>
        <StepHeader number={index + 1} kicker={unit.title} title={title}/>
        {isLensIntro && index === 0 && <figure className="seeing-flower">
            <img src={pinholeIntro} width="1774" height="887"
              alt="暗い部屋の壁の小穴を通った光が、反対側のスクリーンに外の家や木を逆さに映す。そばでニュートンが像を眺めている。"/>
            <figcaption>ニュートンの時代の暗室をイメージした挿絵。壁の小穴を通った光が、外の景色を逆さに映す。</figcaption>
          </figure>}
        {isLightBoundary && title === '臨界角を超えると全反射する' &&
          <figure className="seeing-flower">
            <img src={treasureChest} width="1774" height="887" loading="lazy"
              alt="観測者が水槽の横から水面を見ている。宝箱から来た黄色い光は、水面で折り返して水中へ戻る。"/>
            <figcaption>水槽を横から見た図。黄色い光は水中へ戻るため、この経路では宝箱の光が目に届かない。</figcaption>
          </figure>}
        {isLightBoundary && title === '臨界角を超えると全反射する' && <figure className="seeing-flower">
          <img src={observerView} width="1774" height="887" loading="lazy"
            alt="水槽を斜め上からのぞいた観測者の視界。青緑色の水面に窓の明かりが映っている。"/>
          <figcaption><strong>観測者の目線。</strong> 見ている水面には、窓の明かりが映っている。</figcaption>
        </figure>}
        {isLensIntro && title === '凸レンズで見える虚像' &&
          <figure className="seeing-flower">
            <img src={convexGrid} width="1536" height="1024" loading="lazy"
              alt="虫眼鏡を通して見える方眼のマスが、レンズの外側のマスより大きい。"/>
            <figcaption>凸レンズを紙に近づけてのぞくと、レンズ越しの方眼が大きく見える。</figcaption>
          </figure>}
        {isLensIntro && title === '凸レンズでスクリーンに映せる実像' && <figure className="seeing-flower">
          <img src={distantTree} width="1536" height="1024" loading="lazy"
            alt="遠くの木はそのまま見ると上を向いているが、虫眼鏡の中では木の先端が下を向いている。"/>
          <figcaption>虫眼鏡を目から離して遠くの木を見ると、レンズ越しの風景が逆さに見える。</figcaption>
        </figure>}
        <Dialogue turns={[
          ...(isLensIntro && index === 0 ? [
            ['owl', lesson.intro],
            ['ryota', 'あれ、映ってる家が逆さまだよ。どうして？'],
          ] : []),
          ['owl', owl], ['ryota', ryota], ['owl', reply],
        ]}/>
        {isLightBoundary && title === '鏡の奥にリンゴが見えるのはなぜ？' && <>
          <figure className="seeing-flower">
            <img src={mirrorApple} width="1536" height="1024" loading="lazy"
              alt="机の上に置いた赤いリンゴと、平面鏡の奥に見えるリンゴの像。"/>
            <figcaption>手前のリンゴから来た光が鏡で反射する。その光を逆向きに延長した先に、リンゴの虚像が見える。</figcaption>
          </figure>
          <MirrorImageDiagram/>
        </>}
        {isLightBoundary && title === '反射角と入射角は等しい' && <ReflectionLawDiagram/>}
        {isLightBoundary && title === '光は境界で曲がる' && <figure className="seeing-flower">
          <img src={acrylicRay} width="1536" height="1024" loading="lazy"
            alt="緑の光線が半円形のアクリルの平らな面に斜めに入り、法線に近づく向きに曲がる。"/>
          <figcaption>空気からアクリルへ。光は平らな境界に入るところで向きを変える。</figcaption>
        </figure>}
        {isLightBoundary && title === '光は境界で曲がる' && <>
          <RefractionLawDiagram/>
          <div className="interference-equation">
            <h5>スネルの法則</h5>
            <MathFormula expression={"\\frac{\\sin\\theta_i}{\\sin\\theta_t}=\\frac{v_1}{v_2}=\\frac{n_2}{n_1}"} display/>
            <p>変形すると</p>
            <MathFormula expression={formula} display/>
            <p>速さ・屈折率・角度の関係。波のページの入射角 <i>i</i> と屈折角 <i>r</i> を、ここでは <MathFormula expression={"\\theta_i"}/> と <MathFormula expression={"\\theta_t"}/> と書いている。</p>
          </div>
        </>}
        {isLightBoundary && title === '臨界角を超えると全反射する' && <>
          <LightBoundaryLab/>
          <Dialogue turns={[
            ['ryota','鏡で跳ね返るなんて当たり前って言ったけど、水面でもここまで変わるとは思わなかった。'],
            ['owl','反射も屈折も、まず境界に垂直な法線から角度を測ろう。屈折率の大きい側から小さい側へ向かう光は、入射角が臨界角を超えると全部跳ね返る。'],
            ['ryota','そっか。宝箱が消えたんじゃなくて、その光が僕の目まで来なかったんだ。'],
            ['owl','そういうことだ。鏡の奥にリンゴが見えるのも、水の中の宝箱が違う位置に見えるのも、目に届く光をたどれば説明できるぞ。'],
          ]}/>
        </>}
        {isLightSpeed && title === 'ガリレオのランタン実験' && <figure className="seeing-flower">
          <img src={lanterns} width="1774" height="887" loading="lazy"
            alt="谷を挟んだ二つの山の上に、覆い付きのランタンを持つ二人が向かい合っている。"/>
          <figcaption>ガリレオが紹介した方法のイメージ。向かいの明かりが見えたら、自分のランタンで合図を返す。</figcaption>
        </figure>}
        {isLightSpeed && title === '最初に光が消える回転数から光速を求める' && <FizeauMeasurementDiagram/>}
        {isLensIntro && title === 'レンズの曲面が光を曲げる' && <LensSurfaceDiagram/>}
        {isLensIntro && title === '相似な三角形からレンズの式を導く' && <LensTriangleDiagram/>}
        {followUp && (isLensIntro && title === '凸レンズでスクリーンに映せる実像' ? <>
          <Dialogue turns={followUp.slice(0, 2)}/>
          <figure className="seeing-flower">
          <img src={classroomProjection} width="1536" height="1024" loading="lazy"
            alt="暗い教室で、窓の外の赤い屋根の建物が虫眼鏡を通して白い紙に上下逆さに映る。"/>
          <figcaption>白い紙をスクリーンにした実験。窓の外の赤い屋根が、紙の上では下を向いている。</figcaption>
        </figure>
          <Dialogue turns={followUp.slice(2)}/>
        </> : <Dialogue turns={followUp}/>)}
        {isLensIntro && title === '凸レンズで見える虚像' && <ConvexImageDiagram/>}
        {isLensIntro && title === '凸レンズでスクリーンに映せる実像' && <>
          <ConvexImageDiagram projector/>
          <LightLensLab projection/>
        </>}
        {isLensIntro && title === '眼鏡から、遠くと小さな世界へ' && <figure className="seeing-flower hooke-illustration">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c2/Hooke-microscope.png"
            width="625" height="693" loading="lazy" alt="フックが使った複式顕微鏡と、標本を照らす装置を描いた版画。"/>
          <figcaption>ロバート・フック『ミクログラフィア』（1665年）第1図。<a href="https://commons.wikimedia.org/wiki/File:Hooke-microscope.png">所収図版（パブリックドメイン）</a></figcaption>
        </figure>}
        {isLensIntro && title === '眼鏡から、遠くと小さな世界へ' && <figure className="seeing-flower hooke-illustration">
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Flea_Micrographia_Hooke.png"
            width="1740" height="1368" loading="lazy" alt="フックが顕微鏡で観察したノミの版画。体の節や脚、細かな毛まで描かれている。"/>
          <figcaption>ロバート・フック『ミクログラフィア』（1665年）のノミ。<a href="https://commons.wikimedia.org/wiki/File:Flea_Micrographia_Hooke.png">所収図版（パブリックドメイン）</a></figcaption>
        </figure>}
        {isLensIntro && title === '小さな穴だけで像ができる' && <PinholeCameraLab/>}
        {isLensIntro && title === '凹レンズで像を作図する' && <>
          <figure className="seeing-flower">
            <img src={concaveGrid} width="1536" height="1024" loading="lazy"
              alt="凹レンズを通して見える方眼のマスが、レンズの外側のマスより小さい。"/>
            <figcaption>凹レンズ越しの方眼は小さく見える。レンズの縁を境に、マスの大きさを比べよう。</figcaption>
          </figure>
          <LightLensLab initialConvex={false} concaveOnly/>
          <ConcaveLensDerivation/>
        </>}
        {isLightSpeed && title === '最初に光が消える回転数から光速を求める' && <FizeauDerivation/>}
        {isSeeing && title === '単色光と白色光' && <VisibleSpectrum/>}
        {isSeeing && title === 'ハチが見つける、花の模様' && <FlowerVisionComparison/>}
        {isSeeing && title === '物の色は、照明と反射で決まる' && <LightSeeingLab/>}
        {isLightSpeed && title === '木星の衛星から、光の遅れを見つける' && <>
          <RomerLab/>
          <Dialogue turns={[
            ['ryota','イオは同じ間隔で現れてるのに、地球が遠ざかると、次の合図は前より長い道のりを進む。遅れてるのは宇宙の時計じゃなくて、届く合図のほうなんだね。'],
            ['owl','そのとおり。光が瞬時に届くなら、道のりが伸びても到着は遅れない。この観測から、光にも移動時間があり、速さは有限だと分かった。'],
            ['ryota','これでも光の速さは測れなかったの？'],
            ['owl','レーマーが観測から見積もったのは、光が地球の公転軌道の直径ぶんを進むのに約22分かかる、ということだ。毎秒何 km 進むかを出すには、その直径が何 km かも知る必要があったわけだ。'],
          ]}/>
        </>}
        {isLightSpeed && title === 'フィゾーは、歯車で光を待ち受けた' && <>
          <figure className="seeing-flower">
            <img src={fizeauExperiment} width="1774" height="887" loading="lazy"
              alt="パリ近郊の高台で、フィゾーが歯車の付いた光学装置をのぞく。右奥の高台には鏡を置いた観測所がある。"/>
            <figcaption>1849年の実験のイメージ。手前の歯車のすき間を抜けた光は、約8.63 km先の鏡で反射して戻る。</figcaption>
          </figure>
          <FizeauLab/>
        </>}
        {isLensIntro && title === '相似な三角形からレンズの式を導く' && <>
          <dl className="interference-equation fizeau-derivation">
            {[
              ['どちらも高さの比 H/h なので、底辺の比も等しい', String.raw`\frac{H}{h}=\frac{b}{a}=\frac{b-f}{f}`],
              ['底辺の比の式の両辺に af を掛けて、分母を払う', String.raw`bf=a(b-f)`],
              ['右辺を展開して f のつく項をまとめる', String.raw`af+bf=ab`],
              ['両辺を abf で割ると、レンズの公式になる', String.raw`\boxed{\frac{1}{a}+\frac{1}{b}=\frac{1}{f}}`],
            ].map(([label, expression]) => <div key={label}>
              <dt>{label}</dt>
              <dd><MathFormula expression={expression} display/></dd>
            </div>)}
          </dl>
        </>}
        {isLensIntro && title === '虚像でも同じレンズの公式が使える' && <VirtualLensDerivation/>}
        {formula && !(isLightBoundary && title === '光は境界で曲がる') && <div className="interference-equation"><MathFormula expression={formula} display/></div>}
      </section>
    )}
    {!endsWithLessonContent(unit.id) && <section className="huygens-step">
      <h3>確かめよう</h3>
      <Dialogue turns={[[ 'owl', lesson.question ]]}/>
      <details>
        <summary>フクロウの解説を見る</summary>
        <p>{lesson.answer}</p>
      </details>
    </section>}
  </section>;
}
