const TYPES = {
  denpa:{label:'Denpa-Delusional',color:'#28a9e2',tag:'Reality is negotiable. His conviction is not.',desc:'This pattern leans toward unusual internal logic, distorted interpretation, performed instability, worship, or behavior that feels disconnected from ordinary social reality. In this quiz, “Denpa” is a fictional trope family, not a clinical label.'},
  possessive:{label:'Possessive',color:'#e04a28',tag:'Love, translated into ownership.',desc:'This pattern centers on possession: controlling circumstances, removing interference, monitoring, collecting, or trying to make the relationship impossible to escape. The goal is less “stay close to me” and more “eliminate every variable that could take you away.”'},
  shackling:{label:'Shackling',color:'#7973c8',tag:'He does not need to own the world. He needs you tied to his.',desc:'This pattern is driven by dependency, jealousy, overprotection, enforced closeness, and fear of difference or separation. It often looks softer than pure possession because the character wants an ongoing bond,but that bond can become suffocating.'},
  intoxicated:{label:'Intoxicated',color:'#f18d16',tag:'Hopelessly, spectacularly drunk on love.',desc:'This pattern is devotion-forward rather than control-forward: self-sacrifice, idealized romance, ecstatic fixation, bold pursuit, fantasy, or adoration so intense that ordinary priorities disappear. It can be absurdly sweet, absurdly alarming, or both.'},
  lovehate:{label:'Love-Hate',color:'#557c45',tag:'Affection and resentment have become impossible to separate.',desc:'This pattern grows from conflict, betrayal, fixation on a past version of someone, resentment, or the urge to “correct” the person one cannot stop caring about. Love does not disappear; it curdles, competes, or hides inside hostility.'}
};

const Q = [
{q:'Someone openly flirts with his love interest. What bothers him most?',a:[
['That another person now exists inside “their” space.',{possessive:3,shackling:1},['Removing Nuisances','Absolute Isolation']],
['The possibility that she may actually prefer someone else.',{shackling:3,possessive:1},['Easily Jealous']],
['Nothing. Other people barely register when she is present.',{intoxicated:3},['Love is Blind']],
['He interprets the flirting as proof of a secret test meant for him.',{denpa:3,intoxicated:1},['Blurring Fantasy and Reality']],
['He hates that she can inspire feelings in people he despises.',{lovehate:3,possessive:1},['Obsession Born From Hatred']]
]},
{q:'He gives her a gift. What is the hidden motive?',a:[
['To make daily life easier until she starts relying on him for everything.',{shackling:3},['Self-Imposing','Dependency']],
['To see her smile. He expects nothing back and may never reveal what he sacrificed.',{intoxicated:3},['Self-Sacrificing']],
['To establish that he knows her better than anyone else does.',{possessive:2,shackling:1},['Monitoring']],
['Because the object has a symbolic meaning only he fully understands.',{denpa:3},['Self-Contained']],
['It is exactly what an earlier, “better” version of her would have loved.',{lovehate:3},['Beautiful Memories']]
]},
{q:'She says, clearly, “I do not love you.” His first internal response is…',a:[
['“She is frightened. Her words do not reflect what is really happening.”',{denpa:4},['Blurring Fantasy and Reality']],
['“Then I need to remove whatever is making her say that.”',{possessive:4},['Controlling']],
['“What do I have to become so she will never leave?”',{shackling:3},['Matching','Easily Lonely']],
['“That hurts, but loving her is still enough for me.”',{intoxicated:3},['Rabid Fan']],
['“I knew it. I love her and I hate her for making me love her.”',{lovehate:4},['Internal Conflict']]
]},
{q:'He notices she has changed a lot since they first met.',a:[
['He misses the version of her preserved in his memories and resents the change.',{lovehate:4},['Beautiful Memories']],
['He adapts obsessively, learning every new habit so nothing escapes him.',{possessive:3},['Keeping Tabs']],
['He tries to change himself too so they will remain alike.',{shackling:3},['Matching']],
['Every version of her is perfect because it is her.',{intoxicated:3,denpa:1},['Rabid Fan','Faults Viewed Favourably']],
['He simply edits the story in his head until the changes “fit.”',{denpa:4},['Blurring Fantasy and Reality']]
]},
{q:'What would his room reveal?',a:[
['A meticulously organized archive of small things connected to her.',{possessive:4},['Collector']],
['Pairs of matching items, prepared long before she agreed to any of it.',{shackling:4},['Matching']],
['A romantic shrine of letters, keepsakes, and overblown declarations.',{intoxicated:3,denpa:1},['Rabid Fan','Worshipping']],
['Evidence of private rituals or habits that make sense only inside his head.',{denpa:4},['Self-Contained']],
['Old photos and reminders of how she “used to be.”',{lovehate:4},['Beautiful Memories']]
]},
{q:'She is sick for a week. How does he respond?',a:[
['He takes over every practical need until she cannot do anything without him.',{shackling:4},['Self-Imposing','Overprotective']],
['He quietly exhausts himself helping and hides the cost from her.',{intoxicated:4},['Self-Sacrificing','Gon the Little Fox']],
['He uses the opportunity to control visitors, information, and access to her.',{possessive:4},['Controlling','Monitoring']],
['He becomes convinced her illness has a special meaning for their relationship.',{denpa:3},['Imposing Ideals']],
['Part of him is disturbed by how much he loves seeing her vulnerable.',{lovehate:4},['I Love How Pitiful You Are']]
]},
{q:'What scares him most about a relationship?',a:[
['Uncontrolled outside variables.',{possessive:4},['Controlling']],
['Being left alone.',{shackling:4},['Easily Lonely']],
['Discovering that “true love” is not as absolute as he imagined.',{intoxicated:3},['Fantasising']],
['Reality contradicting the private logic he has built.',{denpa:4},['Blurring Fantasy and Reality']],
['Realizing he cannot return to the way things used to be.',{lovehate:4},['Beautiful Memories']]
]},
{q:'She asks for more independence.',a:[
['He supports it,even if it hurts,because devotion is not ownership.',{intoxicated:4},['Self-Sacrificing']],
['He smiles, agrees, then quietly makes independence impractical.',{shackling:4},['Self-Imposing']],
['He treats independence as a threat that has to be neutralized.',{possessive:4},['Controlling']],
['He cannot understand why she would ask; in his mind they are already one unit.',{denpa:3,shackling:1},['Blurring Fantasy and Reality']],
['He says she has become someone he barely recognizes.',{lovehate:4},['Beautiful Memories']]
]},
{q:'His romantic ideal is closest to…',a:[
['A sealed world for exactly two people.',{possessive:4,shackling:1},['Adam and Eve','Absolute Isolation']],
['Being indispensable to each other forever.',{shackling:4},['Dependency']],
['A grand, fated love story that conquers everything.',{intoxicated:4},['Fantasising','Princess Love Interest']],
['A bond that proves his strange worldview was right all along.',{denpa:4},['Imposing Ideals']],
['A perfect version of love that he is constantly trying to recover or repair.',{lovehate:4},['Pursuit of Perfection']]
]},
{q:'When he gets jealous, what does he actually do?',a:[
['Tracks patterns, people, and details before acting.',{possessive:3},['Keeping Tabs']],
['Gets clingier and needs reassurance immediately.',{shackling:4},['Easily Jealous','Easily Lonely']],
['Barely notices the rival because he is too focused on her.',{intoxicated:3},['Love is Blind']],
['Invents an explanation that preserves his preferred reality.',{denpa:4},['Blurring Fantasy and Reality']],
['Acts cold because anger is easier to tolerate than affection.',{lovehate:4},['Internal Conflict']]
]},
{q:'He wants to be remembered by her. His instinct is…',a:[
['Become impossible to ignore, even if the memory is unpleasant.',{possessive:4},['Making an Impression','Attention-Seeking']],
['Be the one person she always turns to.',{shackling:4},['Contact','Dependency']],
['Do something dramatically romantic and embarrassing.',{intoxicated:4},['Forthright']],
['Stage a strange persona so she can never quite figure him out.',{denpa:4},['Actor']],
['Leave a mark tied to a grievance she will never forget.',{lovehate:4},['Vengeful']]
]},
{q:'Which sentence sounds most like him?',a:[
['“You do not need anyone who complicates things for us.”',{possessive:4},['Removing Nuisances']],
['“Let me handle it. You should not have to worry about anything.”',{shackling:4},['Overprotective','Self-Imposing']],
['“I would do anything for you. I mean anything.”',{intoxicated:4},['Rabid Fan']],
['“You call it impossible because you cannot see what I see.”',{denpa:4},['Blurring Fantasy and Reality']],
['“I wish I could hate you enough to stop caring.”',{lovehate:4},['Internal Conflict']]
]},
{q:'A close friend warns her that something is off about him.',a:[
['He begins quietly discrediting or removing the friend from the picture.',{possessive:4},['Removing Nuisances']],
['He becomes extra useful and sweet so she chooses him over the friend.',{shackling:4},['Self-Imposing']],
['He takes it as proof that outsiders cannot understand their love.',{intoxicated:3,denpa:1},['Fantasising']],
['He decides the friend is part of a larger pattern only he understands.',{denpa:4},['Imposing Ideals']],
['He resents her for listening, then resents himself for resenting her.',{lovehate:4},['Internal Conflict']]
]},
{q:'How does he handle her flaws?',a:[
['He may genuinely stop perceiving them as flaws.',{denpa:3,intoxicated:2},['Faults Viewed Favourably']],
['He accepts them because loving her matters more than judging her.',{intoxicated:4},['Rabid Fan']],
['He tries to manage them because unpredictability threatens the relationship.',{possessive:4},['Controlling']],
['He compensates for them until she becomes dependent on him.',{shackling:4},['Self-Imposing']],
['He fixates on the one flaw preventing her from being “perfect.”',{lovehate:4},['Pursuit of Perfection']]
]},
{q:'He finds out she kept a harmless secret.',a:[
['The secrecy itself infuriates him because information is control.',{possessive:4},['Monitoring']],
['He panics that secrecy means emotional distance.',{shackling:4},['Easily Jealous']],
['He turns it into a romantic mystery and becomes weirdly excited.',{intoxicated:3},['Fantasising']],
['He supplies his own explanation and treats it as fact.',{denpa:4},['Blurring Fantasy and Reality']],
['He keeps bringing it up because hurt has become part of the attachment.',{lovehate:4},['Vengeful']]
]},
{q:'If he could choose one “proof of love,” he would want…',a:[
['Exclusive access to her life.',{possessive:4},['Absolute Isolation']],
['Mutual dependence.',{shackling:4},['Dependency']],
['A dramatic declaration that confirms their fate.',{intoxicated:4},['Confirmation of Love']],
['Acceptance of the strange rules governing his world.',{denpa:4},['Imposing Ideals']],
['An apology that somehow repairs both love and resentment at once.',{lovehate:4},['Internal Conflict']]
]},
{q:'He has been rejected repeatedly. What keeps him going?',a:[
['A belief that her stated rejection cannot be the “real” truth.',{denpa:4},['Blurring Fantasy and Reality']],
['The conviction that persistence will eventually eliminate her alternatives.',{possessive:4},['Monitoring','Controlling']],
['Fear that stopping means losing all contact with her.',{shackling:4},['Contact']],
['Unshakable romantic faith that love will prevail.',{intoxicated:4},['Fantasising']],
['The rejection itself has fused anger to affection.',{lovehate:4},['Internal Conflict']]
]},
{q:'What makes his behavior hardest to notice at first?',a:[
['He observes more than he acts.',{possessive:2,denpa:1},['Observing']],
['His caretaking looks genuinely helpful.',{shackling:3},['Self-Imposing']],
['His devotion looks like harmless romantic enthusiasm.',{intoxicated:3},['Rabid Fan']],
['He can perform normality when it benefits him.',{denpa:4},['Actor']],
['His resentment looks like ordinary dislike until the fixation becomes obvious.',{lovehate:4},['Obsession Born From Hatred']]
]},
{q:'She spends a month away from him.',a:[
['He builds systems to know what is happening even while absent.',{possessive:4},['Keeping Tabs']],
['He becomes emotionally unstable from the separation itself.',{shackling:4},['Easily Lonely']],
['He turns the distance into a dramatic romantic trial.',{intoxicated:4},['Fantasising']],
['His private rituals and imagined conversations intensify.',{denpa:4},['Self-Contained']],
['He broods over whether the distance proves she has changed or betrayed him.',{lovehate:4},['Vengeful']]
]},
{q:'What is his relationship to “sacrifice”?',a:[
['He sacrifices himself because serving her feels meaningful.',{intoxicated:4},['Self-Sacrificing']],
['He sacrifices his independence so she will become dependent too.',{shackling:3},['Dependency']],
['He sacrifices other relationships or obstacles to secure possession.',{possessive:4},['Removing Nuisances']],
['He treats sacrifice as part of a private doctrine or destiny.',{denpa:4},['Religious','Imposing Ideals']],
['He sacrifices the present trying to restore a past version of the relationship.',{lovehate:4},['Beautiful Memories']]
]},
{q:'A tiny routine between them changes unexpectedly.',a:[
['He wants the old routine restored because consistency feels like ownership.',{possessive:3},['Controlling']],
['He worries the change means she is pulling away.',{shackling:4},['Easily Jealous']],
['He makes the new routine into another romantic ritual.',{intoxicated:3},['Rabid Fan']],
['He insists the change has a hidden significance.',{denpa:4},['Imposing Ideals']],
['He becomes bitter because the old routine belonged to “better days.”',{lovehate:4},['Beautiful Memories']]
]},
{q:'What is the most dangerous misconception he could develop?',a:[
['That control is the same thing as safety.',{possessive:4},['Controlling']],
['That dependence is the same thing as intimacy.',{shackling:4},['Dependency']],
['That devotion excuses every extreme.',{intoxicated:4},['Rabid Fan']],
['That his interpretation outranks observable reality.',{denpa:4},['Blurring Fantasy and Reality']],
['That pain proves the relationship still matters.',{lovehate:4},['Internal Conflict']]
]},
{q:'How does he react when she praises someone else?',a:[
['He memorizes the person and starts investigating what makes them a threat.',{possessive:4},['Keeping Tabs']],
['He tries to become whatever she praised.',{shackling:4},['Matching']],
['He agrees enthusiastically because whatever she likes becomes interesting to him.',{intoxicated:3},['Rabid Fan']],
['He decides her praise confirms one of his private theories.',{denpa:4},['Imposing Ideals']],
['He mocks the person, then feels disgusted with himself for caring.',{lovehate:4},['Internal Conflict']]
]},
{q:'If the relationship ended permanently, which aftermath fits best?',a:[
['He cannot accept a world in which she is no longer “his.”',{possessive:4},['Deprived','Loss']],
['He unravels because being alone was the thing he feared most.',{shackling:4},['Easily Lonely']],
['He continues loving her from afar as if devotion itself is the relationship.',{intoxicated:4},['Rabid Fan']],
['He rewrites what happened until the ending means something else.',{denpa:4},['Blurring Fantasy and Reality']],
['Love hardens into vengeance or obsessive resentment.',{lovehate:4},['Vengeful']]
]},
{q:'Pick the detail that makes him feel the most “off.”',a:[
['He knows things she never told him.',{possessive:4},['Keeping Tabs']],
['He has quietly arranged his entire life around never being separated from her.',{shackling:4},['Contact','Dependency']],
['He speaks about love with the intensity of a religion or epic legend.',{intoxicated:3,denpa:1},['Deification','Fantasising']],
['He can be eerily sincere about something that plainly did not happen.',{denpa:4},['Blurring Fantasy and Reality']],
['His hatred contains far too much attention to be indifference.',{lovehate:4},['Obsession Born From Hatred']]
]},
{q:'Final question: what does he ultimately want?',a:[
['To remove every variable until she is unquestionably his.',{possessive:5},['Controlling','Absolute Isolation']],
['To make separation emotionally or practically impossible.',{shackling:5},['Dependency','Contact']],
['To love her with absolutely everything he has.',{intoxicated:5},['Rabid Fan','Self-Sacrificing']],
['To live inside a version of reality where his bond with her makes perfect sense.',{denpa:5},['Blurring Fantasy and Reality']],
['To resolve an obsession where love and resentment have become inseparable.',{lovehate:5},['Internal Conflict']]
]}
];

let idx=0, picks=[];
const $=s=>document.querySelector(s);
const screens={landing:$('#landing'),quiz:$('#quiz'),result:$('#result')};
function show(name){Object.values(screens).forEach(x=>x.classList.remove('active')); screens[name].classList.add('active'); window.scrollTo({top:0,behavior:'smooth'});}
function render(){const item=Q[idx]; $('#questionCounter').textContent=`QUESTION ${String(idx+1).padStart(2,'0')} / ${Q.length}`; $('#questionText').textContent=item.q; $('#progressBar').style.width=`${((idx)/Q.length)*100}%`; const box=$('#answers'); box.innerHTML=''; item.a.forEach((o,i)=>{const b=document.createElement('button'); b.className='answer'+(picks[idx]===i?' selected':''); b.innerHTML=`<span class="answer-index">${String.fromCharCode(65+i)}</span><span>${o[0]}</span>`; b.onclick=()=>choose(i); box.appendChild(b)}); $('#backBtn').style.visibility=idx?'visible':'hidden';}
function choose(i){picks[idx]=i; if(idx<Q.length-1){idx++;render()}else finish();}
function finish(){const scores={denpa:0,possessive:0,shackling:0,intoxicated:0,lovehate:0}; const traits={}; let escalation=0;
 picks.forEach((pick,qi)=>{if(pick==null)return; const [,pts,trs]=Q[qi].a[pick]; Object.entries(pts).forEach(([k,v])=>scores[k]+=v); trs.forEach(t=>traits[t]=(traits[t]||0)+1); if(['Keeping Tabs','Monitoring','Removing Nuisances','Making an Impression','Absolute Isolation','Controlling'].some(x=>trs.includes(x))) escalation++;});
 const ranked=Object.entries(scores).sort((a,b)=>b[1]-a[1]); const [primary,top]=ranked[0], [secondary,second]=ranked[1]; const max=Math.max(...Object.values(scores)); const total=Object.values(scores).reduce((a,b)=>a+b,0)||1; const t=TYPES[primary];
 $('#resultTitle').textContent=t.label; $('#resultTitle').style.color=t.color; $('#resultTagline').textContent=t.tag; $('#resultDescription').textContent=t.desc; $('#resultCode').textContent=`TYPE // ${String(['denpa','possessive','shackling','intoxicated','lovehate'].indexOf(primary)+1).padStart(2,'0')}`;
 const topTraits=Object.entries(traits).sort((a,b)=>b[1]-a[1]).slice(0,7).map(x=>x[0]); $('#traitList').innerHTML=topTraits.map(x=>`<span class="trait">${x}</span>`).join('');
 const bars=$('#scoreBars'); bars.innerHTML=''; ranked.forEach(([k,v])=>{const pct=Math.round((v/max)*100); const row=document.createElement('div');row.className='score-row';row.innerHTML=`<div class="score-label"><span>${TYPES[k].label}</span><span>${Math.round(v/total*100)}%</span></div><div class="score-track"><div class="score-fill" style="background:${TYPES[k].color};width:${pct}%"></div></div>`;bars.appendChild(row)});
 const closeness=top?Math.round(second/top*100):0; $('#secondaryResult').innerHTML=closeness>=82?`<strong>Hybrid tendency:</strong><br>${TYPES[secondary].label} is close behind at ${closeness}% of your primary score.`:`Secondary pull: <strong>${TYPES[secondary].label}</strong>.`;
 $('#stalkerAlert').hidden=escalation<6; show('result'); $('#progressBar').style.width='100%';
 window._lastResult={primary,secondary,topTraits,scores};}

$('#startBtn').onclick=()=>{idx=0;picks=[];render();show('quiz')};
$('#restartBtn').onclick=()=>{idx=0;picks=[];show('landing')};
$('#quitBtn').onclick=()=>{if(confirm('Leave this assessment and lose your current answers?')){idx=0;picks=[];show('landing')}};
$('#backBtn').onclick=()=>{if(idx>0){idx--;render()}};
$('#copyBtn').onclick=async()=>{const r=window._lastResult;if(!r)return;const text=`There’s Something Off About Him , ${TYPES[r.primary].label}\nSecondary: ${TYPES[r.secondary].label}\nTraits: ${r.topTraits.join(', ')}`; try{await navigator.clipboard.writeText(text);$('#copyBtn').textContent='Copied';setTimeout(()=>$('#copyBtn').textContent='Copy result',1200)}catch{alert(text)}};

document.querySelectorAll('[data-home]').forEach(x=>x.onclick=e=>{e.preventDefault();show('landing')});
const map=$('#mapDialog'), about=$('#aboutDialog'); document.querySelectorAll('[data-open-map]').forEach(x=>x.onclick=()=>map.showModal()); document.querySelectorAll('[data-close-map]').forEach(x=>x.onclick=()=>map.close()); document.querySelectorAll('[data-about]').forEach(x=>x.onclick=()=>about.showModal()); document.querySelectorAll('[data-close-about]').forEach(x=>x.onclick=()=>about.close());
