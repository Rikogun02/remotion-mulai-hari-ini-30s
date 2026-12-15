import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Rubik';

const {fontFamily} = loadFont('normal', {weights: ['400','500','600','700'], subsets: ['latin']});
const C = {bg:'#07111F', panel:'#101E31', line:'#203A56', cyan:'#55E6D2', blue:'#4F8DFF', violet:'#A88BFF', white:'#F4F7FB', muted:'#9BB0C8', orange:'#FFB86B'};
const scenes = [
  {from:0,to:150,kicker:'PEMBUKA',title:'AI yang benar-benar bekerja?',sub:'Bukan cuma menjawab.',lines:['Halo, para penjelajah teknologi, pernah ingin AI menuntaskan pekerjaan sehari-hari?','Ikuti sampai akhir, lalu follow untuk mengenal agen AI lebih jauh.']},
  {from:150,to:300,kicker:'HOOK',title:'CHAT  →  ACTION',sub:'Dari jawaban menuju tindakan.',lines:['Chatbot biasanya menjawab, tetapi siapa yang benar-benar menjalankan tugas untukmu?','Hermes menghubungkan model bahasa dengan alat untuk bertindak langsung.']},
  {from:300,to:510,kicker:'TOOLS',title:'Satu agent, banyak alat',sub:'Web • Browser • Files • Terminal',lines:['Ia dapat mencari web, memakai browser, mengolah berkas, dan menjalankan perintah.','Kamu bisa mengaksesnya lewat terminal atau aplikasi pesan sehari-hari.']},
  {from:510,to:720,kicker:'LEARNING LOOP',title:'Memori + Skills',sub:'Konteks tidak selalu mulai dari nol.',lines:['Memori menyimpan konteks lintas sesi, sementara skills merapikan prosedur berulang.','Jadwal otomatis dan subagen membantu memecah pekerjaan menjadi beberapa langkah.']},
  {from:720,to:990,kicker:'PAYOFF',title:'Sistem kerja yang berkembang',sub:'Tetap perlu izin, keamanan, dan verifikasi.',lines:['Artinya, Hermes bukan sekadar chatbot, melainkan sistem kerja yang dapat dikembangkan.','Tetap periksa izin, keamanan, biaya model, dan hasil setiap tugas.']},
  {from:990,to:1200,kicker:'PENUTUP',title:'HERMES AGENT',sub:'Open-source ≠ semua layanan gratis',lines:['Proyek ini open-source, tetapi penggunaan model dan hosting belum tentu gratis.','Tulis pengalamanmu di komentar dan ikuti untuk panduan berikutnya.']}
];

const Icon: React.FC<{name:string; size?:number; color?:string}> = ({name,size=86,color=C.cyan}) => (
  <Img src={`https://api.iconify.design/lucide/${name}.svg?color=${encodeURIComponent(color)}`} style={{width:size,height:size}} />
);

const Backdrop: React.FC<{variant:number}> = ({variant}) => {
  const f = useCurrentFrame();
  const drift = interpolate(f,[0,1200],[0,90]);
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 18%, #142B45 0%, #07111F 48%, #040912 100%)',overflow:'hidden'}}>
    <div style={{position:'absolute',inset:-120,transform:`translate3d(${Math.sin(f/95)*22}px,${drift*.08}px,0) rotate(${variant%2?'-7':'7'}deg)`,opacity:.5,backgroundImage:'linear-gradient(rgba(85,230,210,.055) 1px, transparent 1px),linear-gradient(90deg, rgba(85,230,210,.055) 1px, transparent 1px)',backgroundSize:variant%2?'76px 76px':'92px 92px'}}/>
    <div style={{position:'absolute',width:760,height:760,borderRadius:'50%',border:'1px solid rgba(85,230,210,.13)',left:'50%',top:'43%',transform:`translate(-50%,-50%) rotate(${f*.04}deg) scale(${1+Math.sin(f/70)*.025})`}}/>
    <div style={{position:'absolute',width:590,height:590,borderRadius:'50%',border:'1px dashed rgba(168,139,255,.2)',left:'50%',top:'43%',transform:`translate(-50%,-50%) rotate(${-f*.06}deg)`}}/>
  </AbsoluteFill>;
};

const Panel: React.FC<{children:React.ReactNode;style?:React.CSSProperties}> = ({children,style}) => <div style={{background:'linear-gradient(145deg,rgba(20,39,61,.94),rgba(9,21,36,.94))',border:'1px solid rgba(120,170,210,.22)',borderRadius:28,boxShadow:'0 28px 90px rgba(0,0,0,.25)',...style}}>{children}</div>;

const SceneArt: React.FC<{index:number;local:number}> = ({index,local}) => {
  const {fps} = useVideoConfig();
  const pop = spring({frame:local, fps, config:{damping:17,stiffness:110}});
  const fade = interpolate(local,[0,16],[0,1],{extrapolateRight:'clamp'});
  if (index===0) return <div style={{position:'absolute',left:90,right:90,top:560,height:510,display:'grid',placeItems:'center'}}>
    <div style={{position:'absolute',width:440,height:440,borderRadius:'50%',border:'2px solid rgba(85,230,210,.24)',transform:`scale(${.82+pop*.18}) rotate(${local*.15}deg)`}}/>
    <Panel style={{width:610,padding:44,transform:`translateY(${interpolate(local,[0,35],[90,0])}px) scale(${.9+pop*.1})`,opacity:fade}}>
      <div style={{display:'flex',gap:24,alignItems:'center'}}><Icon name="message-circle" size={88}/><div><div style={{color:C.muted,fontSize:23,letterSpacing:4}}>USER PROMPT</div><div style={{color:C.white,fontSize:35,fontWeight:600}}>Tolong selesaikan ini</div></div></div>
      <div style={{height:2,background:'linear-gradient(90deg,transparent,#55E6D2,transparent)',margin:'34px 0'}}/>
      <div style={{display:'flex',justifyContent:'center',gap:16,alignItems:'center',color:C.cyan,fontSize:26,fontWeight:600}}><Icon name="sparkles" size={42}/> FROM CHAT TO ACTION</div>
    </Panel>
  </div>;
  if (index===1) return <div style={{position:'absolute',left:70,right:70,top:560,display:'flex',gap:20,alignItems:'stretch',height:520}}>
    <Panel style={{flex:1,padding:26,opacity:fade,transform:`translateX(${interpolate(local,[0,20],[-80,0])}px)`}}>
      <div style={{color:C.muted,fontSize:22,letterSpacing:3}}>CHATBOT</div><div style={{height:250,display:'grid',placeItems:'center'}}><Icon name="message-square" size={120} color={C.muted}/></div><div style={{color:C.white,fontSize:30,fontWeight:600}}>Menjawab</div><div style={{color:C.muted,fontSize:22,marginTop:12}}>Teks berhenti di layar.</div>
    </Panel>
    <Panel style={{flex:1,padding:26,borderColor:'rgba(85,230,210,.5)',opacity:fade,transform:`translateY(${interpolate(local,[0,24],[80,0])}px)`}}>
      <div style={{color:C.cyan,fontSize:22,letterSpacing:3}}>HERMES</div><div style={{height:250,display:'grid',placeItems:'center'}}><Icon name="workflow" size={120}/></div><div style={{color:C.white,fontSize:30,fontWeight:600}}>Bertindak</div><div style={{color:C.muted,fontSize:22,marginTop:12}}>Tools menjalankan tugas.</div>
    </Panel>
  </div>;
  if (index===2) {
    const cards=[['globe','WEB'],['app-window','BROWSER'],['file-text','FILES'],['terminal','TERMINAL']];
    return <div style={{position:'absolute',left:90,right:90,top:520,height:650,display:'grid',gridTemplateColumns:'1fr 1fr',gap:22}}>
      {cards.map(([ic,label],i)=>{const p=spring({frame:Math.max(0,local-i*9),fps,config:{damping:16,stiffness:125}});return <Panel key={label} style={{padding:32,display:'flex',flexDirection:'column',justifyContent:'space-between',transform:`translateY(${(1-p)*100}px) rotate(${(i%2?1:-1)*(1-p)*5}deg)`,opacity:interpolate(local,[i*9,i*9+14],[0,1],{extrapolateRight:'clamp'})}}>
        <div style={{color:C.muted,fontSize:20,letterSpacing:4}}>TOOL 0{i+1}</div><Icon name={ic} size={96} color={[C.cyan,C.blue,C.violet,C.orange][i]}/><div style={{color:C.white,fontSize:34,fontWeight:600}}>{label}</div>
      </Panel>})}
    </div>;
  }
  if (index===3) return <div style={{position:'absolute',left:90,right:90,top:550,height:560}}>
    <div style={{position:'absolute',left:'50%',top:30,width:210,height:210,transform:'translateX(-50%)',borderRadius:34,background:'linear-gradient(135deg,#173C50,#14243E)',border:'1px solid rgba(85,230,210,.55)',display:'grid',placeItems:'center',boxShadow:'0 0 70px rgba(85,230,210,.13)'}}><Icon name="brain-circuit" size={100}/><div style={{position:'absolute',bottom:20,color:C.white,fontSize:23}}>MEMORY</div></div>
    <div style={{position:'absolute',top:270,left:20,right:20,display:'flex',justifyContent:'space-between'}}>
      {['book-open-check','workflow','clock'].map((ic,i)=><Panel key={ic} style={{width:245,height:190,display:'grid',placeItems:'center',transform:`translateY(${Math.sin((local+i*13)/12)*12}px) scale(${.85+pop*.15})`,opacity:fade}}><Icon name={ic} size={72} color={[C.violet,C.cyan,C.orange][i]}/><div style={{color:C.white,fontSize:23,fontWeight:600}}>{['SKILLS','SUBAGENTS','SCHEDULE'][i]}</div></Panel>)}
    </div>
    <svg viewBox="0 0 900 560" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:-1}}><path d="M450 230 V300 M450 300 L140 340 M450 300 L450 340 M450 300 L760 340" stroke={C.cyan} strokeWidth="3" fill="none" opacity=".65" strokeDasharray="8 12"/></svg>
  </div>;
  if (index===4) return <div style={{position:'absolute',left:85,right:85,top:560,height:560,display:'flex',flexDirection:'column',justifyContent:'center',gap:18}}>
    {['PLAN','USE TOOLS','CHECK RESULT'].map((label,i)=>{const p=spring({frame:Math.max(0,local-i*12),fps,config:{damping:18,stiffness:105}});return <Panel key={label} style={{height:130,display:'flex',alignItems:'center',gap:30,padding:'0 34px',transform:`translateX(${(1-p)*(i%2?90:-90)}px)`,opacity:interpolate(local,[i*12,i*12+15],[0,1],{extrapolateRight:'clamp'}),borderColor:i===2?'rgba(255,184,107,.45)':undefined}}>
      <div style={{fontSize:30,color:[C.cyan,C.blue,C.orange][i],fontWeight:700}}>0{i+1}</div><div style={{fontSize:32,color:C.white,fontWeight:600,flex:1}}>{label}</div><Icon name={['list-checks','wrench','shield-check'][i]} size={58} color={[C.cyan,C.blue,C.orange][i]}/>
    </Panel>})}
  </div>;
  return <div style={{position:'absolute',left:80,right:80,top:590,height:480,display:'grid',placeItems:'center'}}>
    <div style={{width:500,height:500,borderRadius:'50%',border:'1px solid rgba(85,230,210,.32)',display:'grid',placeItems:'center',transform:`scale(${.75+pop*.25}) rotate(${local*.08}deg)`}}>
      <div style={{width:390,height:390,borderRadius:'50%',border:'1px dashed rgba(168,139,255,.55)',display:'grid',placeItems:'center'}}>
        <div style={{fontSize:94,fontWeight:700,letterSpacing:-5,color:C.white,textShadow:'0 0 50px rgba(85,230,210,.3)'}}>H</div>
      </div>
    </div>
  </div>;
};

const Scene: React.FC<{index:number}> = ({index}) => {
  const frame=useCurrentFrame(); const s=scenes[index]; const local=frame-s.from;
  const {fps}=useVideoConfig();
  const enter=spring({frame:local,fps,config:{damping:18,stiffness:100}});
  const titleY=interpolate(local,[0,22],[46,0],{extrapolateRight:'clamp'});
  const currentLine=local < (s.to-s.from)*.48 ? 0 : 1;
  const lineText=s.lines[currentLine];
  const subtitleOpacity=interpolate(local,[0,10,s.to-s.from-10,s.to-s.from],[0,1,1,0],{extrapolateRight:'clamp'});
  return <AbsoluteFill>
    <Backdrop variant={index}/>
    <div style={{position:'absolute',top:118,left:70,right:70,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <div style={{fontFamily,fontSize:23,fontWeight:600,letterSpacing:5,color:C.cyan}}>HERMES / FIELD GUIDE</div>
      <div style={{fontFamily,fontSize:20,color:C.muted}}>0{index+1} / 06</div>
    </div>
    <div style={{position:'absolute',top:245,left:85,right:85,opacity:enter,transform:`translateY(${titleY}px)`}}>
      <div style={{fontFamily,fontSize:22,fontWeight:700,letterSpacing:7,color:C.cyan,marginBottom:24}}>{s.kicker}</div>
      <div style={{fontFamily,fontSize:index===5?76:62,lineHeight:1.04,fontWeight:700,color:C.white,letterSpacing:-2}}>{s.title}</div>
      <div style={{fontFamily,fontSize:27,color:C.muted,marginTop:20}}>{s.sub}</div>
    </div>
    <SceneArt index={index} local={local}/>
    <div style={{position:'absolute',left:70,right:70,bottom:260,height:150,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',opacity:subtitleOpacity}}>
      <div style={{fontFamily,fontSize:32,lineHeight:1.35,fontWeight:500,color:C.white,textShadow:'0 4px 20px rgba(0,0,0,.8)',maxWidth:920}}>{lineText}</div>
    </div>
    <div style={{position:'absolute',bottom:145,left:80,right:80,height:3,background:'rgba(255,255,255,.12)',borderRadius:10}}>
      <div style={{height:'100%',width:`${Math.min(100,Math.max(0,((frame-s.from)/(s.to-s.from))*100))}%`,background:`linear-gradient(90deg,${C.cyan},${C.violet})`,borderRadius:10}}/>
    </div>
    <div style={{position:'absolute',bottom:82,left:80,right:80,display:'flex',justifyContent:'space-between',fontFamily,fontSize:17,color:C.muted,letterSpacing:2}}><span>NOUS RESEARCH • OPEN SOURCE</span><span>AI AGENT EXPLAINED</span></div>
  </AbsoluteFill>;
};

export const HermesExplainer: React.FC = () => {
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{background:C.bg,fontFamily}}>
    <Audio src={staticFile('audio/voiceover.mp3')} volume={1}/>
    <Audio src={staticFile('audio/ambient.wav')} volume={0.18}/>
    {scenes.map((s,i)=><Sequence key={i} from={s.from} durationInFrames={s.to-s.from}><Scene index={i}/></Sequence>)}
  </AbsoluteFill>;
};