import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import items from '/assets/js/hva-case-gallery-data.mjs';
import InfiniteMenu from '../../components/ui/infinite-menu.jsx';
function ProjectGallery(){
 const [paused,setPaused]=useState(false);
 return <><InfiniteMenu items={items} count={24} zoom={0.9} fit="contain" roundness={0.5} stretch={0.95} dim={0.45} inertia={0.5} accentColor="#f97316" autoplay={paused?0:3.5} pullBack={0.8} tileSize={0.62} grayscale={false} backgroundColor="transparent" showInfo={true}/><div className="hva-project-controls"><small>Published project interfaces</small><button type="button" aria-label={paused?'Resume gallery motion':'Pause gallery motion'} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?'Play':'Pause'}</button></div></>;
}
export function mount(host){const root=createRoot(host);root.render(<ProjectGallery/>);return ()=>root.unmount();}
