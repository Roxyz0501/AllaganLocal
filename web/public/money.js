export function cancelMoneyLoad(){seq++;controller?.abort();}
export function selectNavigation(view,key='all:gil',metric='count',listId=''){
 const kind=key.startsWith('retainer:')||key==='all:retainers'?'all:retainers':key.startsWith('points:')||key==='all:points'?'all:points':key.startsWith('list:')||key==='all:lists'?'all:lists':key.startsWith('item:')||key==='all:items'?'all:items':'';
 const price=['total','cash','market'].includes(metric);
 for(const button of document.querySelectorAll('.sidebar button.nav')){
  const active=view==='money'?(kind?button.dataset.moneyHistory===kind&&(kind!=='all:items'||!!button.dataset.itemMetric===price):button.dataset.view==='money'):view==='list'?button.dataset.list===listId:button.dataset.view===view;
  button.classList.toggle('active',active);
  if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
 }
}
const numberFormat=new Intl.NumberFormat('ja-JP');
const $=id=>document.getElementById(id),fmt=n=>n==null?'記録なし':numberFormat.format(n),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let originListener=null,lastQuery='',lastTag='';
const todayForInstant=at=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(at));
const today=()=>todayForInstant(Date.now());
const delta=n=>n==null?'比較なし':(n>0?'+':'')+fmt(n);let controller,seq=0;
function historyRange(mode,end=today()) {
 if(mode==='range')return {from:$('moneyFrom').value||end,to:$('moneyTo').value||end};
 const days=[3,7,30,90,365].includes(Number(mode))?Number(mode):7;
 return {from:new Date(Date.parse(end+'T00:00:00Z')-(days-1)*86400000).toISOString().slice(0,10),to:end};
}
export async function loadMoney(key,background=false){
 key=key||$('moneyEntity').value||'all:gil';
 const selectedLabel=$('moneyEntity').selectedOptions?.[0]?.textContent||key;
 if(!background){
  cancelMoneyLoad();controller=new AbortController();
  selectNavigation('money',key,$('itemHistoryMetric').value);
 }
 let request=seq,signal=controller?.signal;
 try{
 const mode=$('moneyPeriod').value,{from,to:day}=historyRange(mode);
 $('moneyFromLabel').hidden=$('moneyToLabel').hidden=mode!=='range';
 if(!background){$('moneyView').classList.add('history-pending');$('moneyWarning').hidden=false;$('moneyWarning').textContent='読み込み中…';}
 if(from>day)throw new Error('開始日は終了日以前にしてください。');
 const p=new URLSearchParams({key,from,to:day,day,summary:'1',character:$('itemHistoryCharacter').value,metric:$('itemHistoryMetric').value});
 try{const excluded=JSON.parse(localStorage.getItem('allagan.excludedCharacters')||'[]');if(Array.isArray(excluded))p.set('excludedCharacters',excluded.join(','));}catch{}
 const queryKey=p.toString();
 const tag=background&&lastQuery===queryKey?lastTag:'';
 const res=await fetch('/api/money-history?'+p,{signal,headers:tag?{'If-None-Match':tag}:{}});
 if(request!==seq||res.status===304)return;
 const d=await res.json();
 if(request!==seq)return;
 if(!res.ok)throw new Error(d.error);
 // Keep expanded details and in-flight reads intact until a new result is ready.
 const openDetails=lastQuery===queryKey?[...document.querySelectorAll('#moneyView details[data-origin][open]')].map(el=>el.dataset.origin):[];
 if(background){cancelMoneyLoad();controller=new AbortController();request=seq;signal=controller.signal;}
 $('moneyView').classList.remove('history-pending');const selected=key||$('moneyEntity').value;const retainerBalance=selected.startsWith('retainer:')||selected==='all:retainers';const itemTrend=selected.startsWith('item:')||selected==='all:items';const priceTrend=itemTrend&&['total','cash','market'].includes($('itemHistoryMetric').value);for(const option of $('itemHistoryMetric').options)option.hidden=(selected.startsWith('list:')||selected==='all:lists')?!['count','price','market','list'].includes(option.value):priceTrend?!['total','cash','market'].includes(option.value):!['count','price'].includes(option.value);$('itemHistoryCharacterLabel').hidden=!itemTrend;const character=p.get('character');$('itemHistoryCharacter').innerHTML='<option value="">すべて</option>'+(d.characters||[]).map(o=>`<option value="${esc(o.id)}">${esc(o.name)} @ ${esc(o.world)}</option>`).join('');$('itemHistoryCharacter').value=character;$('itemHistorySearchLabel').hidden=true;$('moneyEntity').closest('label').hidden=itemTrend;$('itemHistoryMetricLabel').hidden=!itemTrend;const points=selected.startsWith('points:')||selected==='all:points';const valuation=selected.startsWith('list:')||selected==='all:lists';$('itemHistoryMetricLabel').hidden=!(itemTrend||valuation);d.unit=(itemTrend||valuation)&&$('itemHistoryMetric').value==='count'?'個':points?'pt':'G';$('moneyView').classList.toggle('points-history',points||itemTrend||valuation||retainerBalance);$('title').textContent=$('breadcrumb').textContent=retainerBalance?'リテイナー所持ギル履歴':itemTrend?(priceTrend?'アイテム価格推移':'アイテム数推移'):points?'FCポイント履歴':valuation?'アイテム価格推移（マイリスト）':'収支履歴';$('subtitle').textContent=retainerBalance?'預かりギルの残高推移。全体合計は除外キャラクターのリテイナーを除きます。販売収入とは別に、預け入れ・引き出しも反映します。':itemTrend?'選択キャラクター（本人＋リテイナー）のアイテム個数とNPC売却の推移。「すべて」はFCを含む全保管先。':points?'FC別・全FC合計のポイント推移と前日比。':valuation?'マイリストに設定した参照価格と、その変化を確認。':'ギル残高と増減を確認。全体合計は除外キャラクター本人・所属リテイナーを除き、過去分も現在の除外設定で再集計します。残高差分のため、個々の入出金理由は記録されません。';document.querySelectorAll('#moneyView .stats small').forEach(el=>el.textContent=d.unit);$('moneyEntity').innerHTML=['all:','character:','fc:','retainer:','list:','points:','item:'].map(prefix=>`<optgroup label="${prefix==='all:'?'全体':prefix==='character:'?'キャラクター（本人＋リテイナー）':prefix==='fc:'?'FCチェスト':prefix==='retainer:'?'リテイナー所持ギル':prefix==='points:'?'FCポイント':prefix==='item:'?'アイテム':'マイリスト'}">${d.entities.filter(e=>e.key.startsWith(prefix)&&((e.key.startsWith('retainer:')||e.key==='all:retainers')===retainerBalance)&&((e.key.startsWith('item:')||e.key==='all:items')===itemTrend)&&((e.key.startsWith('points:')||e.key==='all:points')===points)&&((e.key.startsWith('list:')||e.key==='all:lists')===valuation)).map(e=>`<option translate="${e.key.startsWith('all:')?'yes':'no'}" value="${esc(e.key)}">${esc(e.label)}</option>`).join('')}</optgroup>`).join('');if(!Array.from($('moneyEntity').options).some(o=>o.value===selected))$('moneyEntity').add(new Option(selectedLabel,selected));$('moneyEntity').value=selected;$('moneyWarning').hidden=!d.error;$('moneyWarning').textContent=d.error||'';$('moneyValueLabel').textContent=day+(d.amounts?.missing?' 確認済み金額の合計':' 最終記録額');if(d.amounts?.missing){$('moneyWarning').hidden=false;$('moneyWarning').textContent=`${d.amounts.total}対象中${d.amounts.missing}対象の金額が不明です。確認できる金額だけを合計しています。対象数の変化も増減に含まれます。`;}if(priceTrend&&$('itemHistoryMetric').value!=='cash'&&d.amounts?.marketUnknown){$('moneyWarning').hidden=false;$('moneyWarning').textContent='未取得／出品なし '+fmt(d.amounts.marketUnknown)+'個を除いた価格合計です。';}$('moneyValue').textContent=fmt(d.value);$('moneyPrevious').textContent=fmt(d.previous);$('moneyChange').textContent=delta(d.change);$('moneyStarted').textContent='記録開始：'+(d.startedAt?new Date(d.startedAt).toLocaleString('ja-JP'):'未記録')+' ／ 集計期間は日本時間の0:00〜24:00（翌日0:00は翌日分）。前日比は前日の記録がある場合だけ表示します。';
$('moneyView').querySelector('.exclusion-help').textContent=priceTrend?'すべて＝換金アイテムのNPC売却（合計）＋それ以外の所属ワールド最安出品価格（NQ/HQ別）。マーケット販売には換金アイテムを含みません。価格更新後から記録し、過去の価格は復元しません。除外キャラクターは集計しません。':itemTrend?'選択範囲の保管先（出品中も含む）を集計します。キャラクター別の推移は今回の更新から記録し、過去の全体記録からは復元しません。通貨は除外、クリスタルは含みます。NPC売却は各記録時点のNQ単価×個数で、実際の販売収入ではありません。':points?'FCポイントは記録開始後の値を表示します。過去の未記録分は復元できません。前日比は前日の記録がある場合に表示します。':valuation?'マイリスト全体の個数と、設定した参照価格です。保存済みの保管先除外を反映します。画面の一時フィルターは反映しません。個数は今回から記録し、過去の未記録分は復元しません。':'キャラクター・リテイナー・FCチェストの所持ギル残高です。販売額とは別に、ギルの預け入れ・引き出しでも変動します。リテイナー単体の値は全体合計に重複加算しません。増減は保存時点の残高差分であり、取引ごとの収支明細ではありません。';if(points){$('moneyValueLabel').textContent=day+' 最終記録ポイント';}if(itemTrend||valuation){$('moneyValueLabel').textContent=day+(d.unit==='個'?' 最終記録個数':(priceTrend||valuation&&d.pricing==='market'?' アイテム価格':' NPC売却'));}renderMoneyChart(d,'range',from,day);
const originToggle=id=>`<details data-origin="${esc(id)}"><summary>内訳</summary><div></div></details>`;
 const dayRequests=new Map();
 async function showOrigins(event){
  const details=event.target.closest('details[data-origin]');
  if(!details?.open||details.dataset.loaded)return;
  const id=details.dataset.origin,date=id.length===10?id:todayForInstant(id),host=details.lastElementChild;
  host.textContent='読み込み中…';
  try{
   if(!dayRequests.has(date)){
    const query=new URLSearchParams(p);query.set('from',date);query.set('day',date);query.set('to',date);query.set('summary','0');
    dayRequests.set(date,fetch('/api/money-history?'+query,{signal}).then(async res=>{if(!res.ok)throw Error(res.statusText);return res.json();}).catch(e=>{dayRequests.delete(date);throw e;}));
   }
   const detail=await dayRequests.get(date);if(request!==seq)return;
   const rows=(id===date?detail.days.find(r=>r.date===date):detail.changes.find(r=>r.at===id))?.origins||[];
   host.innerHTML=rows.map(o=>`<div class="change-origin"><strong><span translate="no">${esc(o.owner)}</span></strong>${o.itemName?`<small class="history-item-target">変動対象：<span translate="no">${esc(o.itemName)}</span>${o.quantityDelta==null?'':o.quantityDelta===0?'（個数変動なし）':` ×${fmt(Math.abs(o.quantityDelta))} <span class="quantity-change ${o.quantityDelta>0?'quantity-increase':'quantity-decrease'}" role="img" aria-label="${o.quantityDelta>0?'増加':'減少'}" title="${o.quantityDelta>0?'増加':'減少'}">${o.quantityDelta>0?'▲':'▼'}</span>`}</small>`:''}${o.character?`<small>所有キャラクター：<span translate="no">${esc(o.character)}</span></small>`:''}<small>${esc(o.place)} · ${delta(o.delta)} ${d.unit}</small></div>`).join('')||'<span class="muted">変動なし／内訳の記録なし</span>';details.dataset.loaded='1';
  }catch(e){if(request===seq)host.textContent=e.message;}
 }

 $('moneyView').removeEventListener('toggle',originListener,true);
 originListener=showOrigins;$('moneyView').addEventListener('toggle',originListener,true);
$('moneyDays').innerHTML=`<table><thead><tr><th>日付</th><th class="number">最終額</th><th class="number">本人所持金</th><th class="number">リテイナー所持金</th><th class="number">前日比</th><th>当日の変動した保管先</th></tr></thead><tbody>${d.days.map(r=>`<tr><td>${r.date}</td><td class="number">${fmt(r.value)}</td><td class="number">${r.amounts.personal==null?'—':fmt(r.amounts.personal)}</td><td class="number">${r.amounts.retainers==null?'—':fmt(r.amounts.retainers)}</td><td class="number">${delta(r.change)}</td><td>${originToggle(r.date)}</td></tr>`).join('')||'<tr><td colspan="6">この期間の記録はありません。</td></tr>'}</tbody></table>`;
const changesTable=$('moneyChanges');
changesTable.innerHTML=`<table><thead><tr><th>記録日時</th><th class="number">金額</th><th class="number">増減</th><th>変動した保管先</th><th class="number">本人所持金</th><th class="number">リテイナー所持金</th></tr></thead><tbody></tbody></table>`;
const toggle=$('showZeroChanges');
function renderChanges(){changesTable.querySelector('tbody').innerHTML=d.changes.filter(r=>toggle.checked||r.delta!==0).map(r=>`<tr><td>${esc(new Date(r.at).toLocaleString('ja-JP'))}</td><td class="number">${fmt(r.amounts.value)}</td><td class="number">${delta(r.delta)}</td><td>${originToggle(r.at)}</td><td class="number">${r.amounts.personal==null?'—':fmt(r.amounts.personal)}</td><td class="number">${r.amounts.retainers==null?'—':fmt(r.amounts.retainers)}</td></tr>`).join('')||'<tr><td colspan="6">この期間の変更記録はありません。</td></tr>';}
renderChanges();
toggle.onchange=()=>{try{localStorage.setItem('allagan.showZeroChanges',String(toggle.checked));}catch{}renderChanges();};
lastQuery=queryKey;lastTag=res.headers?.get('etag')||'';
 if(openDetails.length){const open=new Set(openDetails);for(const el of document.querySelectorAll('#moneyView details[data-origin]'))if(open.has(el.dataset.origin))el.open=true;}
document.querySelectorAll('#moneyView .sales-heading').forEach((el,i)=>el.textContent=i===0?(itemTrend||valuation?'日別の最終記録':points?'日別の最終記録ポイント':'日別の最終記録額'):(itemTrend||valuation?'個数・参考額の変動履歴':points?'ポイントの変動履歴':'金額の変動履歴'));
if(itemTrend||valuation){for(const el of document.querySelectorAll('#moneyDays th,#moneyChanges th'))el.textContent=el.textContent.replaceAll('金額',d.unit==='個'?'個数':priceTrend||valuation&&$('itemHistoryMetric').value==='list'?'アイテム価格':valuation&&d.pricing==='market'?'マーケット価格':'NPC売却').replaceAll('最終額','最終記録');}
if(points){$('moneyWarning').textContent=$('moneyWarning').textContent.replaceAll('金額','ポイント');for(const el of document.querySelectorAll('#moneyDays th,#moneyChanges th,#moneyView .sales-heading'))el.textContent=el.textContent.replaceAll('金額','ポイント').replaceAll('最終額','最終ポイント');}
}catch(e){if(request===seq){
 $('moneyView').classList.remove('history-pending');
 if(background)throw e;
 $('moneyWarning').hidden=false;$('moneyWarning').textContent=e.message;
}}}
try{$('showZeroChanges').checked=localStorage.getItem('allagan.showZeroChanges')==='true';}catch{}
$('moneyDay').value=$('moneyFrom').value=$('moneyTo').value=today();for(const id of ['moneyEntity','moneyPeriod','moneyDay','moneyFrom','moneyTo','itemHistoryMetric','itemHistoryCharacter'])$(id).onchange=()=>loadMoney();

function renderMoneyChart(d,mode,from,to){
 const daily=mode==='range';
 const points=(daily?d.days.map(p=>({at:p.date+'T00:00:00+09:00',value:p.value,label:new Date(p.at).toLocaleString('ja-JP',{timeZone:'Asia/Tokyo'})+(p.amounts.missing?'（一部未記録）':'')})):d.changes.map(p=>({at:p.at,value:p.amounts.value,label:new Date(p.at).toLocaleString('ja-JP',{timeZone:'Asia/Tokyo'})}))).toReversed();
 if(!daily&&!points.length&&d.amounts)points.push({at:d.at,value:d.value,label:'最終記録'});
 if(!daily&&d.previous!=null&&d.amounts){const at=d.day+'T00:00:00+09:00';if(!points.length||Date.parse(points[0].at)>Date.parse(at))points.unshift({at,value:d.previous,label:d.day+' 00:00'});}
 const valid=points.filter(p=>p.value!=null);const host=$('moneyChart');
 if(!valid.length){host.innerHTML='<h2>金額の推移</h2><p>この期間にはグラフに表示できる金額の記録がありません。</p>';return;}
 const width=1000,height=290,left=100,right=30,top=25,bottom=55;
 const min=Math.min(...valid.map(p=>p.value)),max=Math.max(...valid.map(p=>p.value)),pad=Math.max((max-min)*.12,max*.005,1),lo=Math.max(0,min-pad),hi=max+pad;
 const times=points.map(p=>Date.parse(p.at)),start=from?Date.parse(from+'T00:00:00+09:00'):Math.min(...times),end=to?Date.parse(to+'T00:00:00+09:00'):Math.max(...times);
 const x=p=>left+(end===start?.5:(Date.parse(p.at)-start)/(end-start))*(width-left-right),y=v=>top+(hi-v)/(hi-lo)*(height-top-bottom);
 let path='',previous=null;for(const p of points){if(p.value==null){previous=null;continue;}const gap=daily&&previous&&Date.parse(p.at)-Date.parse(previous.at)>86400000;path+=`${!previous||gap?'M':'L'}${x(p)},${y(p.value)} `;previous=p;}
 const ticks=Array.from({length:4},(_,i)=>{const v=lo+(hi-lo)*i/3,py=y(v);return `<line x1="${left}" x2="${width-right}" y1="${py}" y2="${py}" stroke="#e2e8e3"/><text x="${left-10}" y="${py+4}" text-anchor="end">${fmt(Math.round(v))}</text>`;}).join('');
 host.innerHTML=`<h2><span translate="${d.key.startsWith('all:')?'yes':'no'}">${esc(d.label)}</span> · ${d.unit==='個'?'個数':d.unit==='pt'?'ポイント':'金額'}の推移</h2><p>${daily?'日別の最終記録額':'当日の変更記録'}（${d.unit}） · 点にカーソルを合わせるかフォーカスすると金額を確認できます。</p><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(d.label)}の金額推移">${ticks}<path d="${path}" fill="none" stroke="#007e79" stroke-width="3"/>${valid.map(p=>`<circle cx="${x(p)}" cy="${y(p.value)}" r="5" fill="#007e79" tabindex="0" aria-label="${esc(p.label)} ${fmt(p.value)} ${d.unit}"><title>${esc(p.label)}：${fmt(p.value)} ${d.unit}</title></circle>`).join('')}<text x="${left}" y="${height-15}">${esc(from||points[0].label)}</text>${end>start?`<text x="${width-right}" y="${height-15}" text-anchor="end">${esc(to||points.at(-1).label)}</text>`:''}</svg><p class="footnote">未記録の日は線でつなぎません。全体は確認できる金額の合計です。不明な対象は含まれず、対象の増減でも合計が変わります。${d.key.startsWith('list:')||d.key==='all:lists'?'マイリスト合計は同じアイテムが複数リストにある場合、重複して加算されます。':''}</p>`;
}

const chartTip=document.createElement('div');chartTip.className='money-tooltip';chartTip.hidden=true;chartTip.setAttribute('role','tooltip');document.body.append(chartTip);
function showChartTip(e){const point=e.target.closest('circle');if(!point)return;chartTip.textContent=point.getAttribute('aria-label');chartTip.hidden=false;const rect=point.getBoundingClientRect();chartTip.style.left=Math.max(8,Math.min(window.innerWidth-300,e.clientX||rect.x))+'px';chartTip.style.top=Math.max(8,(e.clientY||rect.y)-55)+'px';}
$('moneyChart').addEventListener('pointerover',showChartTip);$('moneyChart').addEventListener('focusin',showChartTip);for(const name of ['pointerout','focusout'])$('moneyChart').addEventListener(name,()=>chartTip.hidden=true);

$('itemHistorySearch').oninput=()=>{const q=$('itemHistorySearch').value.normalize('NFKC').toLocaleLowerCase('ja');for(const o of $('moneyEntity').options)o.hidden=o.value!=='all:items'&&!`${o.textContent} ${o.value}`.normalize('NFKC').toLocaleLowerCase('ja').includes(q);};
