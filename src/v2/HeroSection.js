import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './HeroSection.css';

const scenes = [
  { name: 'Blue hour', image: '/assets/background1.jpg', quote: 'Stay hungry, stay foolish.', author: 'Steve Jobs' },
  { name: 'After dark', image: '/assets/background2.jpg', quote: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
  { name: 'Drift', image: '/assets/default-background.png', quote: 'The best way to predict the future is to invent it.', author: 'Alan Kay' },
];
const socials = [['Instagram', 'https://www.instagram.com/icedmilkteahk/'], ['Threads', 'https://www.threads.net/@icedmilkteahk'], ['X.com', 'https://x.com/tommyswf']];

export default function HeroSection() {
  const [index, select] = useState(0);
  const [photo, setPhoto] = useState(null);
  useEffect(() => {
    const key = process.env.REACT_APP_UNSPLASH_ACCESS_KEY;
    if (!key) return;
    const controller = new AbortController();
    axios.get('https://api.unsplash.com/photos/random', {
      signal: controller.signal, params: { collections: '81RGUV5W_Uo', client_id: key },
    }).then(({ data }) => {
      const img = new Image();
      img.onload = () => {
        if (!controller.signal.aborted) setPhoto({ ...scenes[2], name: 'On rotation', image: img.src, credit: data.user.name, url: data.user.links.html });
      };
      img.src = data.urls.regular;
    }).catch(() => {});
    return () => controller.abort();
  }, []);
  const collection = [scenes[0], scenes[1], photo || scenes[2]];
  const scene = collection[index];
  return <main className="folio">
    <header className="mast">
      <a className="brand" href="#home"><b aria-hidden="true">t<span>.</span></b> Tommy SZE.</a>
      <span className="location"><i/> Hong Kong <span lang="zh-HK">香港</span></span>
    </header>
    <section id="home" className="cover" aria-label="Hero section">
      <img key={scene.image} className="cover-photo" src={scene.image} alt="" />
      <div className="cover-content">
        <div className="kicker"><span/> Digital experience design</div>
        <h1>Create your <em>digital reality.</em></h1>
        <p>From nothing to everything, let's bring your vision to life.</p>
        <a className="contact" href="https://www.instagram.com/icedmilkteahk/" target="_blank" rel="noreferrer">Let's connect <span>↗</span></a>
      </div>
      <div className="scene-caption" aria-live="polite"><span>Scene 0{index + 1} / 03</span><strong>{scene.name}</strong>{scene.credit && <a href={scene.url}>Photo by {scene.credit}</a>}</div>
    </section>
    <section className="filmstrip" aria-label="Scene selection">
      <div className="strip-title"><span className="bars" aria-hidden="true">▥</span> Scene index</div>
      <div className="frames">{collection.map((item, i) => <button key={i} aria-pressed={i === index} onClick={() => select(i)}>
        <img src={item.image} alt=""/><span><small>0{i + 1}</small>{item.name}</span>
      </button>)}</div>
    </section>
    <footer><blockquote>“{scene.quote}” <cite>— {scene.author}</cite></blockquote><nav aria-label="Social media links">{socials.map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}</nav></footer>
  </main>;
}
