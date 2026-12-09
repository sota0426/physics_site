import React, {useEffect, useRef} from 'react';
import './fizeau-lab.css';

export default function FizeauLab() {
  const frame = useRef(null);
  const observer = useRef(null);

  useEffect(() => () => observer.current?.disconnect(), []);

  function fitExperiment() {
    observer.current?.disconnect();
    const root = frame.current.contentDocument?.querySelector('main');
    if (!root) return;
    const resize = () => {
      frame.current.style.height = Math.ceil(root.getBoundingClientRect().height) + 'px';
    };
    observer.current = new ResizeObserver(resize);
    observer.current.observe(root);
    resize();
  }

  return <iframe ref={frame} className="fizeau-lab-frame" title="フィゾーの光速測定実験"
    src={import.meta.env.BASE_URL + 'experiments/fizeau.html'} onLoad={fitExperiment}/>;
}
