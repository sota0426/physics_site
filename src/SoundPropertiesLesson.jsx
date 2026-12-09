import React, {useEffect, useState} from 'react';
import {Dialogue, StepHeader} from './WaveInterferenceLesson';
import SoundRefractionLab from './SoundRefractionLab';
import EcholocationLab from './EcholocationLab';

function SoundIllustration({scene, alt, caption, height = 619}) {
  return <figure className="huygens-dialogue" style={{maxWidth: 620, marginBlock: '1.25rem'}}>
    <img src={'/assets/sound-properties-' + scene + '.jpg'} alt={alt} loading="lazy"
      width="1100" height={height}
      style={{display: 'block', width: '100%', height: 'auto', borderRadius: 16}}/>
    <figcaption style={{marginTop: 8}}>{caption}</figcaption>
  </figure>;
}

function soundPacket(center, baseline, amplitude) {
  const halfWidth = 24;
  return Array.from({length: 81}, (_, i) => {
    const offset = (i / 80 * 2 - 1) * halfWidth;
    const envelope = .5 + .5 * Math.cos(Math.PI * offset / halfWidth);
    const y = baseline - amplitude * envelope * Math.cos(Math.PI * offset / 9);
    return (i ? 'L' : 'M') + (center + offset) + ' ' + y;
  }).join(' ');
}

function NoiseCancellationAnimation() {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    let frame;
    let previous;
    function tick(now) {
      if (previous !== undefined) {
        const elapsed = Math.min(now - previous, 50);
        setProgress(value => Math.min(1, value + elapsed / 5500));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  useEffect(() => {
    if (progress === 1) setPlaying(false);
  }, [progress]);

  const baseline = 120;
  const meetingX = 326;
  const meetingTime = .72;
  const incomingX = 28 + (meetingX - 28) * Math.min(1, progress / meetingTime);
  const speakerX = 254 + (meetingX - 254) * Math.max(0, (progress - .46) / (meetingTime - .46));
  const remainingX = meetingX + (404 - meetingX) * Math.max(0, (progress - meetingTime) / (1 - meetingTime));
  const signal = Math.max(0, Math.min(1, (progress - .2) / .26));
  const description = progress < .2 ? '① 騒音が外側のマイクに届く。'
    : progress < .46 ? '② チップがマイクの信号をすばやく処理する。'
    : progress <= meetingTime ? '③ スピーカーから出た逆位相の音が、耳元で騒音と重なる。'
      : '④ 重ね合わせで振幅が小さくなった音が、耳の奥へ届く。';
  return <section className="interference-lab huygens-dialogue" style={{maxWidth: 620}}>
    <h4>アニメーション：騒音が耳元で弱まるまで</h4>
    <div className="wave-lab-controls">
      <button type="button" onClick={() => {
        if (progress === 1) setProgress(0);
        setPlaying(value => !value);
      }}>{playing ? '一時停止' : '再生'}</button>
      <button type="button" onClick={() => {setPlaying(false); setProgress(0);}}>最初から</button>
      <label>進み具合{' '}
        <input type="range" min="0" max="1" step=".01" value={progress}
          onChange={event => {setPlaying(false); setProgress(Number(event.target.value));}}/>
      </label>
    </div>
    <p>{description}</p>
    <svg viewBox="0 0 435 174" width="100%" role="img"
      aria-label="外の騒音をイヤホンのマイクが拾い、チップとスピーカーで作った逆位相の波を耳元で重ねる模式アニメーション。">
      <rect x="95" y="18" width="185" height="76" rx="12" fill="#edf6fa" stroke="#b8d1db"/>
      <rect x={meetingX} y="92" width="101" height="55" rx="12" fill="#fff1da"/>
      <g fill="#315f72" fontSize="11">
        <text x="14" y="32">外の騒音</text>
        <text x="108" y="39" textAnchor="middle">マイク</text>
        <text x="179" y="39" textAnchor="middle">チップ</text>
        <text x="249" y="39" textAnchor="middle">スピーカー</text>
        <text x="178" y="86" textAnchor="middle">イヤホン内部</text>
        <text x={meetingX} y="83" textAnchor="middle">耳元</text>
        <text x="421" y="163" textAnchor="end">耳の奥へ →</text>
      </g>
      <path d="M108 107V58H249v46" fill="none" stroke="#91a9b2" strokeDasharray="4 4"/>
      <circle cx="108" cy="58" r="5" fill="#315f72"/>
      <rect x="169" y="48" width="20" height="20" rx="4"
        fill={progress >= .2 && progress < .46 ? '#fbbf59' : '#c4d8e1'} stroke="#315f72"/>
      <path d="M242 55h4l7-5v16l-7-5h-4z" fill="#9b3e16"/>
      {progress >= .2 && progress < .46 && <circle cx={108 + 141 * signal} cy="58" r="4" fill="#a85818"/>}
      <line x1="4" x2="427" y1={baseline} y2={baseline} stroke="#8399a1" strokeDasharray="3 4"/>
      <line x1={meetingX} x2={meetingX} y1="88" y2="150" stroke="#a58a6d" strokeDasharray="3 4"/>
      {progress <= meetingTime && <path d={soundPacket(incomingX, baseline, 19)}
        fill="none" stroke="#0e7490" strokeWidth="2.5"/>}
      {progress >= .46 && progress <= meetingTime && <path d={soundPacket(speakerX, baseline, -16)}
        fill="none" stroke="#9b3e16" strokeWidth="2.5"/>}
      {progress > meetingTime && <path d={soundPacket(remainingX, baseline, 3)}
        fill="none" stroke="#315f72" strokeWidth="2.5"/>}
    </svg>
    <p>青は外の騒音、オレンジはイヤホンが作る音。耳元で騒音の山に逆位相の音の谷が重なると、耳の奥へ進む波が小さくなる。動きは見やすいようにゆっくり表示しています。</p>
  </section>;
}

export default function SoundPropertiesLesson() {
  return <section className="huygens-page interference-page">
    <header className="huygens-hero">
      <h2>音の性質：管の外では、音はどう伝わる？</h2>
      <p>気柱で見た音の伝わり方を手がかりに、反射・屈折・回折・干渉を身近な例で考えよう。</p>
    </header>
    <section className="huygens-step alternate">
      <StepHeader number="1" kicker="FROM RESONANCE TO SOUND" title="気柱から外へ出た音も、波として伝わる">開口端で見た音の反射と広がりを、身近な音につなげよう。</StepHeader>
      <Dialogue turns={[
        ['owl','音は縦波だったな。空気は、音が進む向きに沿って揺れる。音波も波だからな、波の性質をおさえていこう。'],
        ['ryota','「反射」と「屈折」、あとなんだっけ？'],
        ['owl','「回折」と「干渉」だ。半分は覚えてたな。まずは、音が跳ね返る「反射」から見てみよう。'],
      ]}/>
    </section>
    <section className="huygens-step">
      <StepHeader number="2" kicker="REFLECTION" title="反射：跳ね返る音で内部を調べる">体育館の響きから、医療用エコーと超音波探傷へ。</StepHeader>
      <SoundIllustration scene="echo" alt="探触子を患者の腹部に当て、モニターに断面像を映す超音波検査"
        caption="超音波の反射を受け取り、体内の断面を画像にする。"/>
      <Dialogue turns={[
        ['owl','体育館で手をたたくと、パンッて音があとまで響くだろ。'],
        ['ryota','うん。一回しかたたいてないのに、体育館まで拍手してくれる。'],
        ['owl','体育館は手をたたいてないぞ。壁や天井で反射した音が遅れて届くんだ。別の音にはっきり聞こえれば、こだまだ。この「戻るまでの時間」を利用するのが、病院のエコー検査だ。'],
        ['ryota','へえ。戻ってきた音で、どうやって中を見るの？'],
        ['owl','探触子から短い超音波を送ると、組織の境目で一部が反射する。戻るまでの時間から深さを、反射の強さから画像の明るさを求める。いろいろな向きに音を送れば、臓器の断面を描けるぞ。'],
        ['ryota','音を聞いてるのに、画面には絵が出るんだ。なんだか不思議だね。'],
        ['owl','工場でも似た方法を使うぞ。鋼材の溶接部に超音波を送り、ひびから返る音を探す。超音波探傷と呼ばれる非破壊検査だ。'],
        ['ryota','切って確かめたら、ひびがなくても使えなくなっちゃうもんね。'],
        ['owl','検査で壊したら世話ないな。ひびまでの距離は、音速に戻るまでの時間を掛けて、2で割れば分かる。'],
        ['ryota','行って帰ってくる時間だから、片道の距離にするには半分だね。'],
        ['owl','反射をセンサーとして使うのは、人間の機械だけじゃないぞ。イルカは水中でカチッという短い音を出し、魚などに当たって戻る音を聞く。コウモリの多くは、超音波を出して虫や障害物を探りながら飛ぶんだ。'],
        ['ryota','暗かったり、水がにごっていたりして、目で見えにくくても探せるんだね。'],
        ['owl','そうだ。戻るまでの時間は距離の手がかりになるし、どの方向から返ったかで相手の位置もわかる。自分で音を出し、その反射音で周りを探ることをエコーロケーションというぞ。'],
        ['ryota','音を出すところと聞くところがそろって、生き物のセンサーになるのか。'],
      ]}/>
      <EcholocationLab/>
      <Dialogue turns={[
        ['owl','考えてみろ。目で物を見るときも、その物に当たって反射した光が目に届くことが多いだろ。光が届かない暗闇でも、音を出して、その反射を聞けば周りがわかる。音で見る世界があるんだよ。'],
        ['ryota','世界は深いぜ。'],        
      ]}/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="3" kicker="REFRACTION" title="屈折：気温差で音の進む向きが曲がる">夜に地面近くの空気が冷えたときの音の経路を考える。</StepHeader>
      <SoundIllustration scene="night-train" height={563}
        alt="夜の田園を遠くの電車が走り、手前の家の窓辺で人が耳を傾けている"
        caption="遠くの線路を走る電車の音が、夜の家まで届くことがある。"/>
      <Dialogue turns={[
        ['owl','晴れた夜は地面近くの空気が冷えて、上の空気の方が暖かくなることがある。そんなときは、遠くの電車の音が家まで届きやすくなるぞ。'],
        ['ryota','夜だから電車の音が大きくなる……わけじゃないよね。どうして遠くまで届くの？'],
        ['owl','まず、冷たい空気と暖かい空気を二つの層に分けて考えよう。暖かい層の方が音速が大きい。同じ空気でも、音の速さが違えば、別の媒質の境目のように屈折が起こるんだ。'],
        ['ryota','下の冷たい層から、上の暖かい層に向かうときは？'],
        ['owl','暖かい層に入る音は、境目に沿う向きへ曲がる。境目に垂直な線から測った入射角がある値を超えると、温度が急に変わる二層モデルでは、音は全反射して冷たい層に戻るぞ。'],
        ['ryota','同じ角度で音を出しても、昼と夜で向かう先が変わるのかな。'],
        ['owl','下の図では空気を温度の違う層に分けた。層の中では音は直進し、境目で向きが変わる。時刻を昼から夜へ動かして、壁を越えて右の家まで音を届けてみよう。'],
      ]}/>
      <SoundRefractionLab/>
    </section>
    <section className="huygens-step">
      <StepHeader number="4" kicker="DIFFRACTION" title="回折：音は壁の角を回り込む">校舎の裏にいる友だちにも、呼びかける声が届く。</StepHeader>
      <SoundIllustration scene="school-corner" alt="屋外で、校舎の角の手前から声をかける生徒と、裏手で声に気づいた生徒"
        caption="校舎の角でお互いの姿が見えなくても、声は回り込んで届く。"/>
      <Dialogue turns={[
        ['owl','校庭から校舎の裏にいる友だちを呼ぶと、姿が見えなくても声が届くことがあるだろ。音は建物の角を回り込めるんだ。'],
        ['ryota','壁があるのに聞こえるから、どこにいるのか一瞬迷うやつだ。'],
        ['owl','そう、これが回折だ。仕組みを実験で確かめるなら、周りに音を反射するものが少ない屋外で、壁の手前にスピーカー、向こう側にマイクを置くと考えやすいぞ。'],
        ['owl','ちなみに、人の声に含まれる音の中には、波長が建物の出入口や壁の幅と同じくらいのものがある。波長と障害物やすき間の大きさが近いと、音の回り込みに気づきやすいんだ。'],
        ['ryota','じゃあ、低い声と高い声なら、どっちの方が回り込みやすいの？'],
        ['owl','同じ壁なら、一般には低い声の方だ。音が低いほど波長が長く、壁の端を回り込みやすい。声にはいろいろな高さの音が混じっているから、角の向こうでは低い成分の方が届きやすいぞ。'],
        ['ryota','声の高さでも、回り込み方が違うんだね。'],
      ]}/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="5" kicker="HIGHWAY NOISE" title="回折の応用：高速道路の防音壁">壁の高さや長さを決めるときは、上端や横の端から届く音も考える。</StepHeader>
      <SoundIllustration scene="curved-barrier" height={692}
        alt="都市高速の両側に高い金属製の防音壁が立ち、上端が車道側へ曲がっている。中央には空が見える"
        caption="上端が車道側に張り出した防音壁。壁の上を回り込んで、道路の外へ届く音を減らす。"/>
      <Dialogue turns={[
        ['owl','高速道路の防音壁を見てみろ。高い壁の先が、車道の上に向かって曲がっているだろ。'],
        ['ryota','まあでも壁があるから音は防げるでしょ。'],
        ['owl','壁でまっすぐ届く音は遮れても、上端を回り込む音はある。上端を車道側に張り出させると、壁の外へ回り込む経路が長くなり、届く音を減らせる。波長の長い低い音は、それでも回り込みやすいぞ。'],
        ['ryota','壁の向こうで低い走行音が聞こえることがあるのは、そのせいか。'],
        ['owl','遠くへの届き方には気温や風も効く。壁の端を回り込むのが回折で、空気の状態によって進む向きが曲がるのが屈折だ。'],
        ['ryota','同じ道路の音でも、二つのことが起きているんだね。'],
      ]}/>
    </section>
    <section className="huygens-step">
      <StepHeader number="6" kicker="INTERFERENCE" title="干渉：イヤホンは音を足して騒音を減らす">マイクとスピーカーで、耳元に弱め合う波を作る。</StepHeader>
      <SoundIllustration scene="earbuds" alt="電車の座席でワイヤレスイヤホンを着けている人"
        caption="電車の走行音と、イヤホンが作った音が耳元で重なる。"/>
      <Dialogue turns={[
        ['owl','電車でイヤホンのノイズキャンセリングを入れると、ゴーッという音が小さくなるな。小さなマイクで騒音を拾い、その信号をすばやく処理して、騒音を弱める音を出しているんだ。'],
        ['ryota','えっ、あんな小さいイヤホンの中にマイクがあるんだ？'],
        ['owl','そう。音を出すスピーカーとは別に、周りの音を聞くマイクが入っているんだ。'],
        ['ryota','でも、音に音を重ねたら逆に静かになるって、普通に考えたら不思議だよね。'],
        ['owl','まあな。でも音は空気の振動だ。同じ場所で、空気を右に動かす揺れと左に動かす揺れが同時に重なったら空気はどちらにも動けない。そう考えると、そこまで不思議なことではないだろ？'],
        ['ryota','なるほど、確かに。でもさ、マイクが拾ってから逆向きの波を出すまでって、一瞬じゃん。そんな早くにできるものなの？'],
        ['owl','音は空気の中を進むけど、マイクからチップに届く電気信号は、それよりずっと速い。ただ、信号が届いてから処理して音を出すまでには少し時間がかかる。だから、耳元で逆向きの揺れが重なるようにタイミングを合わせるんだ。'],
      ]}/>
      <NoiseCancellationAnimation/>
    </section>
    <section className="huygens-step alternate">
      <StepHeader number="7" kicker="SUMMARY" title="まとめ">耳にどんな波が届き、どう重なるかを考えよう。</StepHeader>
      <Dialogue turns={[
        ['owl','音が跳ね返るのが反射、向きが曲がるのが屈折。出入口や壁の端で広がるのが回折で、波が重なって強め合ったり弱め合ったりするのが干渉だ。'],
        ['ryota','同じ音でも、どこを通って耳に届いたかで聞こえ方が変わるんだね。'],
      ]}/>
      <p><a className="secondary" href="#/learn/part-3-chapter-2-section-2/part-3-chapter-2-section-2-lesson-21-A">次へ：ドップラー効果</a></p>
    </section>
  </section>;
}
