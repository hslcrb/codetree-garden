const drawings = {
  arrow: <><path d="M4 12h14m-6-6 6 6-6 6"/></>,
  external: <><path d="M6 18 18 6M7 6h11v11"/></>,
  back: <><path d="M20 12H5m6 6-6-6 6-6"/></>,
  search: <><circle cx="10.7" cy="10.7" r="6.4"/><path d="m16 16 4.6 4.6"/></>,
  plus: <path d="M12 4v16M4 12h16"/>,
  monitor: <><rect x="3" y="4.5" width="18" height="13" rx="1.5"/><path d="M8 21h8m-4-3v3"/></>,
  video: <><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></>,
  book: <><path d="M3 4.5h6.2c1.4 0 2.8.8 2.8 2v14c0-1.2-1.5-2-3-2H3zm18 0h-6.2c-1.4 0-2.8.8-2.8 2v14c0-1.2 1.5-2 3-2h6z"/></>,
  sprout: <><path d="M11 21v-6C4 15 3 10 3 7c4 0 8 1 9 6 1-7 5-9 9-9 0 6-3 11-9 11"/></>,
  issue: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.7" fill="currentColor" stroke="none"/></>,
  pull: <><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M6 7v10m12 0v-5c0-3-2-6-6-6m3-3-3 3 3 3"/></>,
  pause: <><path d="M8 5v14m8-14v14" strokeWidth="3.5"/></>,
  play: <path d="m8 4 11 8-11 8z" fill="currentColor" stroke="none"/>,
  link: <><path d="m9 15 6-6m-1-2 2-2a4 4 0 0 1 6 6l-3 3a4 4 0 0 1-5 .6m-4 2.4-2 2a4 4 0 0 1-6-6l3-3a4 4 0 0 1 5-.6" transform="translate(0 -1) scale(.96)"/></>,
  cross: <path d="m6 6 12 12m0-12L6 18"/>,
};
export function Icon({name, size = 20, ...props}) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{drawings[name]}</svg>;
}
export function GardenMark() {
  return <svg className="garden-mark" viewBox="0 0 34 36" fill="none" aria-hidden="true">
    <g fill="currentColor"><path d="M15 2h4v4h-4zM11 7h4v4h-4zm8 0h4v4h-4zM7 12h7v4H7zm13 0h7v4h-7zM5 18h8v4H5zm16 0h8v4h-8zM2 24h12v4H2zm18 0h12v4H20zM15 10h4v24h-4z"/></g>
  </svg>;
}
