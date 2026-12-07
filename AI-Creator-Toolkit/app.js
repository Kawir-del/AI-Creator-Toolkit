const $ = (id) => document.getElementById(id);
const storageKey = 'ai-creator-toolkit-plans-v1';
let toastTimer;
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1800)}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function copyText(text){try{await navigator.clipboard.writeText(text);toast('Copied to clipboard')}catch{toast('Clipboard unavailable in this browser')}}
function addCopyButton(container,text){const wrap=document.createElement('div');wrap.className='script-actions';const btn=document.createElement('button');btn.className='copy-btn';btn.textContent='Copy result';btn.addEventListener('click',()=>copyText(text));wrap.append(btn);container.append(wrap)}
function setOutput(id,html){$(id).innerHTML=html}
function requireText(id,label){const value=$(id).value.trim();if(!value){toast(`Please enter ${label.toLowerCase()}`);$(id).focus();return null}return value}

document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(t=>{const active=t===tab;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active))});
  document.querySelectorAll('.tool-panel').forEach(p=>{const active=p.id===`panel-${tab.dataset.tab}`;p.classList.toggle('active',active);p.hidden=!active});
}));

const hookTemplates={
 curiosity:[
  t=>`The surprising truth about ${t} that most people never hear.`,
  t=>`Everyone is talking about ${t}, but almost nobody is asking this question.`,
  t=>`What if everything you thought you knew about ${t} was only half the story?`,
  t=>`This one detail could completely change how you see ${t}.`,
  t=>`Before you scroll past ${t}, here's the part worth understanding.`
 ],
 bold:[
  t=>`Stop overlooking the most important part of ${t}.`,
  t=>`${t}: here's what actually matters.`,
  t=>`Let's get straight to the point about ${t}.`,
  t=>`You don't need more noise. You need to understand ${t}.`,
  t=>`Here's the reality of ${t}, without the hype.`
 ],
 story:[
  t=>`It started with a simple idea. Here's how ${t} became a story worth knowing.`,
  t=>`At first, nobody expected much from ${t}. Then things changed.`,
  t=>`Every big story has a turning point. This is the one behind ${t}.`,
  t=>`To understand ${t}, you need to go back to the beginning.`,
  t=>`One decision changed the direction of ${t}. Here's why.`
 ],
 educational:[
  t=>`Let's break down ${t} in a way that finally makes sense.`,
  t=>`Here are three things to understand about ${t}.`,
  t=>`The beginner-friendly guide to understanding ${t}.`,
  t=>`What is ${t}, and why should you care?`,
  t=>`By the end of this video, you'll understand the basics of ${t}.`
 ]
};
$('make-hooks').addEventListener('click',()=>{
 const topic=requireText('hook-topic','a video topic');if(!topic)return;
 const tone=$('hook-tone').value;const platform=$('hook-platform').value;
 const hooks=hookTemplates[tone].map(fn=>fn(topic));
 setOutput('hook-output',`<div class="result-list">${hooks.map((h,i)=>`<div class="result-item"><span class="result-number">0${i+1}</span><span class="result-text">${escapeHTML(h)}</span><button class="copy-btn" data-copy="${i}">Copy</button></div>`).join('')}</div>`);
 $('hook-count').textContent=`${hooks.length} · ${platform}`;
 document.querySelectorAll('#hook-output [data-copy]').forEach(btn=>btn.addEventListener('click',()=>copyText(hooks[Number(btn.dataset.copy)])));
});

$('make-script').addEventListener('click',()=>{
 const topic=requireText('script-topic','a video topic');if(!topic)return;
 const length=Number($('script-length').value),audience=$('script-audience').value.trim()||'a general audience';
 const parts=[
  ['HOOK · 0–5 SEC',`Open with a surprising question or clear statement about ${topic}. Give viewers a reason to keep watching.`],
  ['CONTEXT · 5–15 SEC',`Set the scene in simple language. Explain what ${topic} is and why it matters to ${audience}.`],
  ['MAIN VALUE · 15–'+Math.round(length*.72)+' SEC',`Share two or three useful points about ${topic}. Support each point with a concrete example, fact, or short explanation. Avoid claims you cannot verify.`],
  ['PAYOFF · '+Math.round(length*.72)+'–'+Math.round(length*.9)+' SEC',`Summarise the most useful takeaway. Connect it back to the opening hook.`],
  ['CALL TO ACTION · FINAL SECONDS',`Invite viewers to share their perspective, save the video, or follow for more explainers.`]
 ];
 const full=parts.map(([h,p])=>`${h}\n${p}`).join('\n\n');
 setOutput('script-output',parts.map(([h,p])=>`<div class="script-block"><strong>${escapeHTML(h)}</strong><p>${escapeHTML(p)}</p></div>`).join(''));
 addCopyButton($('script-output'),`VIDEO SCRIPT OUTLINE: ${topic}\nAudience: ${audience}\n\n${full}`);
});

$('make-prompt').addEventListener('click',()=>{
 const subject=requireText('prompt-subject','what you want to create');if(!subject)return;
 const type=$('prompt-type').value,style=$('prompt-style').value;
 const prompt=`Create a ${type.toLowerCase()} featuring: ${subject}.\n\nVisual direction: ${style}.\nComposition: clear subject, intentional framing, balanced visual hierarchy, and a background that supports the subject without distracting from it.\nLighting and detail: coherent lighting, realistic textures, carefully considered details, and consistent visual continuity.\nQuality: polished, high quality, visually clear, and suitable for a professional creator workflow.\nAvoid: unwanted text, watermarks, distorted objects, inconsistent details, and unnecessary visual clutter.\n\nKeep the result faithful to the described subject. Do not add factual labels, logos, or identifiable real people unless they are supplied or specifically authorised.`;
 setOutput('prompt-output',`<div class="script-block"><p>${escapeHTML(prompt)}</p></div>`);
 addCopyButton($('prompt-output'),prompt);
});

function loadPlans(){try{return JSON.parse(localStorage.getItem(storageKey)||'[]')}catch{return []}}
function savePlans(plans){localStorage.setItem(storageKey,JSON.stringify(plans))}
function renderPlans(){
 const plans=loadPlans();$('plan-count').textContent=`${plans.length} ${plans.length===1?'ITEM':'ITEMS'}`;
 if(!plans.length){setOutput('plan-list','<div class="empty-state">No ideas yet. Add your first one above.</div>');return}
 setOutput('plan-list',plans.map((p,i)=>`<div class="plan-item"><div><strong>${escapeHTML(p.title)}</strong><div class="plan-meta">${escapeHTML(p.platform)} · ${p.date?escapeHTML(p.date):'No date set'}</div></div><div class="plan-right"><span class="status">${escapeHTML(p.status)}</span><button class="small-btn" data-delete="${i}" aria-label="Delete ${escapeHTML(p.title)}">Delete</button></div></div>`).join(''));
 document.querySelectorAll('[data-delete]').forEach(btn=>btn.addEventListener('click',()=>{const updated=loadPlans();updated.splice(Number(btn.dataset.delete),1);savePlans(updated);renderPlans();toast('Idea removed')}));
}
$('plan-form').addEventListener('submit',e=>{
 e.preventDefault();const title=requireText('plan-title','a content idea');if(!title)return;
 const plans=loadPlans();plans.push({title,date:$('plan-date').value,platform:$('plan-platform').value,status:$('plan-status').value});
 savePlans(plans);$('plan-title').value='';$('plan-date').value='';renderPlans();toast('Added to your planner');
});
renderPlans();
