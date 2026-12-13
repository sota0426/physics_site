import ropeEnds from './assets/waves/fixed-and-free-rope-ends.png';
import gratingSpectrum from './assets/waves/grating-continuous-spectrum.png';
import oilSlick from './assets/waves/oil-slick-thin-film.png';
import soapBubble from './assets/waves/soap-bubble-thin-film.png';
import gratingLaser from './assets/waves/diffraction-grating-laser-spots.png';
import gratingSlide from './assets/waves/diffraction-grating-slide.png';
import youngCardControl from './assets/waves/young-card-control-comparison.png';
import youngCardDiffraction from './assets/waves/young-card-edge-diffraction.png';
import youngExperiment from './assets/waves/young-card-experiment.png';
import youngFringes from './assets/waves/young-interference-fringes.png';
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
import React, {useEffect, useId, useRef, useState} from 'react';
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
      <div className="lens-case-details">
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
  },
  virtual: {
    title: '凸レンズの虚像', objectX: 180, imageX: 100, focalX: 280,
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
  const {given, substitution, equation, result, image, distances: [objectDistance, imageDistance]} = lensFormulaExamples[kind];
  const magnification = kind === 'concave'
    ? String.raw`\frac{1}{3}`
    : String(imageDistance / objectDistance);
  return <div className="lens-formula-example">
    <h5>数値例（単位 cm）</h5>
    <dl>
      <div><dt>与えられた値</dt><dd><MathFormula expression={given}/></dd></div>
      <div><dt>公式に代入</dt><dd><MathFormula expression={substitution}/></dd></div>
      <div><dt><MathFormula expression={String.raw`\frac{1}{b}`}/> を求める</dt><dd><MathFormula expression={equation}/></dd></div>
      <div className="lens-example-result"><dt>像の位置</dt><dd><strong><MathFormula expression={result}/></strong><span>{image}</span></dd></div>
      <div className="lens-example-result">
        <dt>倍率</dt>
        <dd>
          <strong><MathFormula expression={String.raw`M=\frac{${imageDistance}}{${objectDistance}}=${magnification}`}/> 倍</strong>
          <span>{kind === 'real' ? '倒立' : '正立'}</span>
        </dd>
      </div>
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
    {showSigns && (kind !== 'concave' ? <div className="lens-case-details">
      <dl>
        <div>
          <dt>物体の位置 <MathFormula expression={real ? "a>f" : "0<a<f"}/></dt>
          <dd>{real ? '物体を焦点よりレンズから遠い位置に置く。' : '物体を凸レンズと物体側の焦点の間に置く。'}</dd>
        </div>
        <div>
          <dt>像の位置 <MathFormula expression={real ? "b>0" : "b<0"}/></dt>
          <dd>{real ? '実像はレンズを通った側にできる。その位置にスクリーンを置くと映る。' : '虚像は物体と同じ側に見える。スクリーンには映せない。'}</dd>
        </div>
      </dl>
    </div> : <p>{signs}</p>)}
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
        <MathFormula expression={lensFormula} display/>
        <div className="lens-case-details">
          <dl>
            <div>
              <dt>焦点距離 <MathFormula expression="f>0"/></dt>
              <dd>凸レンズでは、レンズから焦点までの距離を正の値で表す。</dd>
            </div>
            <div>
              <dt>像の位置</dt>
              <dd>
                <div className="lens-formula-signs">
                  <MathFormula expression={String.raw`b\begin{cases}>0 & \text{実像の場合}\\<0 & \text{虚像の場合}\end{cases}`} display/>
                </div>
                正ならレンズを通った側、負なら物体と同じ側に像ができる。
              </dd>
            </div>
            <div>
              <dt>物体が焦点にあるとき <MathFormula expression="a=f"/></dt>
              <dd>レンズを出た光は平行に進み、有限の位置には像ができない。</dd>
            </div>
          </dl>
        </div>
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
    <MathFormula expression={lensFormula} display/>
    <div className="lens-case-details lens-formula-overview">
      <dl>
        <div><dt>物体までの距離 <MathFormula expression="a"/></dt><dd>物体からレンズまでの距離を正の値として表す。</dd></div>
        <div><dt>像の位置 <MathFormula expression="b"/></dt><dd>レンズから像までの距離を、実像なら正、虚像なら負の値として表す。</dd></div>
        <div><dt>焦点距離 <MathFormula expression="f"/></dt><dd>レンズから焦点までの距離を、凸レンズなら正、凹レンズなら負の値として表す。</dd></div>
      </dl>
    </div>
    <Dialogue turns={[
      ['ryota','像がどこにできるかは分かったけど、大きさはどうやって分かるの？'],
      ['owl','さっき、レンズの中心を通る光で相似な三角形を作ったな。像と物体の高さの比は、レンズから像までの距離と、物体までの距離の比に等しいんだ。'],
    ]}/>
    <div className="lens-case-details lens-formula-overview">
      <h4>像の倍率</h4>
      <MathFormula expression={String.raw`\boxed{M=\frac{H}{h}=\frac{|b|}{a}}`} display/>
      <p><i>H</i> は像の高さの大きさ、<i>h</i> は物体の高さ。虚像でも、倍率を求めるときは像までの距離 <MathFormula expression="|b|"/> を使う。</p>
    </div>
    <LensFormulaSelector/>
  </section>;
}

function YoungSlitSetupDiagram() {
  const id = useId();
  const svg = useRef(null);
  const [mode, setMode] = useState('wavefront');
  const [paused, setPaused] = useState(false);
  const showWavefronts = mode === 'wavefront';
  const speed = 60;
  const wavelength = 20;
  const travelToSingle = 72 / speed;
  const travelToDouble = Math.hypot(154, 42) / speed;
  const pulseInterval = wavelength / speed;
  const pulses = Array.from({length: 14}, (_, index) => index);
  const cycle = pulses.length * pulseInterval;
  const sources = [[244, 68, '#23839b'], [244, 152, '#a45331']];
  const screenX = 440;
  const emissionDelay = travelToSingle + travelToDouble;
  const halfGap = 42;
  const interferencePaths = [-1, -.5, 0, .5, 1].map(order => {
    const halfDifference = order * wavelength / 2;
    const pointAt = dx => [244 + dx, 110 + halfDifference * Math.sqrt(1 + dx ** 2 / (halfGap ** 2 - halfDifference ** 2))];
    const distance = screenX - 244;
    const screenY = pointAt(distance)[1];
    const firstRadius = halfGap + Math.abs(halfDifference);
    const lastRadius = Math.hypot(distance, halfGap + Math.abs(screenY - 110));
    const duration = (lastRadius - firstRadius) / speed;
    const points = Array.from({length: 33}, (_, index) => {
      const radius = firstRadius + (lastRadius - firstRadius) * index / 32;
      const nearerRadius = radius - 2 * Math.abs(halfDifference);
      const offset = (radius ** 2 - nearerRadius ** 2) / (4 * halfGap);
      return [244 + Math.sqrt(Math.max(0, radius ** 2 - (halfGap + offset) ** 2)), 110 + Math.sign(order) * offset];
    });
    return {order, screenY, firstRadius, lastRadius, duration, points};
  });

  const pointP = interferencePaths[0];
  const pointQ = interferencePaths[1];

  function wavefronts(x, y, color, delay) {
    return pulses.map(index => <circle key={index} cx={x} cy={y} r="0" stroke={color} strokeOpacity=".58">
      <animate attributeName="r" from="0" to={speed * cycle}
        begin={`${delay + index * pulseInterval}s`} dur={`${cycle}s`} repeatCount="indefinite"/>
    </circle>);
  }

  function changeMode(value) {
    setMode(value);
    setPaused(false);
  }

  function togglePlayback() {
    if (paused) svg.current.unpauseAnimations();
    else svg.current.pauseAnimations();
    setPaused(!paused);
  }

  return <figure className="interference-lab seeing-flower">
    <h4>単スリットから二つの波源をつくる</h4>
    <fieldset className="lens-triangle-options">
      <legend>光の表示</legend>
      <label><input type="radio" name={id} checked={showWavefronts} onChange={() => changeMode('wavefront')}/> 波面</label>
      <label><input type="radio" name={id} checked={!showWavefronts} onChange={() => changeMode('direction')}/> 光の進む向き</label>
    </fieldset>
    {showWavefronts && <div className="wave-lab-controls">
      <button type="button" onClick={togglePlayback}>{paused ? '再生' : '一時停止'}</button>
    </div>}
    <svg key={mode} ref={svg} viewBox="0 0 505 190" width="100%" role="img"
      aria-label={showWavefronts
        ? '単スリットから波面が広がり、二重スリットの二つのすき間に同時に届く。'
        : '二つのすき間から点 P と点 Q までの光路。点 P では強め合い、点 Q では弱め合う。'}>
      <defs>
        <clipPath id={id + '-input'}><rect x="14" y="44" width="76" height="132"/></clipPath>
        <clipPath id={id + '-middle'}><path d="M90 110L244 44V176Z"/></clipPath>
        <clipPath id={id + '-output'}><rect x="244" y="44" width={screenX - 244} height="132"/></clipPath>
        <marker id={id + '-arrow'} viewBox="0 0 8 8" markerWidth="6" markerHeight="6" refX="7" refY="4" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill="context-stroke"/>
        </marker>
      </defs>
      <rect x="4" y="4" width="497" height="182" rx="14" fill="#eef5f8"/>
      {showWavefronts ? <g fill="none" strokeWidth="2">
        <g clipPath={`url(#${id}-input)`}>
          {pulses.map(index => <line key={index} x1="18" x2="18" y1="84" y2="136" stroke="#997021" opacity="0">
            <animate attributeName="opacity" values="1;1" begin={`${index * pulseInterval}s`} dur={`${cycle}s`} repeatCount="indefinite"/>
            <animateTransform attributeName="transform" type="translate" from="0 0" to={`${speed * cycle} 0`}
              begin={`${index * pulseInterval}s`} dur={`${cycle}s`} repeatCount="indefinite"/>
          </line>)}
        </g>
        <g clipPath={`url(#${id}-middle)`}>{wavefronts(90, 110, '#997021', travelToSingle)}</g>
        <g clipPath={`url(#${id}-output)`}>
          {sources.map(([x, y, color]) => <g key={y}>{wavefronts(x, y, color, emissionDelay)}</g>)}
        </g>
      </g> : <g fill="none" strokeWidth="2.5" markerEnd={`url(#${id}-arrow)`}>
        <path d="M18 110H84" stroke="#997021"/>
        <path d="M90 110L236 70" stroke="#997021"/>
        <path d="M90 110L236 150" stroke="#997021"/>
        {sources.map(([x, y, color]) => <path key={y} stroke={color}
          d={`M${x} ${y}L${screenX} ${pointP.screenY}`}/>)}
        {sources.map(([x, y]) => <path key={y} stroke="#916410" strokeDasharray="5 4"
          d={`M${x} ${y}L${screenX} ${pointQ.screenY}`}/>)}
      </g>}
      <path d={`M${screenX} 44V176`} fill="none" stroke="#315666" strokeWidth="6"/>
      {interferencePaths.map(({order, screenY, firstRadius, lastRadius, duration, points}) => {
        const dark = Math.abs(order) === .5;
        const color = dark ? '#916410' : '#75439a';
        return <g key={order} fill={color}>
        {showWavefronts && <polyline points={points.map(point => point.join(',')).join(' ')}
          fill="none" stroke={color} strokeDasharray={dark ? '5 4' : undefined} strokeOpacity=".65" strokeWidth="1.5"/>}
        {showWavefronts && pulses.map(index => <circle key={index} r="3" opacity="0" fill={dark ? '#eef5f8' : color} stroke={dark ? color : undefined}>
          <animateMotion path={'M' + points.map(point => point.join(',')).join('L')}
            begin={`${emissionDelay + firstRadius / speed + index * pulseInterval}s`}
            dur={`${cycle}s`} keyTimes={`0;${duration / cycle};1`} keyPoints="0;1;1"
            calcMode="linear" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1;0;0" calcMode="discrete"
            keyTimes={`0;${duration / cycle};1`} begin={`${emissionDelay + firstRadius / speed + index * pulseInterval}s`}
            dur={`${cycle}s`} repeatCount="indefinite"/>
        </circle>)}
        <circle cx={screenX} cy={screenY} r="5" fill={dark ? '#eef5f8' : color}
          stroke={dark ? color : undefined} strokeWidth="2" opacity={showWavefronts ? 0 : 1}>
          {showWavefronts && <set attributeName="opacity" to="1" begin={`${emissionDelay + lastRadius / speed}s`} fill="freeze"/>}
        </circle>
        </g>;
      })}
      <circle cx={screenX} cy={pointP.screenY} r="8" fill="none" stroke="#75439a" strokeWidth="2"/>
      <text x={screenX + 13} y={pointP.screenY + 5} fill="#683784" fontSize="15" fontWeight="bold">点 P</text>
      <circle cx={screenX} cy={pointQ.screenY} r="8" fill="none" stroke="#916410" strokeWidth="2" strokeDasharray="3 2"/>
      <text x={screenX + 13} y={pointQ.screenY + 5} fill="#80570f" fontSize="15" fontWeight="bold">点 Q</text>
      <path d="M90 44V104 M90 116V176 M244 44V62 M244 74V146 M244 158V176" stroke="#315666" strokeWidth="5"/>
      <g fontSize="15" fontWeight="bold" fill="#294956" textAnchor="middle">
        <text x="90" y="30">単スリット S</text>
        <text x="244" y="30">二重スリット</text><text x={screenX} y="30">スクリーン</text>
        <text x="262" y="61">S₁</text><text x="262" y="145">S₂</text>
        {!showWavefronts && <>
          <text x="155" y="115">等距離</text>
          <g stroke="#eef5f8" strokeWidth="4" paintOrder="stroke" textAnchor="start">
            <text x="303" y="59" fill="#683784">ℓ₁</text>
            <text x="328" y="105" fill="#683784">ℓ₂</text>
          </g>
        </>}
      </g>
    </svg>
    <figcaption className="lens-case-details">
      <dl>
        <div><dt>単スリット S ― 光が来る範囲を絞る</dt><dd>細いすき間が小さな波源のようにはたらき、通った光が回折して二つのすき間を照らす。</dd></div>
        <div><dt>二重スリット S₁・S₂ ― 位相のそろった二つの波源を作る</dt><dd>単スリットから等距離なので、同じ波面が二つのすき間に同時に届く。通った光は同じ位相で広がり始める。</dd></div>
        <div><dt>点 P ― 強め合う（紫の実線）</dt>
          <dd>光路差が波長の整数倍なら、山と山、谷と谷が重なる。
            <MathFormula expression={String.raw`|\ell_1-\ell_2|=n\lambda`} display/>
          </dd>
        </div>
        <div><dt>点 Q ― 弱め合う（黄土色の破線）</dt>
          <dd>光路差が整数波長に半波長を足した分なら、山と谷が重なる。
            <MathFormula expression={String.raw`|\ell_1-\ell_2|=\left(n+\frac{1}{2}\right)\lambda`} display/>
          </dd>
        </div>
      </dl>
    </figcaption>
  </figure>;
}

function YoungExperimentDiagram() {
  return <figure className="interference-lab seeing-flower">
    <h4>二重スリットの図説</h4>
    <svg viewBox="0 0 550 235" width="100%" role="img"
      aria-label="最初のすき間 S から等距離の S1 と S2 に同位相の光が届く。二つのすき間からスクリーン上の P までの道のりを比べる。">
      <rect x="4" y="4" width="542" height="227" rx="14" fill="#eef5f8"/>
      <path d="M32 117H486" stroke="#7894a3" strokeDasharray="4 4"/>
      <path d="M86 42V110 M86 124V183 M231 42V75 M231 87V147 M231 159V183 M486 42V183"
        stroke="#315666" strokeWidth="5"/>
      <path d="M32 117H86 M86 117L231 81 M86 117L231 153" stroke="#8e6419" fill="none" strokeWidth="2"/>
      <path d="M231 81L486 72" stroke="#146a91" strokeWidth="2.5"/>
      <path d="M231 153L486 72" stroke="#9e4f23" strokeWidth="2.5"/>
      <path d="M231 192v10H486v-10 M216 81h-8v72h8" fill="none" stroke="#567986"/>
      <circle cx="486" cy="72" r="4" fill="#294956"/>
      <g fill="#294956" fontSize="15" textAnchor="middle">
        <text x="86" y="28">最初のすき間</text><text x="231" y="28">二重スリット</text>
        <text x="486" y="28">スクリーン</text><text x="500" y="77">P</text>
        <text x="101" y="138">S</text><text x="247" y="74">S₁</text><text x="249" y="171">S₂</text>
        <text x="194" y="122">d</text><text x="359" y="221">L</text>
        <text x="153" y="161" fill="#8e6419">等距離</text>
        <text x="366" y="66" fill="#146a91">ℓ₁</text><text x="368" y="130" fill="#9e4f23">ℓ₂</text>
      </g>
    </svg>
    <figcaption>上から見た模式図。S₁、S₂には同じ位相で光が届く。スクリーン上の点 P では、そこまでの道のりの差 <MathFormula expression={String.raw`\Delta\ell=|\ell_2-\ell_1|`}/> が明暗を決める。</figcaption>
  </figure>;
}

function YoungFringeSpacingLab({formula}) {
  const id = useId();
  const [slitGap, setSlitGap] = useState(.4);
  const [showBrightLines, setShowBrightLines] = useState(true);
  const [showDarkLines, setShowDarkLines] = useState(true);
  const [screenDistance, setScreenDistance] = useState(1);
  const [wavelength, setWavelength] = useState(550);
  const spacing = wavelength * screenDistance / slitGap / 1000;
  const spectrum = [[440, 255], [480, 205], [510, 151], [550, 105], [580, 55], [610, 22], [660, 0]];
  const upperColor = spectrum.findIndex(([nm]) => nm >= wavelength);
  const [upperNm, upperHue] = spectrum[upperColor];
  const [lowerNm, lowerHue] = spectrum[Math.max(0, upperColor - 1)];
  const hue = upperColor === 0 ? upperHue
    : lowerHue + (upperHue - lowerHue) * (wavelength - lowerNm) / (upperNm - lowerNm);
  const halfWidth = 7;
  const slitX = 161;
  const horizontalScale = 155;
  const verticalScale = 90 / halfWidth;
  const slitScale = 108;
  const distanceToScreen = horizontalScale * screenDistance;
  const screenX = slitX + distanceToScreen;
  const center = 134;
  const halfGap = slitScale * slitGap / 2;
  const upperSlit = center - halfGap;
  const lowerSlit = center + halfGap;
  const pathDifferenceAt = y => Math.hypot(distanceToScreen, y - lowerSlit)
    - Math.hypot(distanceToScreen, y - upperSlit);
  // Match the near-axis fringe formula using fixed drawing scales.
  const diagramWavelength = slitScale * verticalScale * wavelength / (horizontalScale * 1000);
  const fringePosition = (dx, order) => {
    const halfDifference = order * diagramWavelength / 2;
    return center - halfDifference * Math.sqrt(1 + dx ** 2 / (halfGap ** 2 - halfDifference ** 2));
  };
  const nextFringe = fringePosition(distanceToScreen, 1);
  const maxOrder = Math.min(2 * halfGap, pathDifferenceAt(44)) / diagramWavelength;
  const interferenceOrders = Array.from({length: 2 * Math.floor(maxOrder * 2) + 1},
    (_, index) => (index - Math.floor(maxOrder * 2)) / 2).filter(order => Math.abs(order) < maxOrder);
  const wavefrontCount = Math.ceil(Math.hypot(distanceToScreen, 180) / diagramWavelength);
  const controls = [
    {label: 'すき間の間隔 d', value: slitGap, unit: 'mm', min: .2, max: .8, step: .05, digits: 2, update: setSlitGap},
    {label: 'スクリーンまでの距離 L', value: screenDistance, unit: 'm', min: .6, max: 1.8, step: .1, digits: 1, update: setScreenDistance},
    {label: '波長 λ（光の色）', value: wavelength, unit: 'nm', min: 440, max: 660, step: 5, digits: 0, update: setWavelength},
  ];

  return <section className="interference-lab young-fringe-lab">
    <h4>シミュレーション：干渉縞の間隔を比べる</h4>
    <MathFormula expression={formula} display/>
    <div className="young-fringe-controls">
      {controls.map(({label, value, unit, min, max, step, digits, update}) => <label key={label}>
        <span>{label}</span><strong>{value.toFixed(digits)} {unit}</strong>
        <input type="range" min={min} max={max} step={step} value={value}
          aria-valuetext={value.toFixed(digits) + ' ' + unit}
          onChange={event => update(Number(event.target.value))}/>
      </label>)}
    </div>
    <fieldset className="lens-triangle-options young-fringe-legend">
      <legend>干渉線の表示</legend>
      <label><input type="checkbox" checked={showBrightLines}
        onChange={event => setShowBrightLines(event.target.checked)}/> <i aria-hidden="true"/>強め合う線</label>
      <label><input type="checkbox" checked={showDarkLines}
        onChange={event => setShowDarkLines(event.target.checked)}/> <i className="young-fringe-dark-key" aria-hidden="true"/>弱め合う線</label>
    </fieldset>
    <figure>
      <svg viewBox="0 0 540 262" width="100%" role="img"
        aria-label={`上から見た二重スリットとスクリーン。スクリーンに沿って縞が並び、中央と隣の明線の間隔は約 ${spacing.toFixed(2)} mm。`}>
        <defs>
          <clipPath id={id + '-single'}><path d={`M60 ${center}L${slitX} 44V224Z`}/></clipPath>
          <clipPath id={id + '-double'}><rect x={slitX} y="44" width={screenX - slitX} height="180"/></clipPath>
          <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
            {Array.from({length: 337}, (_, index) => {
              const offset = index / 336;
              const pathDifference = pathDifferenceAt(44 + offset * 180);
              const intensity = Math.cos(Math.PI * pathDifference / diagramWavelength) ** 2;
              return <stop key={index} offset={offset} stopColor={`hsl(${hue} 88% ${6 + intensity * 50}%)`}/>;
            })}
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="532" height="251" rx="14" fill="#eef5f8"/>
        <path d={`M42 ${center}H${slitX}`} stroke="#7894a3" strokeDasharray="4 4"/>
        <g fill="none" strokeWidth="1" strokeOpacity=".44">
          <g clipPath={`url(#${id}-single)`} stroke="#997021">
            {Array.from({length: 11}, (_, index) => <circle key={index} cx="60" cy={center} r={(index + 1) * 10}/>)}
          </g>
          <g clipPath={`url(#${id}-double)`}>
            {Array.from({length: wavefrontCount}, (_, index) => {
              const radius = (index + 1) * diagramWavelength;
              return <g key={index}>
                <circle cx={slitX} cy={upperSlit} r={radius} stroke="#23839b"/>
                <circle cx={slitX} cy={lowerSlit} r={radius} stroke="#a45331"/>
              </g>;
            })}
          </g>
        </g>
        <g clipPath={`url(#${id}-double)`} fill="none">
          {interferenceOrders.map(order => {
            const bright = Number.isInteger(order);
            if (bright ? !showBrightLines : !showDarkLines) return null;
            const points = Array.from({length: 25}, (_, index) => {
              const dx = distanceToScreen * index / 24;
              return [slitX + dx, fringePosition(dx, order)].join(',');
            }).join(' ');
            return <polyline key={order} points={points} stroke={bright ? '#75439a' : '#916410'}
              strokeWidth="1" strokeDasharray={bright ? undefined : '3 3'}/>;
          })}
        </g>
        <path d={`M60 44V128 M60 140V224 M${slitX} 44V${upperSlit - 5}
          M${slitX} ${upperSlit + 5}V${lowerSlit - 5} M${slitX} ${lowerSlit + 5}V224`}
          stroke="#315666" strokeWidth="4" fill="none"/>
        <rect x={screenX} y="44" width="20" height="180" rx="3" fill={`url(#${id})`}/>
        <path d={`M${screenX + 20} ${center}H${screenX + 30}V${nextFringe}H${screenX + 20}
          M${slitX - 18} ${upperSlit}h-6V${lowerSlit}h6 M${slitX} 231v7H${screenX}v-7`}
          stroke="#294956" strokeWidth="1.5" fill="none"/>
        <g textAnchor="middle" fill="#294956" fontSize="14">
          <text x="60" y="29">単スリット</text><text x={slitX} y="29">二重スリット</text>
          <text x={screenX + 10} y="29">スクリーン</text>
          <text x={slitX - 36} y={center + 4}>d</text><text x={(slitX + screenX) / 2} y="252">L</text>
          <text x={screenX + 45} y={(center + nextFringe) / 2 + 4}>Δx</text>
        </g>
      </svg>
      <figcaption>スクリーンの表示範囲は中央から上下 7 mm</figcaption>
    </figure>
    <output aria-live="polite"><MathFormula expression={String.raw`\Delta x \approx ${spacing.toFixed(2)}\,\mathrm{mm}`} display/></output>
    <p>すき間の間隔 <i>d</i> を広げると縞は詰まる。スクリーンを遠ざけるか、波長の長い光に変えると縞は広がる。</p>
  </section>;
}

function YoungPathDifferenceDerivation() {
  const distance = Math.hypot(402, 55);
  const lowerPath = Math.hypot(402, 111);
  const ratio = distance / lowerPath;
  const hX = 490 - 402 * ratio;
  const hY = 55 + 111 * ratio;
  return <section className="huygens-step">
    <h3>光路差から縞の間隔を求める</h3>
    <Dialogue turns={[
      ['owl','最後に、点 P までの光路差を実際に求めよう。方法はいくつかあるが、今回は波面を使ってみるぞ。'],
      ['ryota','スクリーンまでの斜めの長さを二本も計算するの？'],
      ['owl','点 P から同じ距離にある点を円弧で結ぼう。円弧が S₁ を通り、もう一方の光路と H で交わるように描くと、S₁P と HP は同じ長さだ。余った S₂H が光路差になる。'],
    ]}/>
    <figure className="interference-lab seeing-flower">
      <svg viewBox="0 0 550 235" width="100%" role="img"
        aria-label="点 P を中心とする等距離の円弧を S1 に通す。もう一方の光路との交点 H から S2 までが光路差。">
        <rect x="4" y="4" width="542" height="225" rx="14" fill="#eef5f8"/>
        <path d="M88 52V104 M88 116V160 M88 172V199 M490 39V199" stroke="#315666" strokeWidth="4"/>
        <path d="M88 138H490 M88 138L490 55" stroke="#7894a3" strokeDasharray="4 4"/>
        <path d="M88 110L490 55" stroke="#23839b" strokeWidth="2"/>
        <path d={`M88 166L490 55 M88 166L${hX} ${hY}`} stroke="#a45331" strokeWidth="2"/>
        <path d={`M88 110A${distance} ${distance} 0 0 0 ${hX} ${hY}`} stroke="#683784" strokeWidth="2.5" fill="none"/>
        <path d={`M88 166L${hX} ${hY}`} stroke="#916410" strokeWidth="4"/>
        <path d={`M${hX} ${hY}L133 183`} stroke="#916410" fill="none"/>
        <path d="M88 204v7H490v-7 M72 110h-5V166h5 M505 55h5V138h-5" fill="none" stroke="#7894a3"/>
        <circle cx={hX} cy={hY} r="3" fill="#683784"/><circle cx="490" cy="55" r="4" fill="#294956"/>
        <g textAnchor="middle" fontSize="14" fill="#294956">
          <text x="71" y="106">S₁</text><text x="72" y="142">S₀</text><text x="72" y="183">S₂</text>
          <text x="53" y="144">d</text><text x="502" y="48">P</text><text x="499" y="154">O</text>
          <text x="523" y="100">x</text><text x="289" y="226">L</text><text x="124" y="138">θ</text>
          <text x="142" y="195" fill="#916410">H</text>
          <text x="176" y="89" fill="#683784">P まで等距離の弧</text>
          <path d="M112 93L91 115" stroke="#683784"/>
        </g>
      </svg>
      <figcaption>紫の円弧上の点は、どこも P まで同じ距離。金色の短い区間 S₂H が二つの光路の差になる。すき間の間隔は図では大きく描いている。</figcaption>
    </figure>
    <Dialogue turns={[
      ['ryota','円弧を使ったのに、今度はそこを直線で考えるの？ 近似ってずるじゃん。'],
      ['owl','ずるって言うな。すき間の間隔は1 mm以下、スクリーンまでは1 mほどだぞ。この短い区間なら、波面の弧は進む向きに垂直な直線とみなせる。'],
      ['ryota','じゃあ、どのへんまでその考え方でいいの？'],
      ['owl','実験だぞ。定規で測るときだって誤差はあるだろ。スクリーンの中央付近なら角度も小さいから、もう一つ近似して、縞の位置を測れる式にしよう。'],
    ]}/>
    <dl className="interference-equation fizeau-derivation">
      <div><dt>等距離の波面で、余った光路を見つける</dt>
        <dd><MathFormula expression={String.raw`\Delta\ell=S_2P-S_1P=S_2H`} display/></dd></div>
      <div><dt>三本の光路をほぼ平行、短い円弧 S₁H を光路に垂直な直線とみなす。直角三角形 S₁S₂H で、S₁ の角が θ、斜辺が d</dt>
        <dd><MathFormula expression={String.raw`\Delta\ell\simeq d\sin\theta`} display/></dd></div>
      <div><dt>中央付近では角度が小さい。sin θ と tan θ の値が近い</dt>
        <dd><MathFormula expression={String.raw`\Delta\ell\simeq d\tan\theta=d\frac{x}{L}`} display/></dd></div>
      <div><dt>明線では光路差が整数波長。隣の明線までで光路差は 1 波長増える</dt>
        <dd><MathFormula expression={String.raw`x_m\simeq\frac{m\lambda L}{d},\qquad\boxed{\Delta x\simeq\frac{\lambda L}{d}}`} display/></dd></div>
    </dl>
  </section>;
}

function YoungRightTriangles() {
  const [selection, setSelection] = useState('all');
  const groupName = useId();
  const triangles = [
    {key: 'upper', label: 'S₁側の三角形', index: '₁', y: 100, color: '#19748a', height: 'x − d/2'},
    {key: 'lower', label: 'S₂側の三角形', index: '₂', y: 166, color: '#a24530', height: 'x ＋ d/2'},
  ];
  const selected = triangles.find(({key}) => key === selection);

  return <figure className="interference-lab seeing-flower">
    <fieldset className="lens-triangle-options">
      <legend>図の表示</legend>
      {[{key: 'all', label: '全体図'}, ...triangles].map(({key, label}) => <label key={key}>
        <input type="radio" name={groupName} checked={selection === key} onChange={() => setSelection(key)}/> {label}
      </label>)}
    </fieldset>
    <svg viewBox="0 0 550 238" width="100%" role="img"
      aria-label={selected ? `${selected.label}。底辺は L、縦の長さは ${selected.height}、斜辺は ℓ${selected.index}。`
        : 'ヤングの実験を上から見た図。二つのすき間からスクリーン上の点 P へ光が届く。'}>
      <rect x="4" y="4" width="542" height="228" rx="14" fill="#eef5f8"/>
      {selected && <path d={`M102 ${selected.y}H392V50Z`} fill={selected.color} fillOpacity=".16"/>}
      <path d="M102 39V94 M102 106V160 M102 172V198 M392 39V198" stroke="#315666" strokeWidth="4"/>
      <path d="M102 133H392" stroke="#7894a3" strokeDasharray="4 4"/>
      {triangles.map(({key, index, y, color}) => {
        const active = selection === key;
        const stroke = active ? color : selected ? '#8d9da5' : '#465962';
        return <g key={key} fill="none" stroke={stroke} strokeWidth={active ? 2.5 : 1.5}>
          <path d={`M102 ${y}L392 50`}/>
          {active && <>
            <path d={`M102 ${y}H392V50 M382 ${y}v-10h10`}/>
            <path d={`M463 50h6V${y}h-6`} strokeWidth="1.4"/>
            <text x="478" y={(50 + y) / 2 + 5} fill={color} stroke="none" fontSize="14">{selected.height}</text>
          </>}
          <text x="226" y={(50 + y) / 2 - 7} fill={stroke} stroke="none" fontSize="16" fontWeight={active ? 'bold' : undefined}>ℓ{index}</text>
        </g>;
      })}
      <path d="M67 100h-7v66h7 M440 50h6v83h-6 M102 204v7H392v-7" stroke="#7894a3" fill="none"/>
      <path d="M392 100H406 M392 133H406 M392 166H406" stroke="#7894a3" strokeDasharray="2 2"/>
      <path d="M406 100h5v66h-5 M406 133h5" stroke="#7894a3" fill="none"/>
      <circle cx="392" cy="50" r="4" fill="#294956"/><circle cx="392" cy="133" r="3" fill="#294956"/>
      <g fontSize="15" fill="#294956" textAnchor="middle">
        <text x="102" y="27">二重スリット</text><text x="392" y="27">スクリーン</text>
        <text x="83" y="105">S₁</text><text x="83" y="171">S₂</text>
        <text x="48" y="138">d</text><text x="456" y="91">x</text>
        <text x="426" y="121" fontSize="12">d/2</text><text x="426" y="154" fontSize="12">d/2</text>
        <text x="404" y="46">P</text><text x="405" y="149">O</text>
        <text x="247" y="227" fill={selected?.color ?? '#294956'}>L</text>
      </g>
    </svg>
    <figcaption aria-live="polite" className="lens-case-details">
      {selected ? <>
        {selected.label}の底辺は L、縦の長さは {selected.height}。斜辺が S{selected.index} から点 P までの光路 ℓ{selected.index} だ。
        <MathFormula expression={selection === 'upper' ? String.raw`\ell_1^2=L^2+\left(x-\frac{d}{2}\right)^2` : String.raw`\ell_2^2=L^2+\left(x+\frac{d}{2}\right)^2`} display/>
      </> : <>
        <strong>装置を上から見た模式図</strong>
        <dl className="young-geometry-symbols">
          <div><dt><MathFormula expression="d"/></dt><dd>二つのすき間の間隔</dd></div>
          <div><dt><MathFormula expression="L"/></dt><dd>二重スリットからスクリーンまでの距離</dd></div>
          <div><dt><MathFormula expression="x"/></dt><dd>スクリーンの中央 O から点 P までの距離</dd></div>
        </dl>
        <p>（※図では、点 P を S₁ より上に取っている。）</p>
      </>}
    </figcaption>
  </figure>;
}

function YoungFringeIntervalDiagram() {
  return <figure className="interference-lab seeing-flower">
    <svg viewBox="0 0 520 184" width="100%" role="img"
      aria-label="スクリーン正面。中央 O を原点として、n 番目と n＋1 番目の明線の位置の差が Δx。">
      <rect x="4" y="4" width="512" height="176" rx="12" fill="#eef5f8"/>
      <rect x="28" y="35" width="464" height="53" rx="6" fill="#263747"/>
      {[60, 140, 220, 300, 380, 460].map(x =>
        <rect key={x} x={x - 5} y="39" width="10" height="45" rx="2" fill={x === 300 || x === 380 ? '#f9dc84' : '#bb9d61'}/>)}
      <g textAnchor="middle" fill="#294956" fontSize="14">
        <text x="260" y="24">スクリーンを正面から見た図</text>
        <text x="220" y="106">中央 O</text>
        <text x="300" y="106">n 番目</text>
        <text x="389" y="106">n＋1 番目</text>
        <text x="260" y="130">xₙ</text><text x="300" y="152">xₙ₊₁</text>
        <text x="340" y="171" fill="#75439a" fontWeight="bold">Δx</text>
      </g>
      <path d="M220 110v6H300v-6 M220 133v6H380v-6" fill="none" stroke="#7894a3"/>
      <path d="M300 151v6H380v-6" fill="none" stroke="#75439a" strokeWidth="2"/>
    </svg>
    <figcaption>青灰色の寸法線は中央 O からそれぞれの明線まで。紫の寸法線は、隣り合う明線の中心から中心までの間隔。</figcaption>
  </figure>;
}

function GratingPathDiagram() {
  const groupName = useId();
  const [showTriangle, setShowTriangle] = useState(false);
  return <>
    <figure className="interference-lab seeing-flower">
      <h4>装置全体を上から見る</h4>
      <svg viewBox="0 0 440 160" width="100%" role="img"
        aria-label="小さな回折格子から遠くのスクリーン上の点 P に届く光を、一本の代表線で示す。">
        <rect x="4" y="4" width="432" height="152" rx="14" fill="#eef5f8"/>
        <path d="M65 86V108 M370 43V130" stroke="#315666" strokeWidth="4"/>
        <path d="M65 97H370" stroke="#7894a3" strokeDasharray="4 4"/>
        <path d="M65 97L370 62" stroke="#19748a" strokeWidth="2.5"/>
        <circle cx="65" cy="97" r="15" fill="none" stroke="#7894a3" strokeDasharray="3 3"/>
        <circle cx="370" cy="62" r="3.5" fill="#19748a"/>
        <g fill="#294956" fontSize="14" textAnchor="middle">
          <text x="65" y="132">回折格子</text><text x="370" y="28">遠くのスクリーン</text>
          <text x="388" y="66">P</text><text x="220" y="66">点 P へ届く光</text>
        </g>
      </svg>
      <figcaption>遠くから見ると、すき間どうしの間隔はスクリーンまでの距離に比べて小さい。点 P へ向かう光の束を、全体図では一本の代表線で描ける。</figcaption>
    </figure>
    <figure className="interference-lab seeing-flower">
      <h4>回折格子の近くを拡大する</h4>
      <fieldset className="lens-triangle-options">
        <legend>図の表示</legend>
        <label><input type="radio" name={groupName} checked={!showTriangle} onChange={() => setShowTriangle(false)}/> 光路の全体図</label>
        <label><input type="radio" name={groupName} checked={showTriangle} onChange={() => setShowTriangle(true)}/> 光路差を求める三角形</label>
      </fieldset>
      <svg viewBox="0 0 440 244" width="100%" role="img"
        aria-label={showTriangle ? '斜辺が d、対辺が光路差 Δℓ、角が θ の直角三角形。'
          : '回折格子を上から見た図。隣り合う光は紫の基準面から先で同じ距離を進む。'}>
        <rect x="4" y="4" width="432" height="236" rx="14" fill="#eef5f8"/>
        <path d="M30 57v148 M48 57v148 M66 57v148 M84 57v148" stroke="#7894a3" strokeWidth="1.4"/>
        <path d="M125 48v29m0 10v50m0 10v50m0 10v15" stroke="#315666" strokeWidth="5"/>
        <path d="M125 82l121.24-70 M125 142l121.24-70 M125 202l121.24-70"
          stroke={showTriangle ? '#9db7c1' : '#19748a'} strokeWidth="2" fill="none"/>
        {showTriangle && <path d="M125 82L150.98 127L125 142Z" fill="#e7d9ef" stroke="#75439a" strokeWidth="2"/>}
        <path d="M125 82l25.98 45" stroke="#75439a" strokeWidth="2" strokeDasharray={showTriangle ? undefined : '4 3'} fill="none"/>
        <path d="M125 142l25.98-15" stroke="#a4700e" strokeWidth="4" fill="none"/>
        <path d="M147.48 120.94l6.06-3.5 3.5 6.06" stroke="#75439a" fill="none"/>
        <path d="M125 142h104 M110 82h-7v60h7" stroke="#7894a3" strokeDasharray="4 3" fill="none"/>
        <path d="M176 142a51 51 0 0 0-6.83-25.5" stroke="#294956" fill="none"/>
        {showTriangle ? <>
          <path d="M125 102a20 20 0 0 0 10-2.68" stroke="#75439a" fill="none"/>
          <text x="141" y="112" fill="#75439a" fontSize="14">θ</text>
          <path d="M276 85L159 120" stroke="#75439a" fill="none"/>
          <text x="281" y="87" fill="#75439a" fontSize="14">直角</text>
        </> : <>
          <path d="M177 46l5 9 M203 91l5 9" stroke="#19748a" strokeWidth="2"/>
          <path d="M269 110H162L145 116" stroke="#75439a" fill="none"/>
          <text x="277" y="114" fill="#75439a" fontSize="14">光線に垂直な基準面</text>
          <text x="262" y="65" fill="#294956" fontSize="14">印から先は同じ距離</text>
        </>}
        <path d="M256 171H182L141 136" stroke="#a4700e" fill="none"/>
        <g fontSize="14" fill="#294956">
          <text x="32" y="37">入射波面</text>
          <text x="98" y="236">回折格子</text>
          <text x="92" y="118">d</text><text x="184" y="133">θ</text>
          <text x="263" y="176" fill="#80570f">余分に進む距離 Δℓ</text>
        </g>
      </svg>
      <figcaption aria-live="polite">
        {showTriangle ? <>
          斜辺はすき間の間隔 d。紫の線は光線に垂直なので直角三角形ができる。上のすき間の角は出射方向の角 θ と等しく、金色の Δℓ がその向かいの辺になる。
          <MathFormula expression={String.raw`\sin\theta=\frac{\Delta\ell}{d}\quad\Longrightarrow\quad\Delta\ell=d\sin\theta`} display/>
        </> : '紫の破線から先は、平行とみなした二本の光が同じ距離を進む。光路差 Δℓ は、下の光がこの面に届くまでに余分に進んだ金色の区間。'}
      </figcaption>
    </figure>
  </>;
}

function GratingWaveDiagram({phases, amplitude}) {
  const toY = amplitude => 94 - 18 * amplitude;
  const ticks = [-4, -2, 0, 2, 4];
  const colors = ['#19748a', '#a24530', '#287342', '#8c600f', '#28539d', '#a03870', '#566a27', '#5e5e69'];
  const waves = phases.map((phase, index) => ({
    key: index, label: (index + 1) + '本目', color: colors[index], value: t => Math.sin(t - phase),
  }));
  waves.push({key: 'sum', label: '合成波', color: '#b3332b',
    value: t => phases.reduce((sum, phase) => sum + Math.sin(t - phase), 0)});

  return <figure className="seeing-flower grating-wave-panel">
    <svg viewBox="0 0 500 194" preserveAspectRatio="none" width="100%" role="img"
      aria-label={`${phases.length}本の波と合成波を重ねた時間変化。合成波の振幅は1本分の ${amplitude.toFixed(2)} 倍。`}>
      <rect x="4" y="4" width="492" height="186" rx="14" fill="#eef5f8"/>
      {[54, 159, 264, 369, 474].map(x => <path key={x} d={`M${x} 19V169`} stroke="#d4e3e9"/>)}
      {ticks.map(value => <g key={value}>
        <path d={`M54 ${toY(value)}H474`} stroke={value === 0 ? '#7894a3' : '#d4e3e9'}/>
      </g>)}
      {waves.map(({key, color, value}) =>
        <polyline key={key} points={Array.from({length: 161}, (_, index) =>
          [54 + 420 * index / 160, toY(value(4 * Math.PI * index / 160))].join(',')).join(' ')}
          fill="none" stroke={color} strokeWidth={key === 'sum' ? 3 : 1}
          strokeDasharray={key === 'sum' ? undefined : [undefined, '5 3', '2 3'][key % 3]}/>)}
    </svg>
    <div className="grating-wave-axis-labels" aria-hidden="true">
      {ticks.map(value =>
        <span key={value} style={{top: `${toY(value) / 194 * 100}%`}}>{value}</span>)}
      <span className="grating-wave-time-label">時間 →</span>
    </div>
  </figure>;
}

function GratingAngleLab() {
  const [angle, setAngle] = useState(22);
  const slitCount = 4;
  const slitSpacing = 4; // Measured in wavelengths.
  const theta = angle * Math.PI / 180;
  const wavelengths = slitSpacing * Math.sin(theta);
  const phases = Array.from({length: slitCount}, (_, index) => 2 * Math.PI * index * wavelengths);
  const amplitude = Math.hypot(
    phases.reduce((sum, phase) => sum + Math.cos(phase), 0),
    phases.reduce((sum, phase) => sum + Math.sin(phase), 0),
  );
  // With no phase correlation, the four individual intensities simply add.
  const amplitudeReference = Math.sqrt(slitCount);
  const interference = Math.abs(amplitude - amplitudeReference) < 1e-9 ? 'neutral'
    : amplitude > amplitudeReference ? 'strong' : 'weak';
  const order = Math.round(wavelengths);
  const bright = Math.abs(wavelengths - order) < 1e-9;
  const reverseOrder = Math.floor(wavelengths) + .5;
  const oppositePhase = Math.abs(wavelengths - reverseOrder) < 1e-9;
  const exact = bright || oppositePhase;
  const rayX = 86;
  const rayLength = 74;
  const rays = [82, 116, 150, 184].map((y, index, positions) => {
    const extraDistance = (y - positions[0]) * Math.sin(theta);
    return {
      y,
      footX: rayX + extraDistance * Math.cos(theta),
      footY: y - extraDistance * Math.sin(theta),
      difference: exact ? String(index * (bright ? order : reverseOrder)) : (index * wavelengths).toFixed(2),
    };
  });
  const rayEndX = rayX + rayLength * Math.cos(theta);
  const rayRise = rayLength * Math.sin(theta);
  const screenY = radians => 185 - 125 * Math.tan(radians);
  const brightAngles = [0, 1, 2].map(index => Math.asin(index / slitSpacing));
  const oppositeAngles = [.5, 1.5, 2.5].map(value => Math.asin(value / slitSpacing));
  const pointY = screenY(theta);

  return <section className="interference-lab grating-angle-lab">
    <h4>シミュレーション：明線ができる角度を探す</h4>
    <p>4つのすき間から届く4本の光を重ねる。角度を変えて、スクリーン上の観測点で合成波がどう変わるか見てみよう。</p>
    <div className="young-fringe-controls">
      <label>
        <span>正面からの角度 θ</span><strong>{angle.toFixed(2)}°</strong>
        <input type="range" min="0" max="45" step="any" value={angle}
          aria-valuetext={angle.toFixed(2) + '度'} onChange={event => setAngle(Number(event.target.value))}/>
      </label>
    </div>
    <div className="grating-angle-visuals">
    <figure className="seeing-flower">
      <svg viewBox="0 0 500 263" width="100%" role="img"
        aria-label={`角度 ${angle.toFixed(2)} 度。1本目に対して2本目の光路差は ${rays[1].difference} 波長。${bright ? '観測点は明線に重なる。' : oppositePhase ? '観測点では隣り合う光が逆位相になる。' : '観測点は明線の角度から外れている。'}`}>
        <rect x="4" y="4" width="492" height="255" rx="14" fill="#eef5f8"/>
        <path d="M254 40V240" stroke="#c5d9e1"/>
        <path d={rays.reduce((d, {y}) => `${d}V${y - 6}M86 ${y + 6}`, 'M86 59') + 'V207'}
          stroke="#315666" strokeWidth="5"/>
        {rays.map(({y}, index) => <g key={y}>
          <path d={`M${rayX} ${y}L${rayEndX} ${y - rayRise}`} stroke="#19748a" strokeWidth="2.5"/>
          <text x="75" y={y + 4} textAnchor="end" fontSize="13" fill="#294956">{index + 1}</text>
        </g>)}
        <path d={`M${rayX} ${rays[0].y}L${rays.at(-1).footX} ${rays.at(-1).footY}`}
          stroke="#75439a" strokeDasharray="4 3"/>
        <path d="M58 82h-6v34h6 M86 116H218" stroke="#7894a3" strokeDasharray="4 3" fill="none"/>
        {angle > 0 && <path d={`M132 116A46 46 0 0 0 ${rayX + 46 * Math.cos(theta)} ${rays[1].y - 46 * Math.sin(theta)}`}
          stroke="#294956" fill="none"/>}
        {rays.slice(1).map(({y, footX, footY, difference}, index) => {
          const labelY = 148 + index * 45;
          const color = index === 0 ? '#80570f' : '#75439a';
          return <g key={y}>
            <path d={`M${rayX} ${y}L${footX} ${footY}`} stroke={color} strokeWidth="4"/>
            <path d={`M${(rayX + footX) / 2} ${(y + footY) / 2}L128 ${labelY - 5}`}
              stroke={color} fill="none"/>
            <text x="133" y={labelY} fill={color} fontSize="14" fontWeight="bold"
              stroke="#eef5f8" strokeWidth="4" paintOrder="stroke">
              Δℓ{['₁₂', '₁₃', '₁₄'][index]} {exact ? '=' : '≈'} {difference}λ
            </text>
          </g>;
        })}
        <path d="M289 185H414" stroke="#7894a3" strokeDasharray="4 4" fill="none"/>
        <path d={`M289 185L414 ${pointY}`} stroke="#b58914" strokeWidth="2.5" fill="none"/>
        <path d="M289 169V201" stroke="#315666" strokeWidth="3"/>
        <rect x="414" y="49" width="13" height="150" rx="3" fill="#263747"/>
        {brightAngles.map((radians, index) => <g key={index}>
          <rect x="414" y={screenY(radians) - 2} width="13" height="4" fill="#f9d877"/>
          <text x="435" y={screenY(radians) + 4} fontSize="12" fill="#294956">{index}次</text>
        </g>)}
        {oppositeAngles.map((radians, index) => <g key={index}>
          <path d={`M414 ${screenY(radians)}h13`} stroke="#d6b9eb" strokeWidth="2" strokeDasharray="3 2"/>
          <text x="435" y={screenY(radians) + 4} fontSize="12" fill="#75439a">逆位相</text>
        </g>)}
        <circle cx="420.5" cy={pointY} r="6" fill="none" stroke={bright ? '#19748a' : '#75439a'} strokeWidth="2"/>
        <g fill="#294956" fontSize="14" textAnchor="middle">
          <text x="125" y="27">格子付近の拡大図</text><text x="379" y="27">スクリーン全体</text>
          <text x="42" y="103">d</text><text x="161" y="110">θ</text>
          <text x="289" y="220">格子</text><text x="408" y="220">丸印は観測点</text>
        </g>
      </svg>
    </figure>
    <GratingWaveDiagram phases={phases} amplitude={amplitude}/>
    </div>
    <div className="lens-case-details">
      <p className={`grating-amplitude grating-amplitude--${interference}`} role="status">
        <strong>合成波の振幅 {amplitude.toFixed(2)} 倍</strong>（すき間1本との比）<strong>
          {interference === 'strong' ? '　強め合う' : interference === 'weak' ? '　弱め合う' : '　強度の変化なし'}
        </strong>
      </p>
      <p>判定の基準は、4本の強度をそのまま足したときの明るさ（振幅2倍に相当）。</p>
      {(bright || oppositePhase) && <p role="status"><strong>{bright ? `${order}次の明線。光路差が整数倍で、光が強め合う。`
        : '隣り合う光が逆位相。二本ずつ打ち消し合い、合成波の振幅はゼロになる。'}</strong></p>}
    </div>
  </section>;
}

function OpticalMediumWaveLab() {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [phase, setPhase] = useState(0);
  const airWavelength = 96;
  const width = 136;
  const media = [
    {label: '空気', left: 20, opticalStart: 0, index: 1, fill: '#edf5f7'},
    {label: '媒質（屈折率2）', left: 156, opticalStart: width, index: 2, fill: '#cfe7ee'},
    {label: '空気', left: 292, opticalStart: 3 * width, index: 1, fill: '#edf5f7'},
  ];

  useEffect(() => {
    if (!playing) return;
    let frame;
    let previousTime;
    const animate = now => {
      if (previousTime !== undefined) {
        const elapsed = Math.min(now - previousTime, 50);
        setPhase(current => (current + elapsed / 1800) % 1);
      }
      previousTime = now;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return <figure className="seeing-flower optical-path-figure">
    <div className="thin-film-toolbar">
      <button type="button" className="thin-film-playback" onClick={() => setPlaying(current => !current)}>
        {playing ? '一時停止' : '再生'}
      </button>
    </div>
    <svg viewBox="0 0 448 160" width="100%" role="img"
      aria-label="空気、屈折率2の媒質、空気の順に進む波。媒質中では振動数が同じまま、速さと波長が半分になり、空気に戻ると元に戻る。">
      {media.map(({label, left, opticalStart, index, fill}) => {
        const center = left + width / 2;
        const spacing = airWavelength / index;
        const displacement = x => 81 - 18 * Math.sin(2 * Math.PI * ((opticalStart + index * x) / airWavelength - phase));
        const points = Array.from({length: width + 1}, (_, x) => `${left + x},${displacement(x)}`).join(' ');
        const bracketStart = center - spacing / 2;
        return <g key={left}>
          <rect x={left} y="10" width={width} height="142" fill={fill}/>
          <g textAnchor="middle" fill="#294956" fontSize="13">
            <text x={center} y="29" fontWeight="700">{label}</text>
            <text x={center} y="46">{index === 2 ? '速さ c/2' : '速さ ≈ c'}</text>
            <text x={center} y="139">{index === 2 ? '波長 λ′ = λ/2' : '波長 λ'}</text>
          </g>
          {left > 20 && <path d={`M${left} 10v142`} stroke="#88a8b3"/>}
          <path d={`M${left} 81h${width}`} stroke="#88a8b3" strokeDasharray="3 4"/>
          <polyline points={points} fill="none" stroke="#19748a" strokeWidth="2.2"/>
          <path d={`M${center} 59v44 M${bracketStart} 112v6h${spacing}v-6`} fill="none" stroke="#52798b"/>
          <circle cx={center} cy={displacement(width / 2)} r="3.3" fill="#946018" stroke="white" strokeWidth="1"/>
        </g>;
      })}
    </svg>
    <figcaption>三つの点は同じ周期で上下に振動する。屈折率2の媒質では波が進む速さも波長も半分になり、空気に戻ると元に戻る。</figcaption>
  </figure>;
}

function OpticalPathWaveDiagram() {
  const [index, setIndex] = useState(1.5);
  const mediumWidth = 160;
  const vacuumTrackWidth = 400;
  const waveCount = 2 * index;
  const mediumRatio = (1 / index).toFixed(2);
  const rows = [
    {label: '媒質中', width: mediumWidth},
    {label: '真空中に換算', width: mediumWidth * index},
  ];

  return <figure className="seeing-flower optical-path-figure">
    <div className="thin-film-controls">
      <label>屈折率 n <strong>{index.toFixed(2)}</strong>
        <input type="range" min="1" max="2" step="0.01" value={index}
          onChange={event => setIndex(Number(event.target.value))}/>
      </label>
    </div>
    <MathFormula expression={String.raw`\lambda'=\frac{\lambda}{n}`} display/>
    <svg viewBox="0 0 448 200" width="100%" role="img"
      aria-label="媒質中の距離 L は固定。屈折率 n を大きくすると波の数が増え、真空中で同じ数の波が入る距離 nL が長くなる。">
      {rows.map(({label, width}, row) => {
        const y = 60 + row * 104;
        const isVacuum = row === 1;
        const trackWidth = isVacuum ? vacuumTrackWidth : width;
        const wavelength = width / waveCount;
        const wavePoints = length => Array.from({length: 201}, (_, sample) => {
          const x = length * sample / 200;
          return `${20 + x},${y - 13 * Math.sin(2 * Math.PI * x / wavelength)}`;
        }).join(' ');
        return <g key={label}>
          <text x="20" y={y - 39} fontSize="14" fill="#294956" fontWeight="700">{label}　{waveCount.toFixed(2)} 波長分</text>
          <text x="20" y={y - 23} fontSize="12" fill={isVacuum ? '#c00024' : '#294956'}>
            {isVacuum ? `換算距離 元の n 倍（元の距離の ${index.toFixed(2)} 倍）` : `波長は元の ${mediumRatio} 倍`}
          </text>
          <rect x="20" y={y - 18} width={trackWidth} height="36" rx="4" fill={isVacuum ? '#eef1f2' : '#cfe7ee'}/>
          <path d={`M20 ${y}h${trackWidth}`} stroke="#88a8b3" strokeDasharray="3 4"/>
          {isVacuum && <polyline points={wavePoints(trackWidth)} fill="none" stroke="#a0aaaf" strokeWidth="2.2"/>}
          <polyline points={wavePoints(width)} fill="none" stroke={isVacuum ? '#c00024' : '#19748a'} strokeWidth="2.2"/>
          {isVacuum && <path d={`M20 ${y + 22}v5h${width}v-5`} fill="none" stroke="#c00024"/>}
        </g>;
      })}
    </svg>
    <figcaption>赤い区間が、媒質中と同じ数の波が入る真空中の距離 <i>nL</i>。</figcaption>
  </figure>;
}

function ThinFilmReflectionPhaseDiagram() {
  const arrowId = useId();
  const cases = [
    {title: '膜の表面', above: '空気（小）', below: '膜（大）', flips: true, color: '#75439a'},
    {title: '膜の裏面', above: '膜（大）', below: '空気（小）', flips: false, color: '#19748a'},
  ];

  return <figure className="seeing-flower optical-path-figure thin-film-phase-figure">
    {cases.map(({title, above, below, flips, color}, index) => <div className="thin-film-phase-card" key={title}>
      <header>
        <strong>{flips ? '屈折率 小 → 大' : '屈折率 大 → 小'}</strong>
        <span>{title}の例</span>
      </header>
      <svg viewBox="10 28 212 145" width="100%" role="img"
        aria-label={`${title}。${above}から境界に当たって同じ媒質へ戻る。${flips ? '山は谷に反転する' : '山は山のまま戻る'}。`}>
      <defs>
        <marker id={`${arrowId}-${index}`} viewBox="0 0 8 8" refX="7" refY="4"
          markerWidth="5" markerHeight="5" orient="auto">
          <path d="M1 1L7 4L1 7" fill="none" stroke="context-stroke" strokeWidth="1.3"/>
        </marker>
      </defs>
      <rect x="12" y="30" width="208" height="60" fill={flips ? 'white' : '#dceef3'}/>
      <rect x="12" y="90" width="208" height="27" fill={flips ? '#dceef3' : 'white'}/>
      <path d="M12 90h208" stroke="#7796a2"/>
      <g fill="#294956" fontSize="12">
        <text x="19" y="49">{above}</text>
        <text x="19" y="109">{below}</text>
        <text x="108" y="49" textAnchor="end">入射</text>
        <text x="142" y="49">反射</text>
      </g>
      <g fill="none" strokeWidth="2" markerEnd={`url(#${arrowId}-${index})`}>
        <path d="M94 53l25 37" stroke="#946018"/>
        <path d="M119 90l25-37" stroke={color}/>
      </g>
      <circle cx="119" cy="90" r="2.5" fill={color}/>
      <path d="M18 153h72m50 0h74" stroke="#9ab3bd" strokeDasharray="3 3"/>
      <path d="M18 153h12q12 0 17-9t12 0 17 9h14" fill="none" stroke="#946018" strokeWidth="2.5"/>
      <path d={flips ? 'M140 153h12q12 0 17 9t12 0 17-9h16' : 'M140 153h12q12 0 17-9t12 0 17 9h16'}
        fill="none" stroke={color} strokeWidth="2.5"/>
      <text x="115" y="158" textAnchor="middle" fontSize="15" fill="#294956">→</text>
      </svg>
      <p style={{color}}><strong>{flips ? '山 → 谷' : '山 → 山'}</strong>
        {flips ? '固定端反射に相当' : '自由端反射に相当'}
      </p>
    </div>)}
  </figure>;
}

function WaveEndReflectionLab() {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [time, setTime] = useState(0);
  const start = 65;
  const wall = 421;
  const duration = 7600;
  const center = start + (2 * (wall - start) * time) / duration;
  const pulse = distance => Math.abs(distance) < 42 ? 15 * (1 + Math.cos(Math.PI * distance / 42)) : 0;

  useEffect(() => {
    if (!playing) return;
    let frame;
    let previous;
    const animate = now => {
      if (previous !== undefined) {
        const elapsed = Math.min(now - previous, 50);
        setTime(current => (current + elapsed) % duration);
      }
      previous = now;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration]);

  return <figure className="seeing-flower optical-path-figure">
    <div className="thin-film-toolbar">
      <button type="button" className="thin-film-playback" onClick={() => setPlaying(current => !current)}>
        {playing ? '一時停止' : '再生'}
      </button>
      <button type="button" onClick={() => setTime(0)}>最初から</button>
    </div>
    <svg viewBox="0 0 448 192" width="100%" role="img"
      aria-label="右端で同じ山形の波を反射させると、固定端では谷になって左に戻り、自由端では山のままで左に戻る。">
      {[{label: '固定端反射', sign: -1, color: '#75439a', y: 62},
        {label: '自由端反射', sign: 1, color: '#19748a', y: 156}].map(({label, sign, color, y}) => {
        const displacement = x => pulse(x - center) + sign * pulse(x - (2 * wall - center));
        const points = Array.from({length: wall - 19}, (_, i) => {
          const x = i + 20;
          return `${x},${y - displacement(x)}`;
        }).join(' ');
        return <g key={label}>
          <rect x="8" y={y - 56} width="432" height="86" rx="9" fill="#edf5f7"/>
          <text x="20" y={y - 36} fill="#294956" fontSize="13" fontWeight="700">{label}</text>
          <text x="400" y={y - 36} textAnchor="end" fill={color} fontSize="12">
            {sign === -1 ? '山 → 谷' : '山 → 山'}
          </text>
          <path d={`M20 ${y}H${wall}`} stroke="#88a8b3" strokeDasharray="3 4"/>
          <path d={`M${wall} ${y - (sign === 1 ? 60 : 33)}V${y + 27}`} stroke="#52798b" strokeWidth={sign === -1 ? 4 : 1.2}
            strokeDasharray={sign === 1 ? '3 3' : undefined}/>
          <polyline points={points} fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round"/>
          <circle cx={wall} cy={y - displacement(wall)} r="3" fill={color} stroke="white" strokeWidth="1"/>
        </g>;
      })}
    </svg>
    <figcaption>右端で反射すると、固定端では山が谷に、自由端では山のまま左へ戻る。</figcaption>
  </figure>;
}

const soapSpectrum = [
  [380, '紫'], [430, '青紫'], [460, '青'],
  [495, '青緑'], [525, '緑'], [570, '黄'],
  [590, '橙'], [625, '赤'], [700, '赤'],
];

function OilFilmColorLab() {
  const [thickness, setThickness] = useState(300);
  const index = 1.45;
  const eyeX = 348;
  const eyeY = 33;
  const surface = 125;
  const min = 380;
  const max = 700;
  const samples = Array.from({length: 81}, (_, sample) => min + 4 * sample);
  const colorWeights = [[604, 49], [542, 41], [451, 34]];
  const reflectedColor = difference => {
    const rgb = colorWeights.map(([center, spread]) => {
      let total = 0;
      let reflected = 0;
      for (const wavelength of samples) {
        const weight = Math.exp(-.5 * ((wavelength - center) / spread) ** 2);
        total += weight;
        reflected += weight * Math.sin(Math.PI * difference / wavelength) ** 2;
      }
      return Math.round(255 * (reflected / total) ** (1 / 2.2));
    });
    return `rgb(${rgb.join(',')})`;
  };
  const colorName = wavelength => soapSpectrum.reduce((closest, entry) =>
    Math.abs(entry[0] - wavelength) < Math.abs(closest[0] - wavelength) ? entry : closest)[1];
  const viewingAngles = Array.from({length: 12}, (_, i) => 72 - 28 * i / 11);
  const spots = viewingAngles.map((viewingAngle, i) => {
    const radians = viewingAngle * Math.PI / 180;
    const r = Math.asin(Math.sin(radians) / index);
    const x = eyeX - (surface - eyeY) * Math.tan(radians);
    const difference = 2 * index * thickness * Math.cos(r);
    const peaks = [];
    for (let order = 0; difference / (order + .5) >= min; order += 1) {
      const wavelength = difference / (order + .5);
      if (wavelength <= max) peaks.unshift({wavelength, order});
    }
    return {label: i + 1, x, viewingAngle, r, difference, peaks, color: reflectedColor(difference)};
  });
  const largestDifference = Math.max(...spots.map(({difference}) => difference));
  const firstX = spots[0].x;
  const lastX = spots[spots.length - 1].x;
  const labelWidth = Math.max(126, lastX - firstX);
  const labelStart = (firstX + lastX - labelWidth) / 2;

  const representativeSpots = [0, 4, 8, spots.length - 1].map(i => spots[i]);
  const surfaceColors = spots.map(({color}) => color).join(', ');

  return <section className="interference-lab soap-film-lab">
    <h4>シミュレーション：膜の厚さを変える</h4>
    <div className="soap-film-controls">
      <label>膜の厚さ L <strong>{thickness} nm</strong>
        <input type="range" min="70" max="750" step="1" value={thickness}
          onChange={event => setThickness(Number(event.target.value))}/>
      </label>
    </div>
    <div className="oil-film-views">
    <svg className="soap-film-rays" viewBox="0 0 410 206" width="100%" role="img"
      aria-label="平らな油膜の12か所から、少しずつ異なる角度で反射した光が一つの目に届く。">
      <rect width="410" height="206" rx="10" fill="#eef5f7"/>
      <rect x="12" y={surface} width="386" height="22" fill="#f0d8a6"/>
      <rect x="12" y={surface + 22} width="386" height="24" fill="#cfe7ee"/>
      <path d={`M12 ${surface}h386 M12 ${surface + 22}h386`} stroke="#88a8b3" fill="none"/>
      <g fill="#294956" fontSize="12">
        <text x="17" y="24">空気</text>
        <text x="17" y={surface + 15}>油膜</text>
        <text x="17" y={surface + 39}>水</text>
        <text x={eyeX} y="17" textAnchor="middle">目</text>
      </g>
      {spots.map(({label, x, color}, i) => {
        const labelX = labelStart + labelWidth * i / (spots.length - 1);
        return <g key={label}>
          <path d={`M${x} ${surface}L${eyeX} ${eyeY}`} fill="none" stroke="#52798b" strokeWidth="2.7" strokeLinecap="round"/>
          <path d={`M${x} ${surface}L${eyeX} ${eyeY}`} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round"/>
          <circle cx={x} cy={surface} r="2.4" fill={color} stroke="#294956" strokeWidth=".75"/>
          <path d={`M${x} ${surface + 4}v24L${labelX} 180`} fill="none" stroke="#7796a2" strokeWidth=".7"/>
          <text x={labelX} y="194" textAnchor="middle" fill="#192f38" fontSize="11" fontWeight="700">{label}</text>
        </g>;
      })}
      <g transform={`translate(${eyeX} ${eyeY})`}>
        <path d="M-12 0Q0 -10 12 0Q0 10-12 0Z" fill="white" stroke="#294956" strokeWidth="1.5"/>
        <circle r="3.5" fill="#294956"/>
      </g>
    </svg>
    <figure className="oil-film-eye-view">
      <figcaption><strong>目から見た油膜</strong></figcaption>
      <div className="oil-film-surface" role="img"
        aria-label="油膜の反射色が、反射点1から12の順になめらかに変わる模式図。"
        style={{'--oil-colors': surfaceColors}}/>
      <div className="oil-film-view-points" aria-hidden="true">
        {spots.map(({label}) => <span key={label}>{label}</span>)}
      </div>
    </figure>
    </div>
    <div className="soap-film-table-wrap" tabIndex={0} role="region" aria-label="場所ごとの反射色と光路差">
      <table className="soap-film-table">
        <caption className="soap-film-table-caption">代表の反射点 1・5・9・12</caption>
        <thead><tr>
          <th scope="col">反射点</th>
          <th scope="col">見る角度</th>
          <th scope="col">屈折角 r</th>
          <th scope="col">強め合う波長</th>
          <th scope="col">光路差</th>
        </tr></thead>
        <tbody>
          {representativeSpots.map(({label, viewingAngle, r, difference, peaks, color}) => <tr key={label}>
            <th scope="row"><span className="soap-film-spot-color" aria-hidden="true" style={{background: color}}/>{label}</th>
            <td>{Number(viewingAngle.toFixed(1))}°</td>
            <td>{(r * 180 / Math.PI).toFixed(1)}°</td>
            <td>{peaks.length ? peaks.map(({wavelength, order}) => <div key={order}>
              {Math.round(wavelength)} nm（{colorName(wavelength)}）
            </div>) : '可視域にピークなし'}</td>
            <td>
              <div className="soap-film-distance">
                <strong>{Math.round(difference)} nm</strong>
                <div className="soap-film-distance-track" aria-hidden="true">
                  <span style={{width: `${100 * difference / largestDifference}%`, background: color}}/>
                </div>
              </div>
              {peaks.map(({order}) => <div key={order}><small>{2 * order + 1}/2 波長</small></div>)}
            </td>
          </tr>)}
        </tbody>
      </table>
    </div>
    <p>同じ厚さの油膜でも、光が反射する場所によって目への角度が少しずつ違うので、光路差 <MathFormula expression="2nL\cos r"/> が変わる。
      目には、別々の方向からそれぞれの色が同時に届く。</p>
  </section>;
}

function ThinFilmObliquePathDiagram({unfolded = false}) {
  const id = useId();
  const [selectedStage, setStage] = useState(0);
  const stage = unfolded ? 3 : selectedStage;
  const [progress, setProgress] = useState(unfolded ? 0 : 1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let frame;
    const start = performance.now();
    const advance = now => {
      const fraction = Math.min(1, (now - start) / (unfolded ? 950 : 2600));
      setProgress(fraction);
      if (fraction < 1) frame = requestAnimationFrame(advance);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [playing, stage, unfolded]);
  const stages = [
    {label: '① AA′まで', note: 'A と A′ は同位相。二つの光がここへ来るまでの道のりは、比較から外せる。'},
    {label: '② 二つの光路', note: 'A と A′ から比べると、波1は膜の中を AB＋BC、波2は空気中を A′C だけ進む。'},
    {label: '③ CC′まで', note: '屈折で折れ曲がっても、同じ波面上では位相が同じ。CC′ に着いたとき、C と C′ の位相はそろっている。'},
    {label: '裏面で折り開く', note: 'C を裏面に対して線対称な D に移すと、C′B と BD が一直線に並ぶ。'},
  ];
  const wavefront = fraction => {
    const airPoint = [196 + 54 * fraction, 48.3 + 59.7 * fraction];
    if (fraction < 0) return [[130 + 54 * fraction, 108 + 59.7 * fraction], airPoint];
    return [[130 + 24 * fraction, 108 + 48 * fraction], [130 + 120 * fraction, 108], airPoint];
  };
  const frontPosition = stage === 0 ? progress - 1 : progress;
  const front = wavefront(frontPosition);
  const foldComplete = unfolded && progress === 1;
  const foldY = 228 - 120 * Math.cos(Math.PI * progress);
  const red = '#b42318';
  return <figure className="seeing-flower optical-path-figure">
    {unfolded ? <div className="thin-film-toolbar">
      <button type="button" className="thin-film-playback" disabled={playing} onClick={() => {
        if (foldComplete) {
          setProgress(0);
        } else if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setProgress(1);
        } else {
          setPlaying(true);
        }
      }}>{foldComplete ? '元の経路に戻す' : '裏面で折り開く'}</button>
    </div> : <div className="thin-film-toolbar">
      <div className="thin-film-focus" role="group" aria-label="光路差の図の見方">
        {stages.slice(0, 3).map(({label}, index) => <button key={label} type="button"
          aria-pressed={stage === index} onClick={() => {
            if (stage === index && playing) return;
            const animate = index !== 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            setPlaying(animate);
            setProgress(animate ? 0 : 1);
            setStage(index);
          }}>{label}</button>)}
      </div>
      {stage !== 1 && <button type="button" className="thin-film-playback"
        onClick={() => {
          if (playing) {
            setPlaying(false);
          } else {
            setProgress(0);
            setPlaying(true);
          }
        }}>{playing ? '波面を停止' : progress === 0 ? '波面を再生' : '最初から再生'}</button>}
    </div>}
    <svg viewBox={unfolded ? "0 0 430 366" : "0 0 430 270"} width="100%" role="img"
      aria-label={stages[stage].note}>
      <defs>
        <clipPath id={`${id}-wavefronts`}><rect y="33" width="430" height="195"/></clipPath>
        <marker id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M1 1L7 4L1 7" fill="none" stroke="context-stroke" strokeWidth="1.3"/>
        </marker>
      </defs>
      <rect width="430" height={unfolded ? 366 : 270} rx="10" fill="#f1f7f8"/>
      <rect y="108" width="430" height="120" fill="#dceef3"/>
      <path d="M0 108h430M0 228h430M98 108h10m-5 0v120m-5 0h10" fill="none" stroke="#88a8b3"/>
      {foldComplete && <path d="M154 156L250 108V348Z" fill="#b1dbca" fillOpacity=".7"/>}
      <path d="M130 46v117" stroke="#7796a2" strokeDasharray="3 4"/>
      <g fill="none" stroke="#294956" strokeWidth="1.25">
        <path d="M115.2 91.7A22 22 0 0 1 130 86"/>
        <path d="M130 133A25 25 0 0 0 141.2 130.4"/>
      </g>
      <g fill="none" strokeWidth="2.4" markerEnd={`url(#${id})`}>
        <path d="M62 33L130 108 190 228 250 108 318 33" stroke="#19748a" opacity={stage === 3 ? .4 : 1}/>
        <path d="M182 33L250 108 318 33" stroke="#946018" strokeDasharray="5 3"/>
      </g>
      {stage === 1 && <>
        <path d="M130 108L196 48.3m-5.2 4.7 4.7 5.2 5.2-4.7" fill="none" stroke={red} strokeWidth="1.8"/>
        <text x="132" y="69" fill={red} fontSize="11">同じ波面</text>
        <path d="M130 108L190 228 250 108" fill="none" stroke="#19748a" strokeWidth="4"/>
        <path d="M196 48.3L250 108" fill="none" stroke="#946018" strokeWidth="4"/>
        <text x="206" y="81" fill="#946018" fontSize="13" textAnchor="end">A′C</text>
        <text x="234" y="191" fill="#19748a" fontSize="13">AB＋BC</text>
        <text x="201" y="48" fill="#294956" fontSize="13">A′</text>
      </>}
      {(stage === 3 || (stage === 2 && progress === 1)) && <>
        <path d="M154 156L250 108m-89.7 44.9 3.1 6.3-6.3 3.1" fill="none" stroke="#52798b" strokeDasharray="4 3"/>
        <circle cx="154" cy="156" r="3" fill={red}/>
        <text x="167" y="170" fill={red} fontSize="13">C′</text>
      </>}
      {(stage === 0 || stage === 2) && <>
        {stage === 2 && progress === 1 && <path d="M154 156L190 228 250 108" fill="none" stroke={red} strokeWidth="3"/>}
        <g clipPath={`url(#${id}-wavefronts)`} fill="none" stroke="#266d5d">
          {[.78, .52, .26].map(lag => <polyline key={lag} points={wavefront(frontPosition - lag).join(' ')}
            strokeWidth="1.5" opacity=".48"/>)}
          <polyline points={front.join(' ')} strokeWidth="2.5"/>
          {front.map(([x, y], index) => <circle key={index} cx={x} cy={y} r="3.2" fill="#266d5d"/>)}
        </g>
        <text x="201" y="48" fill="#294956" fontSize="13">A′</text>
      </>}
      {unfolded && <>
        <path d="M0 228h430" stroke="#52798b" strokeWidth="1.5" strokeDasharray="4 3"/>
        <text x="308" y="219" fill="#294956" fontSize="12">裏面（対称の軸）</text>
        {foldComplete
          ? <path d="M154 156L250 348" fill="none" stroke={red} strokeWidth="3.2"/>
          : <path d={`M154 156L190 228L250 ${foldY}`} fill="none" stroke={red} strokeWidth="3.2"/>}
        <circle cx="250" cy={foldY} r="3.2" fill={red}/>
        {!playing && !foldComplete && <text x="235" y="169" fill={red} fontSize="13">BC</text>}
        {foldComplete && <>
          <path d="M250 108v240M0 348h430" fill="none" stroke="#7796a2" strokeDasharray="4 4"/>
          <path d="M270 108h8m-4 0v240m-4 0h8" fill="none" stroke="#7796a2"/>
          <text x="280" y="240" fill="#294956" fontSize="13">2L</text>
          <text x="253" y="360" fill="#294956" fontSize="13">D</text>
          <path d="M250 310A38 38 0 0 0 233 314" fill="none" stroke="#294956" strokeWidth="1.25"/>
          <text x="237" y="305" fill="#294956" fontSize="13">r</text>
          <text x="171" y="306" fill={red} fontSize="13">C′D</text>
        </>}
      </>}
      <g fill="#294956" fontSize="13">
        <text x="20" y="25" fill="#19748a">入射波1</text><text x="142" y="25" fill="#946018">入射波2</text>
        <text x="111" y="124">A</text><text x="176" y="246">B</text><text x="255" y="104">C</text>
        <text x="117" y="82">i</text><text x="135" y="148">r</text><text x="83" y="173">L</text>
        <text x="340" y="84">空気</text><text x="315" y="167">薄膜（屈折率 n）</text><text x="340" y="249">空気</text>
      </g>
    </svg>
    <figcaption>
      {unfolded ? (foldComplete ? <>
        <p>BC を裏面で折り返した BD は、BC と同じ長さ。C′B と BD が一直線につながる。</p>
        <MathFormula expression={String.raw`C'B+BC=C'B+BD=\boxed{C'D}`} display/>
        <p>色を付けた直角三角形で、斜辺 CD は 2L、D の角は屈折角 r。C′D は角 r に隣り合う辺になる。</p>
        <MathFormula expression={String.raw`\cos r=\frac{C'D}{CD}=\frac{C'D}{2L}\qquad\Longrightarrow\qquad\boxed{C'D=2L\cos r}`} display/>
      </> : '残りの経路 C′B と BC を赤で表示。裏面を軸に折り開くと、C が D に移る。') : <div className="thin-film-oblique-steps">
        <div aria-current="step">
          <strong>{stages[stage].label}</strong>
          <p>{stages[stage].note}</p>
          {stage === 1 && <>
            <p className="thin-film-oblique-result">
              距離の差 ＝ <strong style={{color: '#19748a'}}>（AB＋BC）</strong>
              − <strong style={{color: '#946018'}}>A′C</strong>
            </p>
            <p>光路差（屈折率を考慮）</p>
            <MathFormula expression={String.raw`\text{光路差}=\underbrace{n(AB+BC)}_{\text{薄膜}}-\underbrace{1\cdot A'C}_{\text{空気}}`} display/>
          </>}
          {stage === 2 && <>
            <p>同じ波面に着くまでの光路長は等しいので、<MathFormula expression="A'C=n\,AC'"/>。</p>
            <MathFormula expression={String.raw`\begin{aligned}
              \text{光路差}&=\underbrace{n(AB+BC)}_{\text{薄膜}}-\underbrace{1\cdot A'C}_{\text{空気}}\\
              &=n(AB+BC)-n\,AC'\\
              &=\boxed{n(C'B+BC)}
            \end{aligned}`} display/>
          </>}
        </div>
      </div>}
    </figcaption>
  </figure>;
}

function ThinFilmReflectionPoints({answerTurns = null}) {
  const id = useId();
  const [showAnswer, setShowAnswer] = useState(false);
  return <figure className="seeing-flower optical-path-figure">
    <svg viewBox="0 0 460 214" width="100%" role="img"
      aria-label="空気と薄膜の境界を進む二本の光。光2は表面、光1は裏面で反射する。">
      <defs>
        <marker id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M1 1L7 4L1 7" fill="none" stroke="context-stroke" strokeWidth="1.3"/>
        </marker>
      </defs>
      <rect width="460" height="214" rx="10" fill="#f1f7f8"/>
      <rect y="83" width="460" height="72" fill="#dceef3"/>
      <path d="M0 83h460M0 155h460" stroke="#88a8b3"/>
      <g fill="none" strokeWidth="2.7" markerEnd={`url(#${id})`}>
        <path d="M169 33v46a4 4 0 0 0 8 0V33" stroke="#19748a"/>
        <path d="M122 33v118a4 4 0 0 0 8 0V33" stroke="#75439a"/>
      </g>
      <path d="M173 83l58 19h20" fill="none" stroke="#19748a"/>
      <path d="M126 155l97 21h28" fill="none" stroke="#75439a"/>
      <circle cx="173" cy="83" r="3.5" fill="#19748a"/>
      <circle cx="126" cy="155" r="3.5" fill="#75439a"/>
      <g fontSize="13" fill="#294956">
        <text x="115" y="25" fill="#75439a">光1</text>
        <text x="162" y="25" fill="#19748a">光2</text>
        {[
          {name: '空気', index: '1', y: 52},
          {name: '薄膜', index: answerTurns ? '1.5' : 'n', y: 112},
          {name: '空気', index: '1', y: 178},
        ].map(({name, index, y}) => <text key={y} x="13" y={y}>
          <tspan x="13" fontWeight="700">{name}</tspan>
          <tspan x="13" dy="15" fontSize="11">屈折率 {index}</tspan>
        </text>)}
        {showAnswer && <>
          <text x="259" y="105" fill="#19748a" fontWeight="700">表：固定端反射に相当</text>
          <text x="259" y="125">空気 → 膜 ／ 位相が反転</text>
          <text x="259" y="180" fill="#75439a" fontWeight="700">裏：自由端反射に相当</text>
          <text x="259" y="200">膜 → 空気 ／ 位相はそのまま</text>
        </>}
        {answerTurns && !showAnswer && <>
          <text x="259" y="107" fill="#19748a" fontWeight="700">表：ここは何反射？</text>
          <text x="259" y="181" fill="#75439a" fontWeight="700">裏：ここは何反射？</text>
        </>}
        {!answerTurns && <>
          <path d="M201 83h8m-4 0v72m-4 0h8" fill="none" stroke="#52798b"/>
          <text x="215" y="124">厚さ L</text>
          <text x="259" y="105" fill="#19748a">光2は表で反射</text>
          <text x="259" y="180" fill="#75439a">光1は膜の中を往復して反射</text>
        </>}
      </g>
    </svg>
    <figcaption>垂直に入る光を、行きと帰りが見えるように横へ少しずらして描いている。</figcaption>
    {answerTurns && <>
    <div className="thin-film-toolbar">
      <button type="button" className="thin-film-playback" aria-expanded={showAnswer}
        aria-controls={`${id}-answer`} onClick={() => setShowAnswer(current => !current)}>
        {showAnswer ? '答えを隠す' : '答えを見る'}
      </button>
    </div>
    <div id={`${id}-answer`} hidden={!showAnswer}>
      {showAnswer && <Dialogue turns={answerTurns}/>}
    </div>
    </>}
  </figure>;
}

function ThinFilmReflectionDiagram() {
  const id = useId();
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [phase, setPhase] = useState(0);
  const [focusedWave, setFocusedWave] = useState(null);
  const [angle, setAngle] = useState(40);
  const wavelengthNm = 4192;

  const surface = 100;
  const back = 160;
  const diagramHeight = 190;
  const index = 2;
  const thicknessNm = 11067;
  const radians = angle * Math.PI / 180;
  const horizontal = Math.sin(radians);
  const airVertical = Math.cos(radians);
  const filmVertical = Math.sqrt(index ** 2 - horizontal ** 2);
  const thickness = back - surface;
  const wavelength = wavelengthNm * thickness / thicknessNm;
  const filmDelay = 2 * filmVertical * thickness;
  const phaseCycles = filmDelay / wavelength;
  const phaseOffset = phaseCycles - Math.round(phaseCycles);
  const phaseMismatch = Math.abs(phaseOffset);
  const constructive = phaseMismatch < 0.1;
  const destructive = 0.5 - phaseMismatch < 0.1;
  const shift = thickness * horizontal / filmVertical;
  const airSlope = horizontal / airVertical;
  const frontX = 170;
  const exitX = frontX + 5;
  const entryX = exitX - 2 * shift;
  const beamWidth = 14;
  const top = 37;
  const overlapX = (frontX + exitX) / 2;
  const eyeX = overlapX + (surface - top) * airSlope;
  const incomingTop = Math.max(top, surface - (entryX - 12) / airSlope);
  const approach = (x, y) => x - (surface - y) * airSlope;
  const depart = (x, y) => x + (surface - y) * airSlope;
  const band = (x1, y1, x2, y2, width = beamWidth) => [
    [x1 - width / 2, y1], [x1 + width / 2, y1],
    [x2 + width / 2, y2], [x2 - width / 2, y2],
  ];
  const bandPath = points => `M${points.join(' L')}Z`;
  const bands = [
    {key: 'incident-1', wave: 1, area: band(approach(entryX, incomingTop), incomingTop, entryX, surface), vertical: airVertical, offset: 0, color: '#946018'},
    {key: 'incident-2', wave: 2, area: band(approach(frontX, incomingTop), incomingTop, frontX, surface), vertical: airVertical, offset: 0, color: '#946018'},
    {key: 'inside-down', wave: 1, area: band(entryX, surface, entryX + shift, back), vertical: filmVertical, offset: (airVertical - filmVertical) * surface, color: '#75439a'},
    {key: 'inside-up', wave: 1, area: band(entryX + shift, back, exitX, surface), vertical: -filmVertical, offset: filmVertical * (2 * back - surface) + airVertical * surface, color: '#75439a'},
    {key: 'surface', wave: 2, area: band(frontX, surface, depart(frontX, top), top), vertical: -airVertical, offset: 2 * airVertical * surface, color: '#19748a'},
    {key: 'back', wave: 1, area: band(exitX, surface, depart(exitX, top), top), vertical: -airVertical, offset: 2 * airVertical * surface + filmDelay, color: '#75439a'},
  ];

  const boundaryLabels = [
    {label: '屈折して膜に入る', wave: 1, x: 14, y: 62, pointX: entryX, pointY: surface},
    {label: '表で反射', wave: 2, x: 14, y: 117, pointX: frontX, pointY: surface},
    {label: '裏で反射', wave: 1, x: 14, y: back + 16, pointX: entryX + shift, pointY: back},
    {label: '屈折して空気へ', wave: 1, x: 214, y: 91, pointX: exitX, pointY: surface},
  ];

  const focusColor = 'var(--thin-film-highlight)';
  const overlapColor = constructive ? focusColor : destructive ? 'var(--thin-film-destructive)' : '#75439a';
  const focusStartY = incomingTop + 4;
  const focusStartDistance = horizontal * approach(focusedWave === 2 ? frontX : entryX, focusStartY)
    + airVertical * focusStartY;
  const highlightedCrest = Math.ceil(focusStartDistance / wavelength);

  const trackedDistance = (highlightedCrest + phase) * wavelength;
  const entryDistance = horizontal * entryX + airVertical * surface;
  const backDistance = entryDistance + horizontal * shift + filmVertical * thickness;
  const exitDistance = horizontal * exitX + airVertical * surface + filmDelay;
  const frontDistance = horizontal * frontX + airVertical * surface;
  const insideFilm = focusedWave === 1 && trackedDistance >= entryDistance && trackedDistance <= exitDistance;
  const mutedColor = '#7a858a';
  const boundaryDistances = [entryDistance, frontDistance, backDistance, exitDistance];

  const finalReflectionDistance = focusedWave === 1 ? exitDistance : frontDistance;
  const outgoingDistance = (surface - top) / airVertical;
  const travelCycles = (finalReflectionDistance + outgoingDistance) / wavelength - highlightedCrest;
  const repeatCycles = focusedWave ? Math.ceil(travelCycles + 0.5) : 1;

  useEffect(() => {
    if (!playing) return;
    let frame;
    let previous;
    function animate(now) {
      if (previous !== undefined) {
        const elapsed = Math.min(now - previous, 50);
        setPhase(value => (value + elapsed / 1134) % repeatCycles);
      }
      previous = now;
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing, repeatCycles]);

  return <figure className="interference-lab thin-film-wave-lab seeing-flower">
    <div className="thin-film-controls">
      <label>入射角 <strong>{angle}°</strong>
        <input type="range" min="30" max="60" step="1" value={angle}
          onChange={event => setAngle(Number(event.target.value))}/>
      </label>
    </div>
    <div className="thin-film-toolbar">
      <button type="button" className="thin-film-playback" onClick={() => setPlaying(value => !value)}>
        {playing ? '一時停止' : '再生'}
      </button>
      <div className="thin-film-focus" role="group" aria-label="注目する入射波">
        <button type="button" aria-pressed={!focusedWave}
          onClick={() => {
            setPhase(0);
            setFocusedWave(null);
          }}>
          全体に戻る
        </button>
        {[1, 2].map(wave => <button key={wave} type="button"
          aria-pressed={focusedWave === wave}
          onClick={() => {
            setPhase(0);
            setFocusedWave(current => current === wave ? null : wave);
          }}>
          入射波{wave}を追う
        </button>)}
      </div>
    </div>
    {focusedWave && <p className="thin-film-focus-description">
      {focusedWave === 1 ? '入射波1は膜に入り、裏で反射してから空気に戻る。' : '入射波2は膜の表で反射し、空気中を進む。'}
    </p>}
    <svg viewBox={`0 0 338 ${diagramHeight}`} width="100%" role="img"
      aria-label="同じ入射波の二つの経路。表面と裏面から戻る光は平行に進み、隣り合う波面は目の手前で重なる。">
      <defs>{bands.map(({key, area}) => <clipPath key={key} id={`${id}-${key}`}>
        <path d={bandPath(area)}/>
      </clipPath>)}</defs>
      <rect width="338" height={diagramHeight} rx="8" fill="#f1f7f8"/>
      <rect y={surface} width="338" height={back - surface} fill="#cfe7ee"/>
      <path d={`M0 ${surface}H338 M0 ${back}H338`} stroke="#52798b" strokeWidth="1.5"/>
      {bands.map(({key, area, color}) => <path key={key} d={bandPath(area)} fill={color} opacity=".1"/>)}
      <path d={bandPath(band(overlapX, surface, eyeX, top, beamWidth - (exitX - frontX)))}
        fill={overlapColor} opacity={constructive || destructive ? .28 : .12}/>
      {bands.map(({key, wave, area, vertical, offset, color}) => {
        const cornerOrders = area.map(([x, y]) => (horizontal * x + vertical * y + offset) / wavelength - phase);
        const first = Math.floor(Math.min(...cornerOrders));
        const last = Math.ceil(Math.max(...cornerOrders));
        return <g key={key} clipPath={`url(#${id}-${key})`} strokeWidth="0.9" strokeLinecap="round">
          {Array.from({length: last - first + 1}, (_, position) => {
            const order = first + position;
            const distance = (order + phase) * wavelength - offset;
            const highlighted = wave === focusedWave && order === highlightedCrest;
            return <line key={order} stroke={highlighted ? focusColor : color}
              strokeWidth={highlighted ? 2.4 : undefined}
              x1={distance / horizontal} y1="0"
              x2={(distance - vertical * diagramHeight) / horizontal} y2={diagramHeight}/>;
          })}
        </g>;
      })}
      <g fill="none" strokeWidth="1.4" strokeDasharray="4 4" opacity=".7">
        <path d={`M${approach(entryX, incomingTop)} ${incomingTop}L${entryX} ${surface} M${approach(frontX, incomingTop)} ${incomingTop}L${frontX} ${surface}`} stroke="#946018"/>
        <path d={`M${frontX} ${surface}L${depart(frontX, top)} ${top}`} stroke="#19748a"/>
        <path d={`M${entryX} ${surface}L${entryX + shift} ${back}L${exitX} ${surface}L${depart(exitX, top)} ${top}`} stroke="#75439a"/>
      </g>
      {focusedWave && boundaryLabels.map(({label, wave, x, y, pointX, pointY}, position) => {
        if (wave !== focusedWave) return null;
        const onBoundary = wave === focusedWave
          && Math.abs(trackedDistance - boundaryDistances[position]) <= wavelength * 0.22;
        const labelColor = onBoundary ? focusColor : mutedColor;
        return <g key={label} fill={labelColor}>
          <line x1={pointX < x ? x - 5 : x + label.length * 12} y1={y - 4}
            x2={pointX} y2={pointY} stroke={labelColor} strokeWidth="1.1"/>
          <circle cx={pointX} cy={pointY} r="3.2" stroke="#fff" strokeWidth="1"/>
          <text className="thin-film-diagram-labels" x={x} y={y}>{label}</text>
        </g>;
      })}
      <g fill="#294956" fontSize="14">
        {[{wave: 1, x: entryX, color: '#75439a'}, {wave: 2, x: frontX, color: '#19748a'}]
          .filter(({wave}) => !focusedWave || focusedWave === wave)
          .map(({wave, x, color}) => {
            const startX = approach(x, incomingTop);
            const labelX = Math.max(22, startX);
            return <g key={wave} fill={color}>
              <path d={`M${labelX} ${incomingTop - 12}L${startX} ${incomingTop - 2}`} stroke={color} strokeWidth="0.8"/>
              <text x={labelX} y={incomingTop - 16} textAnchor="middle" fontSize="9" fontWeight="700">入射波{wave}</text>
            </g>;
          })}
        <text x="327" y="19" textAnchor="end" fontSize="12">空気</text>
        <g className="thin-film-diagram-labels">
          {focusedWave !== 2 && <>
          <text x="214" y="125">薄膜 n = {index}</text>
          <text x="214" y="140" fontSize="10" fill={focusedWave ? (insideFilm ? focusColor : mutedColor) : undefined}>
            <tspan x="214">速さ・波長ともに</tspan>
            <tspan x="214" dy="14">空気中の 1/2</tspan>
          </text>
          </>}
        </g>
        {!focusedWave && <text x="327" y={back + 17} textAnchor="end" fontSize="12">空気</text>}
      </g>
      <g fill="#294956" transform={`translate(${eyeX} ${top - 8})`}>
        <path d="M-12 0Q0 -12 12 0Q0 12 -12 0Z" fill="white" stroke="#294956"/>
        <circle r="3.5"/>
      </g>
    </svg>
    <figcaption>
      <p className={constructive ? 'thin-film-constructive' : destructive ? 'thin-film-destructive' : undefined}>
        波長のずれ <strong>約 {phaseMismatch.toFixed(2)} 波長</strong>
        {constructive && <strong> ／ 強め合う</strong>}
        {destructive && <strong> ／ 弱め合う</strong>}
      </p>
      <ol className="thin-film-steps">
        <li>入射波1と2が薄膜に向かう。</li>
        <li>入射波2は表で反射。入射波1は膜内を半分の速さで進み、裏で反射する。</li>
        <li>戻った波の山がそろうと、強め合う。</li>
      </ol>
      <small>この図では、反射による位相の反転を考慮していない。</small>
    </figcaption>
  </figure>;
}

export default function LightLesson({unit, lesson}) {
  const isLightBoundary = unit.id === lightBoundaryLessonId;
  const isLensIntro = unit.id.endsWith('-lesson-24-A');
  const isYoungExperiment = unit.id.endsWith('-lesson-23-A');
  const isYoungDerivation = unit.id.endsWith('-lesson-23-A2');
  const isDiffractionGrating = unit.id.endsWith('-lesson-23-B');
  const isThinFilm = unit.id.endsWith('-lesson-23-C');
  const isSeeing = unit.id === seeingLessonId;
  const isLightSpeed = unit.id === lightSpeedLessonId;
  return <section className="huygens-page interference-page">
    {isYoungDerivation && <section className="huygens-step alternate">
      <Dialogue turns={[
        ['owl','前のページでは、ヤングの実験でできる明線の間隔を調べたな。今回は、その間隔 Δx の式を実際に導いてみよう。まずは、二つのすき間からスクリーンまでの光路を図で見比べるぞ。'],
      ]}/>
      <div className="interference-equation">
        <MathFormula expression={String.raw`\boxed{\Delta x=\frac{\lambda L}{d}}`} display/>
      </div>
    </section>}
    {!isLensIntro && !isYoungExperiment && !isYoungDerivation && !isThinFilm && <section className="huygens-step alternate">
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
        {isThinFilm && index === 0 && <div className="thin-film-examples">
          <figure className="seeing-flower">
            <img src={soapBubble} width="1774" height="887"
              alt="透明なシャボン玉の表面に、青、紫、金色の反射模様が帯になって浮かんでいる。"/>
            <figcaption>シャボン玉の膜</figcaption>
          </figure>
          <figure className="seeing-flower">
            <img src={oilSlick} width="1774" height="887"
              alt="空が映り込む水たまりの一部に薄い油膜が浮かび、青や紫、金色の帯が見える。"/>
            <figcaption>水たまりに浮いた油膜</figcaption>
          </figure>
        </div>}
        {isThinFilm && index === 1 && <div className="thin-film-examples">
          <figure className="seeing-flower">
            <svg viewBox="0 0 260 108" role="img" aria-label="膜の中では波面の間隔が狭くなる">
              <rect width="260" height="108" rx="10" fill="#f1f7f8"/>
              <path d="M130 0h120q10 0 10 10v88q0 10-10 10H130Z" fill="#cfe7ee"/>
              <path d="M130 12v84" stroke="#52798b" strokeDasharray="3 3"/>
              <path d="M29 42v35m34-35v35m34-35v35" stroke="#946018" strokeWidth="3"/>
              <path d="M147 42v35m17-35v35m17-35v35m17-35v35m17-35v35m17-35v35" stroke="#19748a" strokeWidth="3"/>
              <g textAnchor="middle" fontSize="14" fill="#294956">
                <text x="65" y="27">空気</text><text x="195" y="27">薄膜</text>
                <text x="65" y="96">速い</text><text x="195" y="96">遅い</text>
              </g>
            </svg>
            <figcaption><strong>① 膜に入ると速さが変わる</strong></figcaption>
          </figure>
          <figure className="seeing-flower">
            <svg viewBox="0 0 260 108" role="img" aria-label="反射で山が山のまま戻る場合と谷になって戻る場合">
              <rect width="260" height="108" rx="10" fill="#f1f7f8"/>
              <path d="M18 37h224m-224 44h224" stroke="#9ab3bd" strokeDasharray="3 3"/>
              <path d="M28 37h13q18-31 36 0h13m-62 44h13q18-31 36 0h13" fill="none" stroke="#946018" strokeWidth="3"/>
              <path d="M155 37h13q18-31 36 0h13" fill="none" stroke="#19748a" strokeWidth="3"/>
              <path d="M155 81h13q18 31 36 0h13" fill="none" stroke="#75439a" strokeWidth="3"/>
              <g textAnchor="middle" fontSize="12" fill="#294956">
                <text x="124" y="33">→</text><text x="124" y="77">→</text>
                <text x="225" y="23">山のまま</text><text x="225" y="66">谷に反転</text>
              </g>
            </svg>
            <figcaption><strong>② 反射で位相が変わることがある</strong></figcaption>
          </figure>
        </div>}
        {isYoungDerivation && index === 0 && <YoungRightTriangles/>}
        {isDiffractionGrating && index === 0 && <figure className="seeing-flower">
          <img src={gratingSlide} width="1774" height="887" loading="lazy"
            alt="黒い四角い枠に透明なフィルムをはめた透過型回折格子。右の拡大図には、等間隔に並ぶ細い平行な溝が描かれている。"/>
          <figcaption>透過型回折格子の一例。黒い枠の中央に透明なフィルムがあり、その表面には肉眼では見分けにくい細い溝が等間隔に並ぶ。右は溝を拡大したイメージ。</figcaption>
        </figure>}
        {isDiffractionGrating && index === 0 && <figure className="seeing-flower">
          <img src={gratingLaser} width="1774" height="887" loading="lazy"
            alt="左の赤色レーザーポインターを中央の回折格子に向けると、右の白いスクリーンに赤い点が横一列に映る。"/>
          <figcaption>赤いレーザー光を回折格子に当てると、光が強め合う方向の先に明るい点が映る。正面が0次、その左右に1次、2次の点が並ぶ。</figcaption>
        </figure>}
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
          ...(isThinFilm && index === 0 ? [
            ['owl', lesson.intro],
            ['ryota', '油まで虹色になるの？ どっちも透明っぽいのに。'],
            ['owl', 'この虹色のもとは、油そのものの色じゃなくて太陽の光だ。プリズムに白い光を通すと、いろんな色が見えたのを覚えてるか？'],
            ['ryota', 'ああ、白い光の中に虹の色が入ってたやつね。油でも同じことが起きるの？'],
            ['owl', 'もとが白い光なのは同じだ。油膜では、表と裏で反射した光が重なって、ある色が強く見えるんだ。'],
            ['ryota', 'じゃあ、見る角度を変えると色も変わるの？'],
            ['owl', 'そう。角度が変わると、目に届く光のうち強め合う色も変わるんだ。'],
            ['ryota', 'うわ、全部の色をいっぺんに考えるの？　難しそう。'],
          ] : []),
          ...(owl ? [['owl', owl]] : []),
          ['ryota', ryota], ['owl', reply],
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
        {isDiffractionGrating && title === '隣り合うすき間の光路差' && <GratingPathDiagram/>}
        {isThinFilm && index === 0 && <ThinFilmReflectionDiagram/>}
        {isDiffractionGrating && title === '白色光を通すと、虹色に分かれる' &&
          <div className="interference-equation">
            <MathFormula expression={String.raw`d\sin\theta=m\lambda\quad\Longrightarrow\quad\sin\theta=\frac{m\lambda}{d}`} display/>
          </div>}
        {isThinFilm && title === '波での反射' && <>
          <figure className="seeing-flower optical-path-figure">
            <div className="seeing-flower-labels">
              <strong>固定端：壁に結んだひも</strong>
              <strong>自由端：棒に沿って動く輪</strong>
            </div>
            <img src={ropeEnds} width="1536" height="1024" loading="lazy"
              alt="左はひもの端を壁の金具に結び、右はひもの端を縦の棒に沿って上下に動く輪に結んでいる。"/>
            <figcaption>壁の金具は動かず、棒に通した輪はひもに引かれて上下できる。</figcaption>
          </figure>
          <WaveEndReflectionLab/>
        </>}
        {isThinFilm && title === '斜めに入った光の光路差' && <ThinFilmObliquePathDiagram/>}
        {followUp && (isYoungDerivation && title === '平方根を近似する' ? <>
          <Dialogue turns={followUp.slice(0, 2)}/>
          <div className="interference-equation">
            <MathFormula expression={String.raw`\boxed{(1+\alpha)^n\simeq 1+n\alpha}\quad (|\alpha|\ll 1)`} display/>
          </div>
          <Dialogue turns={followUp.slice(2, 5)}/>
          <div className="interference-equation">
            <MathFormula expression={String.raw`\sqrt{1+\alpha}=(1+\alpha)^{1/2}\simeq 1+\frac{\alpha}{2}`} display/>
          </div>
          <Dialogue turns={followUp.slice(5, 7)}/>
          <dl className="interference-equation fizeau-derivation">
            <div><dt>平方根の中で L² をくくり、L を外に出す</dt>
              <dd><MathFormula expression={String.raw`\begin{aligned}
                \ell_1&=\sqrt{L^2+\left(x-\frac{d}{2}\right)^2}\\
                &=\sqrt{L^2\left\{1+\frac{\left(x-\frac{d}{2}\right)^2}{L^2}\right\}}\\
                &=L\sqrt{1+\frac{\left(x-\frac{d}{2}\right)^2}{L^2}}
              \end{aligned}`} display/></dd></div>
            <div><dt>ルートの中で 1 に足している量を α と置く</dt>
              <dd><MathFormula expression={String.raw`\alpha=\frac{\left(x-\frac{d}{2}\right)^2}{L^2} \quad\Longrightarrow\quad\ell_1=L\sqrt{1+\alpha}`} display/></dd></div>
            <div><dt>α を求める。長さの単位は mm にそろえる</dt>
              <dd><MathFormula expression={String.raw`\alpha=\left(\frac{x-\frac{d}{2}}{L}\right)^2=\left(\frac{4.8}{1000}\right)^2=2.304\times10^{-5}`} display/></dd></div>
            <div><dt>【平方根を計算した場合】</dt>
              <dd><MathFormula expression={String.raw`\ell_1=L\sqrt{1+\alpha}\approx 1.000011519934\,\mathrm{m}`} display/></dd></div>
            <div><dt>【近似で計算した場合】</dt>
              <dd><MathFormula expression={String.raw`\ell_1\simeq L\left(1+\frac{\alpha}{2}\right)=1.000011520000\,\mathrm{m}`} display/></dd></div>
            <div><dt>計算値と近似値の差</dt>
              <dd><MathFormula expression={String.raw`\text{差}\approx 6.6\times10^{-11}\,\mathrm{m}`} display/></dd></div>
          </dl>
          <Dialogue turns={followUp.slice(7)}/>
        </> : isYoungExperiment && title === '二重スリットで位相をそろえ、干渉縞を作る' ? <>
          <Dialogue turns={followUp.slice(0, 4)}/>
          <YoungSlitSetupDiagram/>
          <Dialogue turns={followUp.slice(4)}/>
        </> : isLensIntro && title === '凸レンズでスクリーンに映せる実像' ? <>
          <Dialogue turns={followUp.slice(0, 2)}/>
          <figure className="seeing-flower">
          <img src={classroomProjection} width="1536" height="1024" loading="lazy"
            alt="暗い教室で、窓の外の赤い屋根の建物が虫眼鏡を通して白い紙に上下逆さに映る。"/>
          <figcaption>白い紙をスクリーンにした実験。窓の外の赤い屋根が、紙の上では下を向いている。</figcaption>
        </figure>
          <Dialogue turns={followUp.slice(2)}/>
        </> : isThinFilm && title === '薄膜の干渉で見る二つのポイント' ? <>
          <Dialogue turns={followUp.slice(0, -2)}/>
          <ThinFilmReflectionPoints/>
          <Dialogue turns={followUp.slice(-2)}/>
        </> : isThinFilm && title === '道のりの差から、光路差へ' ? <>
          <OpticalMediumWaveLab/>
          <Dialogue turns={followUp.slice(0, 6)}/>
          <h4>光路長とは何か</h4>
          <Dialogue turns={followUp.slice(6, 8)}/>
          <OpticalPathWaveDiagram/>
          <Dialogue turns={followUp.slice(8, 10)}/>
          <div className="interference-equation">
            <MathFormula expression={String.raw`\text{波の数}=\frac{\text{距離}}{\text{波長}},\qquad
              \underbrace{\frac{L}{\lambda/n}}_{\text{媒質中}}=\underbrace{\frac{nL}{\lambda}}_{\text{真空中に換算}}`} display/>
            <MathFormula expression={String.raw`\boxed{\text{光路長}=nL}`} display/>
          </div>
          <h4>薄膜を往復するときの光路差</h4>
          <ThinFilmReflectionPoints/>
          <dl className="interference-equation fizeau-derivation">
            <div>
              <dt>① 距離の差を求める。光1は膜の中を往復する</dt>
              <dd><MathFormula expression={String.raw`\text{距離の差}=L+L=2L`} display/></dd>
            </div>
            <div>
              <dt>② 屈折率を掛けて、真空中の距離に換算する</dt>
              <dd><MathFormula expression={String.raw`\text{光路差}=n(2L)=2nL`} display/></dd>
            </div>
          </dl>
        </> : isThinFilm && title === '波での反射' ? <>
          <Dialogue turns={followUp.slice(0, 8)}/>
          <h4>屈折率の大小で反射のしかたが変わる</h4>
          <ThinFilmReflectionPhaseDiagram/>
          <aside className="thin-film-phase-points" aria-label="反射での位相変化のポイント">
            <strong>ポイント</strong>
            <dl>
              <div><dt>自由端反射に相当</dt><dd>位相は変わらない</dd></div>
              <div><dt>固定端反射に相当</dt><dd>位相が半周期（π rad）ずれる</dd></div>
            </dl>
            <p>二つの光を比べるときは、<strong>固定端反射の回数の差</strong>を見る。片方に1回増えるごとに、強め合う条件と弱め合う条件が入れ替わる。回数の差が奇数なら逆になり、偶数なら元の条件に戻る。</p>
          </aside>
          <Dialogue turns={followUp.slice(8, 12)}/>
          <ThinFilmReflectionPoints answerTurns={followUp.slice(12)}/>
        </> : isThinFilm && title === '斜めに入った光の光路差' ? <>
          <Dialogue turns={followUp.slice(0, 6)}/>
          <h4>裏面で折り開くと、残った経路が一直線になる</h4>
          <ThinFilmObliquePathDiagram unfolded/>
          <Dialogue turns={followUp.slice(6)}/>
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
        {isYoungExperiment && title === 'ヤングは細い紙片の影を調べた' && <>
          <figure className="seeing-flower">
            <img src={youngExperiment} width="1774" height="887" loading="lazy"
              alt="暗室で、小穴から入った日光を鏡で細い紙片に向け、その影を観察するヤングの再現イラスト。"/>
            <figcaption>ヤングが報告した紙片の実験のイメージ。小穴から取り込んだ日光を鏡で細い紙片に向け、その影を観察した。</figcaption>
          </figure>
          <figure className="seeing-flower">
            <img src={youngCardDiffraction} width="1774" height="887" loading="lazy"
              alt="左から来た光が黒い紙片の両端で回折し、青緑と橙の波面が紙片の背後の灰色の領域で重なって、右端のスクリーンに縞が現れる模式図。"/>
            <figcaption>紙片を上から見た模式図。点線の間は、光が直進するだけなら影になる範囲。両端で回折した光の波面を青緑と橙で描き分けた。二つの光がこの範囲に広がって重なり、スクリーンに明暗の縞ができる。</figcaption>
          </figure>
          <figure className="seeing-flower">
            <img src={youngCardControl} width="1210" height="902" loading="lazy"
              alt="左は紙片の両側から光を通すと影に干渉縞が現れる。右は一方を別の紙で遮ると影の内部の縞が消える。"/>
            <figcaption>二つの条件を比べる。変えたのは、紙片の片側を通る光を遮ったこと。</figcaption>
          </figure>
          <Dialogue turns={[
            ['owl','左の図では、紙片の両端を回り込んだ光が影の中で重なる。スクリーンには明るいところと暗いところが交互に並ぶぞ。'],
            ['ryota','右の図は、別の紙で片側の光だけを遮ったんだね。もう片側の光は影の中まで届いてる。'],
            ['owl','そのとおり。同じスクリーンで比べると、両側の光を通したときに見えた影の中の縞が、片側を遮ると消えた。二つの光が重なることで、あの縞ができていたんだ。'],
            ['owl','ヤングはこの結果を1803年11月24日に王立協会で報告し、翌年に論文として発表した。'],
            ['ryota','絵だとよく見えるけど、本物の縞もこんなにはっきり見えたの？'],
            ['owl','ヤングの記録では、影の中の縞は外側の縞より細かく、見る距離によって本数も変わった。しかも日光にはいろんな波長が混ざっていて、色ごとに縞の位置が少し違うんだ。'],
            ['ryota','じゃあ、一色だけにすれば、縞の間隔も測りやすそうだね。'],
            ['owl','そうだ。単色光なら一色の明暗を追える。二重スリットを使うと、二つのすき間の間隔やスクリーンまでの距離も決められるから、縞がどう変わるか比べやすいぞ。'],
            ['ryota','そこまで確かめたなら、当時の人もすぐ納得した？'],
            ['owl','ニュートンの粒子説の影響はまだ強かった。評論家のヘンリー・ブルームはヤングの研究を激しく批判し、ヤングは1804年に反論を出した。波動説が広く認められるのは、さらに後のことだ。'],
          ]}/>
        </>}
        {isYoungExperiment && title === '二重スリットで位相をそろえ、干渉縞を作る' && <>
          <YoungExperimentDiagram/>
          <figure className="seeing-flower">
            <img src={youngFringes} width="1774" height="887" loading="lazy"
              alt="スクリーン上で赤い明線と暗いすき間が交互に並び、中央から外側に向かって明線が弱くなる。"/>
            <figcaption>赤い単色光を使った二重スリットの干渉縞のイメージ。強め合う明線と弱め合う暗線が交互に並ぶ。</figcaption>
          </figure>
        </>}
        {isYoungExperiment && title === '干渉縞の間隔を変えてみる' && <YoungFringeSpacingLab formula={formula}/>}
        {isYoungDerivation && title === '隣り合う明線の間隔を求める' && <YoungFringeIntervalDiagram/>}
        {isThinFilm && title === '二つのずれを合わせると、いつ強め合う？' && <ThinFilmReflectionPoints/>}
        {formula && !(isYoungExperiment && title === '干渉縞の間隔を変えてみる') && !(isLightBoundary && title === '光は境界で曲がる') && (Array.isArray(formula) ?
          <dl className="interference-equation fizeau-derivation">
            {formula.map(([label, expression]) => <div key={label}>
              <dt>{label}</dt>
              <dd>{expression && <MathFormula expression={expression} display/>}</dd>
            </div>)}
          </dl> : <div className="interference-equation"><MathFormula expression={formula} display/></div>)}
        {isThinFilm && title === '油膜はなぜ虹色に見える？' && <OilFilmColorLab/>}
        {isDiffractionGrating && title === 'すき間が多いと明線が鋭くなる' && <GratingAngleLab/>}
        {isDiffractionGrating && title === '白色光を通すと、虹色に分かれる' &&
          <figure className="seeing-flower">
            <img src={gratingSpectrum} width="1774" height="887" loading="lazy"
              alt="中央に白い0次の光があり、その左右では青紫から赤までが切れ目なくつながる。"/>
            <figcaption>回折格子で白色光を分けたイメージ。中央は白い0次の光。その左右には1次（<MathFormula expression="m=1"/>）の連続スペクトルが現れ、中央寄りの青紫から外側の赤まで色が滑らかにつながっている。</figcaption>
          </figure>}
        {isYoungDerivation && title === '隣り合う明線の間隔を求める' && <Dialogue turns={[
          ['owl','これで縞の間隔 Δx が求まったな。明線を見つける考え方はシンプルだが、そこまでの計算はちょっと面倒だったな。'],
          ['ryota','ちょっと？ すごい難しかったですけど。'],
          ['owl','近似は慣れないうちは難しく感じるもんだ。何が小さいかを見つけて、どこまで残せばいいかを数字で確かめる。さっきやったのは、その練習だぞ。'],
        ]}/>}
      </section>
    )}
    {isYoungExperiment && <YoungPathDifferenceDerivation/>}
    {lesson.question && !endsWithLessonContent(unit.id) && <section className="huygens-step">
      <h3>確かめよう</h3>
      <Dialogue turns={[[ 'owl', lesson.question ]]}/>
      <details>
        <summary>フクロウの解説を見る</summary>
        <p>{lesson.answer}</p>
      </details>
    </section>}
  </section>;
}
