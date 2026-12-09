import React, {useState} from 'react';
import {ArrowRight, Eye, Lightbulb, Square} from 'lucide-react';
import flowerComparison from './assets/waves/flower-human-and-ultraviolet.png';
import './light-seeing.css';

const lighting = {
  white: {name: '白色光', color: '#fff4ca', paper: '#f5f2e9', red: '#d1413f',
    result: '白い紙は幅広い色を反射し、赤いカードは主に赤い光を反射する。'},
  red: {name: '赤い光', color: '#ed6662', paper: '#e65d59', red: '#d1413f',
    result: 'どちらも赤い光を反射するので、両方とも赤く見える。'},
  blue: {name: '青い光', color: '#759aff', paper: '#7095ff', red: '#211d30',
    result: '白い紙は青く見える。赤いカードは青い光をあまり反射しないので暗く見える。'},
  off: {name: '消灯', color: '#465562', paper: '#1d2730', red: '#1d2730',
    result: '他の光が入らない部屋では、目に届く反射光がなくなり、どちらも見えない。'},
};

export function VisibleSpectrum() {
  return <figure className="seeing-spectrum">
    <div className="seeing-spectrum-colors" role="img" aria-label="波長が短い側の紫から、長い側の赤までの色の並び"/>
    <figcaption><span>短い波長（紫）</span><span>長い波長（赤）</span></figcaption>
  </figure>;
}

export function FlowerVisionComparison() {
  return <figure className="seeing-flower">
    <div className="seeing-flower-labels">
      <strong>人の目に見える花</strong>
      <strong>ハチが捉える紫外線の模様</strong>
    </div>
    <img src={flowerComparison} width="1774" height="887" loading="lazy"
      alt="左は黄色い花。右は同じ花の紫外線反射を色分けした模式図で、花びらの根元に濃い輪がある。"/>
    <figcaption>右は紫外線の反射の違いを人にも見える色で表した模式図。濃い部分は紫外線の反射が少ない。</figcaption>
  </figure>;
}

export default function LightSeeingLab() {
  const [selected, setSelected] = useState('white');
  const light = lighting[selected];
  return <section className="interference-lab seeing-lab">
    <h4>実験：照明の色を変えると、紙とカードはどう見える？</h4>
    <div className="wave-lab-controls" role="group" aria-label="照明の色">
      {Object.entries(lighting).map(([key, {name}]) =>
        <button key={key} type="button" aria-pressed={selected === key} onClick={() => setSelected(key)}>{name}</button>)}
    </div>
    <div className="seeing-path" style={{'--incoming': light.color}}>
      {[[ '白い紙', light.paper ], [ '赤いカード', light.red ]].map(([name, color]) =>
        <div className="seeing-path-row" key={name} style={{'--reflected': color}} aria-label={name + 'を照らしたときの光の経路'}>
          <span><Lightbulb className="seeing-incoming" aria-hidden="true"/>照明</span>
          <span><ArrowRight className="seeing-incoming" aria-hidden="true"/>入射光</span>
          <span><Square className="seeing-object" aria-hidden="true"/>{name}</span>
          <span><ArrowRight className="seeing-reflected" aria-hidden="true"/>反射光</span>
          <span><Eye aria-hidden="true"/>目</span>
        </div>)}
    </div>
    <p role="status">{light.result}</p>
    <small>色の変化を見比べるための模式表示。周囲からの光はないものとする。</small>
  </section>;
}
