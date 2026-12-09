import {ScreenImagePreview} from './PinholeCameraLab';
import React, {useId, useState} from 'react';
import './light-lens.css';

const centerX = 270;
const axis = 146;
const focalLength = 72;
const projectionFocalCm = 16;
const objectHeight = -33;
const distances = [
  {ratio: .5, label: '焦点より内側'},
  {ratio: 1, label: '焦点の位置'},
  {ratio: 1.5, label: '焦点より外側'},
  {ratio: 2, label: '焦点距離の2倍'},
  {ratio: 3, label: '焦点距離の3倍'},
];

function LensArrow({x, height, color, dashed = false}) {
  const tip = axis + height;
  const headOffset = height < 0 ? 8 : -8;
  return <g stroke={color} strokeWidth="2.5" fill="none" strokeDasharray={dashed ? '4 3' : undefined}>
    <path d={'M' + x + ' ' + axis + 'V' + tip + 'm-5 ' + headOffset + 'l5 ' + -headOffset + ' 5 ' + headOffset}/>
  </g>;
}

function traceLens(focal, a, drawingImage) {
  const objectX = centerX - a;
  if (!drawingImage) {
    return {
      objectX, image: null,
      rays: [-31, -16, 0, 16, 31].map(height => ({
        height, sourceY: height, slope: -height / focal, color: '#19748a',
      })),
    };
  }

  const imageDistance = a === focal ? null : focal * a / (a - focal);
  const image = imageDistance === null ? null : {x: centerX + imageDistance, height: -imageDistance / a * objectHeight};
  const rays = [
    {height: objectHeight, sourceY: objectHeight, slope: -objectHeight / focal, color: '#19748a'},
    {height: 0, sourceY: objectHeight, slope: -objectHeight / a, color: '#a24530'},
  ];
  if (image && Math.abs(image.height) < 86) rays.push({height: image.height, sourceY: objectHeight, slope: 0, color: '#765293'});
  return {objectX, image, rays};
}

export default function LightLensLab({initialConvex = true, initialRatio = 2, projection = false, concaveOnly = false} = {}) {
  const [convex, setConvex] = useState(initialConvex);
  const [drawingImage, setDrawingImage] = useState(true);
  const [ratio, setRatio] = useState(initialRatio);
  const [objectCm, setObjectCm] = useState(24);
  const [screenCm, setScreenCm] = useState(48);
  const [showBundle, setShowBundle] = useState(false);
  const bundleClipId = useId();
  const beamGradientId = useId();
  const scale = 4;
  const diagramWidth = projection ? 640 : 540;
  const rayLimitX = diagramWidth - 28;
  const focal = projection ? projectionFocalCm * scale : convex ? focalLength : -focalLength;
  const a = projection ? objectCm * scale : ratio * focalLength;
  const {objectX, image, rays} = traceLens(focal, a, drawingImage);
  const virtual = image && image.x < centerX;
  const hasRealImage = projection && image !== null && !virtual;
  const imageCm = hasRealImage ? (image.x - centerX) / scale : 0;
  const screenX = centerX + screenCm * scale;
  const focused = hasRealImage && Math.abs(screenCm - imageCm) < .06;
  const blur = Math.min(11, 36 * Math.abs(1 - screenCm / (imageCm || 1)));
  const magnification = hasRealImage ? imageCm / objectCm : 0;
  const aperture = 88;
  const sourceY = axis + objectHeight;
  const bundle = [-aperture, aperture].map(height => {
    const slope = (height - objectHeight) / a - height / focal;
    return {height, screenY: axis + height + (screenX - centerX) * slope};
  });
  const bypassRays = Array.from({length: 29}, (_, index) => (index - 14) * Math.PI / 30)
    .filter(angle => Math.abs(objectHeight + a * Math.tan(angle)) > aperture);
  const diagramStatus = drawingImage
    ? image ? (concaveOnly ? 'レンズを出た光は右側で広がり、実像はできない。破線が交わる物体側に、小さな正立の虚像が見える。' : virtual ? 'レンズを出た光を破線で逆にたどると、虚像の位置から光が広がってくるように見える。'
      : '光線が実際に交わるところに、上下が逆の実像ができる。')
      : '物体が焦点にあると、通過後の光線は平行になる。有限の距離には像ができない。'
    : convex ? '平行光は、レンズを通ったあと右側の焦点に集まる。'
      : '平行光はレンズを通って広がる。出ていく光線を逆向きに延長すると、左側の焦点で交わる。';

  return <section className="interference-lab lens-ray-lab">
    <h4>{projection ? 'シミュレーション：ピントが合う位置と倍率を調べる' : 'シミュレーション：レンズを通る光を作図する'}</h4>
    {projection ? <div className="lens-controls">
      <span>（凸レンズの焦点距離 <strong>{projectionFocalCm} cm）</strong></span>
      <label>物体からレンズまで <strong>{objectCm} cm</strong>{' '}
        <input type="range" min="4" max="45" value={objectCm} onChange={event => setObjectCm(Number(event.target.value))}/>
      </label>
      <label>スクリーンの位置 <strong>{screenCm.toFixed(1)} cm</strong>{' '}
        <input type="range" min="5" max="80" step=".1" value={screenCm}
          onChange={event => setScreenCm(Number(event.target.value))}/>
      </label>
      <button type="button" className="secondary" disabled={!hasRealImage || imageCm > 80} onClick={() => setScreenCm(Math.round(imageCm * 10) / 10)}>ピントを合わせる</button>
      <fieldset>
        <legend>光の表示</legend>
        <div className="wave-lab-controls">
          <button type="button" aria-pressed={!showBundle} onClick={() => setShowBundle(false)}>代表光線</button>
          <button type="button" aria-pressed={showBundle} onClick={() => setShowBundle(true)}>光の束</button>
        </div>
      </fieldset>
    </div> : <div className="lens-controls">
      {concaveOnly ? <label className="lens-object-position">
        <span>物体の位置</span>
        <input type="range" aria-label="物体の位置" min=".45" max="3" step=".05" value={ratio}
          onChange={event => setRatio(Number(event.target.value))}/>
        <strong>{ratio < 1 ? '焦点よりレンズに近い' : ratio === 1 ? '焦点と同じ位置' : '焦点よりレンズから遠い'}</strong>
      </label> : <>
      <fieldset>
        <legend>レンズの形</legend>
        <div className="wave-lab-controls">
          <button type="button" aria-pressed={convex} onClick={() => setConvex(true)}>凸レンズ</button>
          <button type="button" aria-pressed={!convex} onClick={() => setConvex(false)}>凹レンズ</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>調べる光</legend>
        <div className="wave-lab-controls">
          <button type="button" aria-pressed={!drawingImage} onClick={() => setDrawingImage(false)}>平行光</button>
          <button type="button" aria-pressed={drawingImage} onClick={() => setDrawingImage(true)}>物体の先端からの光</button>
        </div>
      </fieldset>
      {drawingImage && <label>物体の位置{' '}
        <select value={ratio} onChange={event => setRatio(Number(event.target.value))}>
          {distances.map(({ratio: value, label}) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>}
      </>}
    </div>}
    <svg viewBox={'0 0 ' + diagramWidth + ' 286'} width="100%" role="img" aria-label={diagramStatus}>
      <defs>
        <clipPath id={bundleClipId}><rect x="6" y="6" width={diagramWidth - 12} height="274" rx="12"/></clipPath>
        <linearGradient id={beamGradientId} gradientUnits="userSpaceOnUse" x1={objectX} x2={screenX} y1={sourceY} y2={sourceY}>
          <stop stopColor="#ffcf5e" stopOpacity=".58"/>
          <stop offset="1" stopColor="#ffc54b" stopOpacity=".3"/>
        </linearGradient>
      </defs>
      <rect x="6" y="6" width={diagramWidth - 12} height="274" rx="12" fill="#eef5f8"/>
      <path d={'M14 146H' + (diagramWidth - 14)} stroke="#7894a3" strokeDasharray="4 4"/>
      <text x={diagramWidth - 26} y="137" textAnchor="end" fontSize="13" fill="#294956">光軸</text>
      <path d={convex ? 'M270 58Q303 146 270 234Q237 146 270 58Z'
        : 'M247 58H293Q265 146 293 234H247Q275 146 247 58Z'}
        fill="#b7dbeb" stroke="#447c92" strokeWidth="2"/>
      <text x={centerX} y="43" textAnchor="middle" fontSize="15" fill="#294956">{convex ? '凸レンズ' : '凹レンズ'}</text>
      {projection && <g>
        <rect x={screenX - 5} y="43" width="10" height="220" rx="2" fill="#fff" stroke="#7894a3" strokeWidth="2"/>
        <text x={screenX} y="46" textAnchor="middle" fontSize="13" fill="#294956">スクリーン</text>
      </g>}
      {projection && showBundle && <g clipPath={'url(#' + bundleClipId + ')'} fill={'url(#' + beamGradientId + ')'}>
        {bypassRays.map(angle => <line key={angle} x1={objectX} y1={sourceY}
          x2={diagramWidth} y2={sourceY + (diagramWidth - objectX) * Math.tan(angle)}
          stroke="#bc8322" strokeOpacity=".3" strokeWidth="1.2"/>)}
        {bundle.map(({height}) => {
          const edgeY = height < 0 ? 6 : 280;
          const edgeX = objectX + (edgeY - sourceY) * a / (height - objectHeight);
          return <polygon key={height} points={[[objectX, sourceY], [objectX, edgeY], [edgeX, edgeY]].join(' ')}
            fill="#ffd675" opacity=".16"/>;
        })}
        <polygon points={[[objectX, axis + objectHeight], ...bundle.map(ray => [centerX, axis + ray.height])].join(' ')}/>
        {hasRealImage && image.x < screenX ? <>
          <polygon points={[...bundle.map(ray => [centerX, axis + ray.height]), [image.x, axis + image.height]].join(' ')}/>
          <polygon points={[[image.x, axis + image.height], ...bundle.map(ray => [screenX, ray.screenY])].join(' ')}/>
        </> : <polygon points={[
          ...bundle.map(ray => [centerX, axis + ray.height]),
          ...[...bundle].reverse().map(ray => [screenX, ray.screenY]),
        ].join(' ')}/>}
        {virtual && bundle.map(({height, screenY}) => <g key={height} fill="none" strokeWidth="1.5">
          <line x1={image.x} y1={axis + image.height} x2={centerX} y2={axis + height}
            stroke="#936020" strokeDasharray="5 4"/>
          <line x1={centerX} y1={axis + height} x2={screenX} y2={screenY} stroke="#bc8322"/>
        </g>)}
      </g>}
      {(!projection || !showBundle) && rays.map(({height, sourceY, slope, color}) => {
        const frameEndX = slope > 0 ? Math.min(rayLimitX, centerX + (267 - axis - height) / slope)
          : slope < 0 ? Math.min(rayLimitX, centerX + (21 - axis - height) / slope) : rayLimitX;
        const endX = projection ? Math.min(screenX, frameEndX) : frameEndX;
        const fromX = drawingImage ? objectX : 28;
        const extension = virtual ? image.x : !drawingImage && !convex ? centerX + focal : null;
        return <g key={height} fill="none" stroke={color} strokeWidth="2">
          <path d={'M' + fromX + ' ' + (axis + sourceY) + 'L' + centerX + ' ' + (axis + height)
            + 'L' + endX + ' ' + (axis + height + (endX - centerX) * slope)}/>
          {extension !== null && <line x1={centerX} y1={axis + height} x2={extension}
            y2={axis + height + (extension - centerX) * slope} strokeDasharray="5 4"/>}
        </g>;
      })}
      {[-1, 1].map(sign => <g key={sign}>
        <circle cx={centerX + sign * Math.abs(focal)} cy={axis} r="3.5" fill="#294956"/>
        <text x={centerX + sign * Math.abs(focal)} y={axis + 20} textAnchor="middle" fontSize="13" fill="#294956">焦点</text>
      </g>)}
      {drawingImage && <>
        <LensArrow x={objectX} height={objectHeight} color="#294956"/>
        <text x={objectX} y={axis - 43} textAnchor="middle" fontSize="13" fill="#294956">物体</text>
        {image && image.x >= 26 && image.x <= rayLimitX - 4 && Math.abs(image.height) <= 120 && (!projection || virtual || focused) && <>
          <LensArrow x={image.x} height={image.height} color="#536179" dashed={virtual}/>
          <text x={image.x} y={axis + image.height + (virtual ? -10 : 17)} textAnchor="middle"
            fontSize="13" fill="#294956">{virtual ? '虚像' : '実像'}</text>
        </>}
      </>}
    </svg>
    {projection ? <div className="lens-projection-result">
      {hasRealImage ? <ScreenImagePreview blur={blur.toFixed(2) + 'px'}
        label={focused ? 'スクリーンに映る鮮明な倒立像' : 'スクリーンに映る、ピントのずれた倒立像'}/>
        : <figure className="pinhole-preview">
          <figcaption>スクリーンに映る像</figcaption>
          <div className="lens-preview-no-focus">スクリーンには結像しない</div>
        </figure>}
      <div role="status">
        {hasRealImage ? <>
          <p>ピントが合う位置 <strong>レンズから {imageCm.toFixed(1)} cm</strong></p>
          <p>像の倍率 <strong>{magnification.toFixed(2)} 倍（倒立）</strong></p>
          <p className={focused ? "lens-focus-good" : "lens-focus-missed"}>{focused ? 'ピントが合っている。' : imageCm > 80 ? '結像位置がスクリーンの可動範囲より奥にある。' : 'スクリーンが結像位置からずれ、像がぼやけている。'}</p>
        </> : <p className="lens-focus-missed">{diagramStatus}</p>}
      </div>
    </div> : <>
      <p role="status" className={concaveOnly ? "lens-focus-missed" : undefined}>
        {concaveOnly ? 'どこにも実像はできない。その代わり、物体と凹レンズの間に虚像が見える。' : diagramStatus}
      </p>
    </>}
  </section>;
}
