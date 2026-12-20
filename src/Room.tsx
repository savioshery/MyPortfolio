import { useEffect, useRef, useState } from 'react'

const stars = Array.from({ length: 47 }, (_, i) => ({
  x: 76 + ((i * 73 + 11) % 306),
  y: 118 + ((i * 47 + 9) % 228),
  size: i % 8 === 0 ? 3 : 1.5,
}))

const commands = [
  { input: 'DIR /W', output: ['[PROJECTS]  [ART]', 'README.TXT  RADIO.EXE'] },
  { input: 'TYPE README.TXT', output: ['WELCOME, TRAVELER.', 'THE NIGHT IS YOURS.'] },
  { input: 'RADIO.EXE /TUNE', output: ['SCANNING FM BAND...', '88.9 FM / SIGNAL OK'] },
]
const commandDuration = 4200
const prompt = 'C:\\> '

function MonitorCommands() {
  const display = useRef<SVGGElement>(null)
  const [time, setTime] = useState(0)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let elapsed = 0
    let timer: number | undefined
    const sync = () => {
      window.clearInterval(timer)
      if (motion.matches) setTime(0)
      if (!visible || motion.matches || document.hidden) return
      timer = window.setInterval(() => {
        elapsed = (elapsed + 65) % (commands.length * commandDuration)
        setTime(elapsed)
      }, 65)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    if (display.current) observer.observe(display.current)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearInterval(timer)
      observer.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  const command = commands[Math.floor(time / commandDuration)]
  const phase = time % commandDuration
  const input = command.input.slice(0, Math.max(0, Math.floor((phase - 300) / 78)))
  const outputStart = 600 + command.input.length * 78
  const outputCount = phase >= outputStart + 420 ? 2 : phase >= outputStart ? 1 : 0
  const line = prompt + input

  return (
    <g ref={display} className="motion-safe:animate-[lamp_4s_infinite]" fill="#82ffad" fontFamily="monospace" fontSize="9.5">
      <text x="759" y="324" fill="#a9ffc7">RETRO SYSTEMS / 1989</text>
      <path d="M759 331h143v1H759z" opacity=".55"/>
      <text x="759" y="348" xmlSpace="preserve">{line}{outputCount === 0 && <tspan className="motion-safe:animate-[cursor_1s_steps(1)_infinite]">▮</tspan>}</text>
      {time < 300 ? (
        <text x="759" y="379" fill="#9ad6ae">SYSTEM READY</text>
      ) : (
        command.output.slice(0, outputCount).map((value, i) => <text key={value} x="759" y={367 + i * 14} fill="#a9ffc7">{value}</text>)
      )}
      {outputCount === 2 && <text x="759" y="408" xmlSpace="preserve">{prompt}<tspan className="motion-safe:animate-[cursor_1s_steps(1)_infinite]">▮</tspan></text>}
    </g>
  )
}

export default function Room() {
  return (
    <svg viewBox="0 0 1440 900" className="block size-full" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x2=".9" y2=".8" gradientUnits="objectBoundingBox"><stop stopColor="#0c122b"/><stop offset=".59" stopColor="#222044"/><stop offset="1" stopColor="#35213e"/></linearGradient>
        <linearGradient id="floor" x2="0" y2="1"><stop stopColor="#27203b"/><stop offset="1" stopColor="#0a1021"/></linearGradient>
        <linearGradient id="desk" x2="0" y2="1"><stop stopColor="#996247"/><stop offset="1" stopColor="#4e303a"/></linearGradient>
        <linearGradient id="hood" x2=".8" y2="1"><stop stopColor="#735378"/><stop offset=".55" stopColor="#463453"/><stop offset="1" stopColor="#251e39"/></linearGradient>
        <linearGradient id="case" x2=".9" y2="1"><stop stopColor="#b89b83"/><stop offset=".4" stopColor="#887976"/><stop offset="1" stopColor="#574956"/></linearGradient>
        <radialGradient id="amber"><stop stopColor="#ffb347" stopOpacity=".65"/><stop offset=".38" stopColor="#fc9250" stopOpacity=".25"/><stop offset="1" stopColor="#f88754" stopOpacity="0"/></radialGradient>
        <radialGradient id="phosphor"><stop stopColor="#3dff83" stopOpacity=".41"/><stop offset="1" stopColor="#31ff7c" stopOpacity="0"/></radialGradient>
        <radialGradient id="glass"><stop stopColor="#17422d"/><stop offset=".76" stopColor="#0d3023"/><stop offset="1" stopColor="#061711"/></radialGradient>
        <pattern id="pixel" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 4.5h5" stroke="#090b16" strokeOpacity=".3"/></pattern>
        <pattern id="quilt" width="50" height="42" patternUnits="userSpaceOnUse"><path d="M0 22 25 0l25 22-25 20Z" fill="none" stroke="#7b678d" strokeOpacity=".34" strokeWidth="2"/><path d="M21 21h8m-4-4v8" stroke="#b690a7" strokeOpacity=".35" strokeWidth="2"/></pattern>
        <filter id="room-grain"><feTurbulence type="fractalNoise" baseFrequency=".57" numOctaves="3" seed="79" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
        <clipPath id="window"><path d="M68 104h329v291H68z"/></clipPath>
      </defs>
      <path fill="url(#wall)" d="M0 0h1440v900H0z"/>
      <path fill="#1c1934" d="m1174 0 266 57v599l-266-46z"/>
      <path fill="#302740" d="M1169 0h6v619h-6zM0 93 1171 40v4L0 101z"/>
      <path fill="#15162c" d="M0 598h1170l270 47v23l-271-46L0 635z"/>
      <path fill="url(#floor)" d="m0 635 1170-13 270 46v232H0z"/>
      <g fill="none" stroke="#5c4057" strokeOpacity=".46" strokeWidth="3"><path d="m68 900 442-269m-119 269 250-271m21 271 100-270m160 270-38-273m299 273-159-275m346 275-243-276M0 729l1197-27 243 57M0 808l1267-35 173 39"/></g>
      <ellipse cx="823" cy="554" rx="497" ry="373" fill="url(#amber)" opacity=".43"/>
      <path fill="#0c1026" d="M51 89h363v324H51z"/><path fill="#514265" d="M59 97h348v307H59z"/>
      <g clipPath="url(#window)">
        <path fill="#111d41" d="M66 103h332v293H66z"/>
        <path fill="#25355c" d="M65 269h335v126H65z"/>
        <path fill="#303c65" d="M65 290h335v105H65z"/>
        {stars.map((s) => <rect key={s.x} x={s.x} y={s.y} width={s.size} height={s.size} fill="#b7b9ec" opacity={s.size === 3 ? '.8' : '.48'}/>)}
        <path fill="#d2c9ed" d="M305 136h16v5h10v8h6v23h-6v9h-9v5h-22v-5h-9v-9h-5v-20h5v-9h14z"/>
        <path fill="#a8a6d0" d="M305 136h16v5h-16zM290 166h10v10h9v10h-9v-5h-9zM323 153h8v6h-8z"/>
        <path fill="#192745" d="M69 345h27v-23h13v-17h9v17h26v31h16v-17h31v-23h8v23h25v15h24v-31h37v29h18v-52h23v-10h9v10h15v47h19v-33h29v86H69z"/>
        <path stroke="#df9b6c" strokeWidth="3" opacity=".63" d="M107 330h3m13 9h3m43 7h3m13 12h3m73-25h3m9 12h3m35-33h3m12 0h3m-18 12h3m12 0h3m49 7h3"/>
        <path fill="#111a36" d="M68 366h332v30H68z"/>
      </g>
      <path fill="#322842" d="M222 99h14v306h-14zM62 253h343v11H62z"/><path fill="#5c4d71" d="M223 100h4v306h-4zM62 252h343v3H62zM47 399h377v12H47z"/><path fill="#241d36" d="M47 411h377v10H47z"/>
      <path fill="#23213e" d="M0 79h69l-9 71 15 78-12 88 14 98-77 21zM370 78h65l18 354-49-14 10-95-15-92 9-82z"/>
      <path fill="#363052" d="M12 83h12L14 198l11 107-5 122H10l5-124L5 197zm399 0h8l13 341-10-3-7-143-5-54 4-82z"/>
      <path fill="#5b4b69" d="M0 74h448v5H0z"/>
      <g opacity=".93">
        <path fill="#120e23" d="m524 115 117-9 10 159-117 7z"/><path fill="#59405d" d="m530 118 105-8 10 151-107 7z"/><path fill="#262442" d="m536 124 94-7 9 134-95 8z"/>
        <path fill="#9f647f" d="m546 137 71-5v5l-71 5z"/><circle cx="585" cy="180" r="25" fill="#734e72"/><path fill="#ba788b" d="m555 196 62-46 5 5-62 46z"/><path stroke="#a57c93" strokeWidth="3" d="m553 230 63-5m-62 12 41-4"/>
        <path fill="#1a162a" d="m943 101 151 13-13 184-151-10z"/><path fill="#5a4160" d="m946 105 144 12-14 176-142-11z"/><path fill="#30263f" d="m951 111 133 12-12 162-133-9z"/>
        <text x="955" y="146" fill="#d69d96" fontFamily="monospace" fontWeight="bold" fontSize="17" transform="rotate(4 955 146)">STAR SIGNAL</text>
        <path fill="#ad6e84" d="m1017 160 12 25 26 14-29 4-18 34-4-28-28-14 28-8z"/><path fill="#d18d97" d="m1017 160 4 35-13 42-4-28-28-14 28-8z"/>
        <path stroke="#a77991" strokeWidth="3" d="m954 251 100 7m-101 1 61 4"/>
        <path fill="#72596c" d="m946 103 22 1-2 7-21-1zM1067 113l23 3-1 7-22-2z"/>
      </g>
      <g>
        <path fill="#20172d" d="m1190 280 249 39v23l-249-45z"/><path fill="#674354" d="m1181 272 259 43v10l-259-43z"/><path fill="#442f47" d="m1181 282 259 43v10l-259-43z"/>
        {[['1198','205','#784d65'],['1215','185','#4b546c'],['1235','211','#925d59'],['1253','196','#67435d'],['1282','205','#786478'],['1301','231','#45546d']].map(([x,y,c], i) => <g key={x} transform={`translate(${x} ${y}) skewY(9)`}><path fill={c} d={`M0 0h${i === 4 ? 19 : 15}v${276 + (Number(x)-1198)*.16-Number(y)}H0z`}/><path stroke="#ce9a99" opacity=".53" strokeWidth="2" d="M3 8h8M3 20h8"/></g>)}
        <path fill="#5a3a50" d="m1352 259 58 10v39l-58-10z"/><path fill="#332b46" d="m1358 265 46 9v26l-46-8z"/><circle cx="1380" cy="282" r="8" fill="#8c6478"/>
        <path fill="#1c182e" d="m1210 412 230 46v23l-230-51z"/><path fill="#684555" d="m1203 401 237 51v13l-237-52z"/>
        <path fill="#342740" d="m1300 352 67 14v63l-67-14z"/><path fill="#986270" d="m1305 358 55 12v48l-55-11z"/><path fill="#413450" d="m1310 364 45 9v38l-45-9z"/><path fill="#b48185" d="m1314 394 13-9 8 7 11-7 9 15v11l-41-9z"/>
      </g>
      <ellipse cx="665" cy="402" rx="245" ry="228" fill="url(#amber)" className="motion-safe:animate-[lamp_6s_infinite]"/>
      <path fill="#302136" d="M578 549h624v19H578z"/><path fill="#362636" d="M608 561h34l-17 256h-26zm537 2h31l20 242h-25z"/><path fill="#6e4144" d="M609 566h12l-14 249h-8zm541 3h11l20 230h-9z"/>
      <path fill="#312239" d="M620 578h533v69H620z"/><path fill="#573341" d="M631 587h508v34H631z"/>
      <path fill="url(#desk)" d="M585 495h539l87 49H552z"/><path fill="#85504a" d="M552 544h659v21H552z"/><path fill="#c18462" d="M555 544h650v4H555z"/>
      <path stroke="#bc845f" strokeOpacity=".43" strokeWidth="2" d="M591 513h570M580 531h609m-503-24h250m-339 12h208m203 11h143"/>
      <g>
        <path fill="#39283a" d="M616 511h69l15 12h-90z"/><path fill="#82604e" d="M616 506h65l16 13h-87z"/><path fill="#ceb08c" d="M618 507h62l5 4h-70z"/>
        <path d="m646 507 5-92 33-52-20-25" fill="none" stroke="#442b35" strokeWidth="13"/><path d="m646 506 5-91 32-52-20-25" fill="none" stroke="#bd805c" strokeWidth="5"/>
        <path fill="#8c544d" d="m635 311 31-6 21 13 13 48h-98l11-33z"/><path fill="#d79664" d="m635 311 31-6 10 7-38 4-20 19-9 24h-6l10-26z"/><path fill="#f9bd7d" d="M603 361h97v10h-97z"/><path fill="#ffe0ac" d="M616 365h67v4h-67z"/>
        <path fill="#724851" d="M678 471h29v38h-29z"/><path fill="#b67a6d" d="M680 473h5v34h-5z"/><path fill="none" stroke="#96605e" strokeWidth="4" d="M705 479h11v14h-11"/>
      </g>
      <ellipse cx="833" cy="379" rx="213" ry="166" fill="url(#phosphor)" opacity=".52" className="motion-safe:animate-[lamp_4s_infinite]"/>
      <g>
        <path fill="#332b3b" d="m910 278 53 29v144l-36 24-16-33z"/>
        <path fill="#685766" d="m911 279 51 28v142l-30 14-20-25z"/>
        <path stroke="#463a4c" strokeWidth="4" d="m937 318 19 6m-19 2 19 6m-19 2 19 6m-19 2 19 6m-19 2 19 6"/>
        <path fill="#282535" d="M791 452h95v37h-95z"/><path fill="#7c696c" d="M789 454h92v30h-92z"/><path fill="#a08677" d="M776 482h118l17 13H761z"/>
        <path fill="#3e3446" d="M724 293l16-17h181l17 15v157l-15 16H740l-16-16z"/>
        <path fill="url(#case)" d="m728 293 13-13h178l14 12v153l-13 13H742l-14-12z"/>
        <path fill="#d1ad8a" d="m731 294 12-12h176l6 6H745l-11 9v141l-4 5z"/>
        <path fill="#473d49" d="M751 294h157l15 13v115l-14 16H752l-15-15V308z"/>
        <path fill="#182b25" d="M755 298h151l12 11v110l-12 13H756l-14-13V310z"/>
        <path fill="url(#glass)" d="M755 301h149l11 10v107l-11 11H757l-11-11V312z"/>
        <path fill="none" stroke="#61e99a" strokeOpacity=".36" strokeWidth="2" d="M755 302h148l10 10v104l-10 11H757l-10-10V313z"/>
        <MonitorCommands/>
        <path fill="url(#pixel)" d="M746 310h168v110H746z"/>
        <path fill="#3e3445" d="M762 444h27v5h-27zM894 442h19v10h-19z"/><path fill="#83ff99" d="M900 445h5v4h-5z"/>
        <path fill="#4e3c49" d="m776 499 122-2 43 29-3 7-174 1-9-10z"/>
        <path fill="#a48a78" d="m777 499 119-2 39 28-174 1z"/>
        <path stroke="#554450" strokeWidth="3" d="M778 506h124m-130 5h137m-141 5h147m-154 5h161"/><path stroke="#74616a" strokeWidth="2" d="m793 501-14 21m27-21-10 22m23-22-6 22m18-22-2 22m15-22 2 22m10-22 6 22m7-22 9 22m3-22 14 22"/>
        <path fill="#433442" d="M949 511h36l14 10v9h-49l-10-9z"/><path fill="#b0927d" d="M949 510h35l14 10h-56z"/>
      </g>
      <g>
        <path fill="#242138" d="m972 599 109-46 67 76-8 62-26 38h-123l-38-41z"/>
        <path fill="#3d344b" d="m973 617 113 13 54 34-16 40-44 17-96-12-20-26z"/>
        <path fill="#242137" d="M1039 707h24v86h-24z"/><path fill="#56465a" d="M1040 706h9v73h-9z"/><path fill="#29243b" d="m1048 775 15 6 92 34-5 12-93-20-74 27-6-9 61-36z"/>
        <path fill="#252035" d="m1012 616-31 60-36 91-47 9-17-11 57-104 20-60z"/><path fill="#52405c" d="m981 632-22 54-27 63-18 10 40-97 14-29z"/>
        <path fill="#392f49" d="m1034 617 20 32-29 36-67 7-72 75-30-6 42-79 38-53z"/><path fill="#574565" d="m1019 632 5 15-18 20-72 12-65 78-10 2 38-71 40-43z"/>
        <path fill="#251c30" d="m855 754 31 9-5 16-17 12-54-4-7-10 9-11z"/><path fill="#745269" d="m853 756 25 8-10 10-58 6 4-11z"/>
        <path fill="#241c31" d="m912 764 33 1 2 16-20 12-43 1-10-9 7-10z"/><path fill="#77536a" d="m912 765 30 3-12 10-49 7 5-11z"/>
        <path fill="#3a293d" d="m1005 425 30 14 58 30 30 57 9 99-45 38-114-6-15-42 14-121z"/>
        <path fill="url(#hood)" d="m1015 435 28 13 47 25 24 52 9 98-37 31-104-7-18-36 18-117z"/>
        <path fill="#927083" d="m1009 447 27 7 39 20-11 10-27-11-35 17-18 25-7-12 21-38z"/>
        <path fill="#57405e" d="m1035 454 54 18 13 25-16 31-55-5-26-35z"/><path fill="#352a44" d="m1041 477 39-5 18 22-15 26-42-5-23-21z"/><path fill="#755878" d="m1039 479 41-4 12 12-10 6-42 3-15-8z"/>
        <path fill="#281c30" d="m975 386 19-40 32-10 39 12 18 35-6 32-21 15-1 28-23 16-32-21 3-25-21-3-8-18-11-8z"/>
        <path fill="#9c6062" d="m988 377 28-14 36 13 14 28-13 21-6 23 5 8-20 12-23-17 3-24-26-5-5-16-12-8 12-9z"/>
        <path fill="#cf8d75" d="m988 378 19-9 27 6-22 11-10 12-21 3-10-3 11-8zm-6 27h14l6 14-13-2z"/>
        <path fill="#614054" d="m1016 384 27-4 17 15-8 21-15 6 1 15-21 16-7-5 3-23-9-8 7-13z"/>
        <path fill="#292235" d="m976 379 11-26 15-8 6-10 42 3 20 11 8 17 9 8-5 24-10 17-15 9-9-16 8-12-8-9-13 3-9 15-10-3 3-18-12 1-12-9-15 8z"/>
        <path fill="#654759" d="m982 371 13-17 16-5 11-7 25 2 17 9 9 14-14-6-18-7-22 4-19 10z"/>
        <path fill="#87616b" d="m987 366 10-11 22-8 14 1-17 5-15 8z"/>
        <path fill="#251e30" d="M986 391h9v3h-9z"/><path fill="#a0bc89" d="M986 392h3v2h-3z"/>
        <path fill="#493553" d="m999 499 20 14-12 35-47 20-58-17-5-18 58 5 24-29z"/>
        <path fill="#785b77" d="m992 506 18 10-9 22-42 17-57-14-3-7 55 6 27-27z"/>
        <path fill="#a46c6c" d="m908 531-15-9-26-5-17 7 5 8 20 1 15 12 14 1z"/><path fill="#cd8b76" d="m851 524 15-5 22 4 5 6-23-3-16 4z"/>
        <path fill="#4b3856" d="m1063 527 22 11 22 44 3 47-26 22-42-4 27-22-4-48-24-36z"/>
        <path fill="#29243a" d="m1098 586 22-12 22 17-7 63-40 37-67 7-21-18 64-28z"/>
        <path fill="#53435c" d="m1101 589 17-8 16 13-7 50-38 31-58 11-12-5 62-23z"/>
        <path fill="#6e566a" d="m1100 591 19-9 11 9-16 2-12 13-13 42-8 5z"/>
      </g>
      <g>
        <path fill="#242139" d="M0 505h121l45 94 305 61 97 76v110L0 896z"/>
        <path fill="#433452" d="M0 548h117l42 54 320 58 83 78-2 48L0 844z"/>
        <path fill="#5a486a" d="m0 607 124-8 348 67 84 74L0 792z"/>
        <path fill="url(#quilt)" d="m0 607 124-8 348 67 84 74L0 792z"/>
        <path fill="#35304e" d="m0 681 122-22 223 26 59 26-404 49z"/>
        <path fill="#514662" d="m0 669 123-19 208 24 73 37-44 5-53-26-201-21L0 690z"/>
        <path fill="#706078" d="m4 605 23-34 89-5 76 41 5 22-30 16-111-7L0 624z"/>
        <path fill="#9b8498" d="m6 603 23-28 86-5 72 39-20 18-113-5z"/>
        <path fill="#85718a" d="m6 602 45 14 90 6 40-14 9 8-24 20-114-7-51-15z"/>
        <path fill="#6f5671" d="m0 785 558-49v8L0 799z"/>
      </g>
      <g transform="translate(1210 693)"><path fill="#372a41" d="m0 25 172-16 58 37v89L61 159 0 113z"/><path fill="#6b4a5b" d="m0 25 172-16 58 37-166 20z"/><path fill="#503b51" d="M64 66v93l166-24V46z"/><path fill="#332d46" d="m45 24 123-12 34 24-124 16z"/><path fill="#987386" d="m56 24 111-10 26 19-114 13z"/></g>
      <path fill="url(#pixel)" opacity=".39" d="M0 0h1440v900H0z"/>
      <path filter="url(#room-grain)" opacity=".14" style={{mixBlendMode:'soft-light'}} d="M0 0h1440v900H0z"/>
    </svg>
  )
}
