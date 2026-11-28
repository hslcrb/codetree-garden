import { useState, useEffect, useRef } from 'react';
import { trees } from './trees/index.js';
import HeroArt from './art/HeroArt.jsx';
import PendingContributions from './PendingContributions.jsx';
import { Icon, GardenMark } from './Icons.jsx';
import { filterGallery } from './gallery.js';

const pending = import.meta.env.VITE_GITHUB_PENDING === '1';
const repo = 'https://github.com/hslcrb/codetree-garden';
const issueUrl = repo + '/issues/new?template=tree.yml';
const guideUrl = repo + '/blob/main/CONTRIBUTING.md';
const workMatch = location.pathname.match(/^(.*\/)works\/([^/]+)(?:\/index\.html|\/)?$/);
const home = workMatch ? workMatch[1] : './';
const workUrl = id => home + 'works/' + id + '/';

function Brand() {
  return <a className="brand" href={home} aria-label="코드트리 정원 홈">
    <GardenMark /><span><strong>코드트리 정원</strong><small>CodeTree Garden</small></span>
  </a>;
}
function Header({ isWork }) {
  return <header className="topbar"><div className="shell topbar-inner">
    <Brand />
    <nav aria-label="주 메뉴">
      <a className={isWork ? '' : 'nav-gallery'} href={home + '#gallery'}>작품 도감</a>
      <a href={home + '#about'}>정원 소개</a>
      <a className="nav-contribute" href={home + '#contribute'}><Icon name="plus" size={15} />트리 기여하기</a>
    </nav>
  </div></header>;
}
function Footer() {
  return <footer className="shell footer"><Brand /><p>큐레이션 <a href="https://github.com/hslcrb">이호세 @hslcrb</a></p>
    {pending ? <a className="footer-repo" href={home+'downloads/codetree-garden.zip'} download>소스 ZIP <Icon name="book" size={14}/></a> : <a className="footer-repo" href={repo}>GitHub <Icon name="external" size={14} /></a>}</footer>;
}
function Hero() {
  const [reduce, setReduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduce(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <span className="season"><span className="season-star" aria-hidden="true">✳</span> 2026 겨울 컬렉션</span>
      <h1 id="hero-title">문자로 자라는<br/>겨울 숲<span className="period">.</span></h1>
      <p>별표와 빗금이 모여 한 그루의 나무가 됩니다.<br className="hero-break"/> 이호세가 모으는 ASCII 트리, 코드트리 정원입니다.</p>
      <a className="hero-button" href="#gallery"><Icon name="book" size={18}/>작품 둘러보기</a>
    </div>
    <div className="hero-art"><HeroArt playing={playing && !reduce} /></div>
    <div className="hero-credit"><span aria-hidden="true" className="small-star">✳</span><span>Winter grove</span><span className="credit-line"></span><span>ASCII 풍경화</span></div>
    {!reduce && <button className="playback" type="button" onClick={() => setPlaying(!playing)}
      aria-label={playing ? '숲의 반짝임 일시정지' : '숲의 반짝임 재생'} title={playing ? '반짝임 일시정지' : '반짝임 재생'}>
      <Icon name={playing ? 'pause' : 'play'} size={15}/></button>}
  </section>;
}
function ArtworkCard({ tree }) {
  const Preview = tree.Preview;
  return <article className="art-card">
    <a className="card-print" href={workUrl(tree.id)} aria-label={tree.title + ' 소개 보기'}>
      <Preview />
      <span className="medium-stamp"><Icon name={tree.medium === '영상' ? 'video' : 'monitor'} size={14}/>{tree.medium} 작품</span>
    </a>
    <div className="card-info">
      <h3><a href={workUrl(tree.id)}>{tree.title}</a></h3>
      <span className="byline">{tree.author}{tree.technology && <> <span aria-hidden="true">/</span> <span lang="en">{tree.technology}</span></>}</span>
      <p>{tree.description}</p>
      <a className="original-link" href={tree.website}>원작 열기 <Icon name="external" size={15}/></a>
    </div>
  </article>;
}
function Gallery() {
  const [medium,setMedium] = useState('전체');
  const [query,setQuery] = useState('');
  const search = useRef(null);
  const visible = filterGallery(trees,medium,query);
  const filtered = query.trim() !== '' || medium !== '전체';
  return <section id="gallery" className="gallery" aria-labelledby="gallery-heading">
    <div className="gallery-top"><div><span className="section-kicker">The collection</span>
      <h2 id="gallery-heading">코드트리 도감<span className="count">{String(trees.length).padStart(2,'0')}</span></h2>
    </div>
    <div className="gallery-search"><Icon name="search" size={18}/><input ref={search} type="search" aria-label="작품, 작가, 기술 검색" placeholder="작품, 작가, 기술 검색" value={query} onChange={e=>setQuery(e.target.value)}/>
      {query && <button type="button" aria-label="검색어 지우기" onClick={()=>{setQuery('');search.current?.focus();}}><Icon name="cross" size={15}/></button>}
    </div></div>
    <div className="filter-line"><div className="filters" role="group" aria-label="작품 형식">
      {['전체','웹','영상'].map(m=><button key={m} type="button" aria-pressed={medium===m} onClick={()=>setMedium(m)}>{m==='전체'?'전체 작품':m+' 작품'}</button>)}
    </div><span className="results" role="status">{filtered ? '검색 결과 ' : '전체 '}{visible.length}점</span></div>
    {visible.length ? <div className="card-grid">{visible.map(t=><ArtworkCard key={t.id} tree={t}/>)}</div> :
      <div className="empty"><Icon name="search" size={27}/><h3>조건에 맞는 코드트리가 없어요.</h3>
        <button type="button" onClick={()=>{setMedium('전체');setQuery('');search.current?.focus();}}>전체 작품 보기</button></div>}
  </section>;
}
function Contribution() {
  return <section className="contribute" id="contribute" aria-labelledby="contribute-title">
    <span className="section-kicker">Plant a tree</span>
    <h2 id="contribute-title">정원에 한 그루 더.</h2>
    <p className="section-summary">발견한 코드트리를 알려 주거나, 직접 만든 작품을 전시해 보세요.</p>
    {pending ? <PendingContributions/> : <div className="contribute-grid">
      <a className="contribute-option" href={issueUrl}><span className="option-icon"><Icon name="issue" size={24}/></span>
        <div><h3>이슈로 작품 추천</h3><p>원작 링크와 짧은 소개를 남겨 주세요.</p></div><Icon name="external" size={19}/></a>
      <a className="contribute-option" href={guideUrl}><span className="option-icon"><Icon name="pull" size={24}/></span>
        <div><h3>PR로 직접 전시</h3><p>ASCII 컴포넌트와 웹사이트 소개 카드를 함께 보내세요.</p></div><Icon name="external" size={19}/></a>
    </div>}
  </section>;
}
function About() {
  return <section className="about" id="about" aria-labelledby="about-title">
    <div><span className="section-kicker">Garden notes</span><h2 id="about-title">코드트리란?</h2></div>
    <div><p>이호세는 문자를 잎과 가지로 삼아 그린 ASCII 아트 트리를 <strong>‘코드트리’</strong>라고 부릅니다. 이 정원에서는 고정폭 글자 한 줄로 그린 나무부터 화면 속에서 회전하는 나무까지 만날 수 있어요.</p>
    <p className="curator">명명 · 큐레이션 <a href="https://github.com/hslcrb">이호세 <span>@hslcrb</span></a></p></div>
  </section>;
}
function WorkDetail({ tree }) {
  const [share,setShare] = useState('');
  const [manual,setManual] = useState('');
  const Preview = tree.Preview;
  const copyLink = async () => {
    const url = new URL(workUrl(tree.id),location.href).href;
    try { await navigator.clipboard.writeText(url); setShare('작품 링크를 복사했어요.'); }
    catch {setManual(url);setShare('아래 주소를 선택해 복사하세요.');}
  };
  return <main id="main" className="shell detail">
    <a className="back-link" href={home+'#gallery'}><Icon name="back" size={17}/>작품 도감</a>
    <div className="detail-layout"><figure className="detail-plate"><div><Preview/></div><figcaption>원작을 문자로 재해석한 정원의 전시 카드</figcaption></figure>
    <article><span className="section-kicker">{tree.medium} 작품{tree.year && ' / '+tree.year}</span><h1>{tree.title}</h1>
    <p className="detail-author">{tree.author} {tree.authorHandle && <span>{tree.authorHandle}</span>}</p>
    <p className="detail-description">{tree.description}</p>
    {tree.technology && <span className="tech-tag">{tree.technology}</span>}
    <div className="detail-actions"><a className="hero-button" href={tree.website}>{tree.medium === '영상' ? '원작 영상 배포 페이지' : '원작 웹사이트 열기'} <Icon name="external" size={16}/></a>
    {tree.source && <a className="source-link" href={tree.source}>제작 자료 <Icon name="external" size={15}/></a>}</div>
    <button className="share-link" type="button" onClick={copyLink}><Icon name="link" size={15}/>작품 링크 복사</button>
    <span role="status" className="share-status">{share}</span>{manual && <input className="manual" aria-label="작품 주소" readOnly value={manual} onFocus={e=>e.target.select()}/>}
    </article></div>
  </main>;
}
export default function App() {
  const tree = workMatch && trees.find(t=>t.id===workMatch[2]);
  return <><a className="skip" href="#main">본문으로 건너뛰기</a><Header isWork={Boolean(workMatch)}/>
    {tree ? <WorkDetail tree={tree}/> : workMatch ? <main className="shell empty" id="main"><h1>작품을 찾을 수 없어요.</h1><a href={home}>정원으로 돌아가기</a></main> :
      <main id="main" className="shell"><Hero/><Gallery/><Contribution/><About/></main>}
    <Footer/></>;
}
