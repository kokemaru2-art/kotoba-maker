/* プロンプトメーカー共通エンジン
   各メーカーのHTMLで window.MAKER に設定を入れてから、このファイルを読み込む。
   書き方は README.md を参照。 */
{
const M=window.MAKER;

/* ---- 全メーカー共通のデータ ---- */
const DIALECTS=[
 ["",[{v:"std",t:"標準語",ex:""}]],
 ["北海道・東北",[{v:"hokkaido",t:"北海道弁",ex:"なまら、〜っしょ、したっけ"},{v:"tsugaru",t:"津軽弁",ex:""},{v:"nanbu",t:"南部弁",ex:""},{v:"akita",t:"秋田弁",ex:""},{v:"yamagata",t:"山形弁",ex:""},{v:"sendai",t:"仙台弁",ex:"〜だっちゃ、いぎなり"},{v:"fukushima",t:"福島弁",ex:""}]],
 ["関東",[{v:"ibaraki",t:"茨城弁",ex:"〜だっぺ、ごじゃっぺ"},{v:"tochigi",t:"栃木弁",ex:""},{v:"gunma",t:"群馬弁",ex:""},{v:"edo",t:"江戸っ子（べらんめえ調）",ex:"てやんでえ、〜じゃねえか"}]],
 ["甲信越・北陸",[{v:"niigata",t:"新潟弁",ex:""},{v:"nagano",t:"長野弁（信州弁）",ex:""},{v:"koshu",t:"甲州弁（山梨）",ex:""},{v:"toyama",t:"富山弁",ex:"〜ちゃ、きときと"},{v:"kanazawa",t:"金沢弁",ex:"〜まっし、〜じ"},{v:"fukui",t:"福井弁",ex:""}]],
 ["東海",[{v:"shizuoka",t:"静岡弁",ex:"〜だら、〜だに、〜ずら"},{v:"enshu",t:"遠州弁",ex:"〜だら、〜だに、やらまいか"},{v:"mikawa",t:"三河弁",ex:"〜じゃん、〜だら、〜りん"},{v:"nagoya",t:"名古屋弁",ex:"〜だがや、でら、〜しやあ"},{v:"gifu",t:"岐阜弁（美濃弁）",ex:""},{v:"ise",t:"伊勢弁（三重）",ex:""}]],
 ["近畿",[{v:"osaka",t:"大阪弁",ex:"〜やん、〜やで、ほんまに"},{v:"kyoto",t:"京都弁",ex:"〜はる、〜どす、おおきに"},{v:"kobe",t:"神戸弁",ex:"〜しとう、〜とう"},{v:"nara",t:"奈良弁",ex:""},{v:"wakayama",t:"和歌山弁",ex:""},{v:"omi",t:"滋賀弁（近江弁）",ex:""}]],
 ["中国",[{v:"hiroshima",t:"広島弁",ex:"〜じゃけえ、ぶち、〜じゃのう"},{v:"okayama",t:"岡山弁",ex:"〜じゃが、でーれー"},{v:"yamaguchi",t:"山口弁",ex:"〜ちゃ、ぶち"},{v:"izumo",t:"出雲弁（島根）",ex:""},{v:"tottori",t:"鳥取弁",ex:""}]],
 ["四国",[{v:"sanuki",t:"讃岐弁（香川）",ex:"〜けん"},{v:"awa",t:"阿波弁（徳島）",ex:"〜けん、〜じょ"},{v:"iyo",t:"伊予弁（愛媛）",ex:"〜けん"},{v:"tosa",t:"土佐弁（高知）",ex:"〜ぜよ、〜がやき、まっこと"}]],
 ["九州・沖縄",[{v:"hakata",t:"博多弁",ex:"〜けん、〜と？、〜ばい"},{v:"kitakyu",t:"北九州弁",ex:"〜っちゃ、〜ちゃ"},{v:"saga",t:"佐賀弁",ex:"がばい、〜けん"},{v:"nagasaki",t:"長崎弁",ex:"〜ばい、〜けん"},{v:"kumamoto",t:"熊本弁",ex:"〜ばい、〜たい"},{v:"oita",t:"大分弁",ex:"〜っちゃ、よだきい"},{v:"miyazaki",t:"宮崎弁",ex:"〜っちゃ、てげ"},{v:"kagoshima",t:"鹿児島弁",ex:"〜じゃっど、〜ごわす"},{v:"okinawa",t:"沖縄ことば",ex:"〜さあ、なんくるないさ、でーじ"}]]
];
const DL={auto:{v:"auto",t:"おまかせ",ex:""}};
DIALECTS.forEach(([,a])=>a.forEach(d=>DL[d.v]=d));
/* 制作者表示とご利用についての文（全メーカー共通。ここを直すと全ページに反映） */
const CREDIT={
 name:"石野 なかにぃ",
 year:"2026",
 series:"えらぶだけプロンプトメーカー（シーン別）",
 links:[{t:"note",u:"https://note.com/loyal_walrus4478"},{t:"X",u:"https://x.com/boo_bros"}],
 terms:[
  "個人・お仕事を問わず、自由にお使いいただけます（会社の朝礼や研修、業務での利用も可）。",
  "このページそのものや、プロンプトの文章をまとめて転載・再配布・販売することはお断りします。",
  "AIの返答の内容や、それを使った結果について、制作者は責任を負いません。お仕事で使う場合も含め、大切な判断はご自身で確かめてください。",
  "アクセス数の把握のため、Cloudflare Web Analytics を使用しています（Cookieは使用せず、入力した内容は送信されません）。"
 ]
};
const AIS=[
 {v:"chatgpt",t:"ChatGPT",where:"ChatGPTの「設定 → パーソナライズ → カスタム指示」"},
 {v:"claude",t:"Claude",where:"Claudeで新しい「プロジェクト」を作り、その「指示」"},
 {v:"gemini",t:"Gemini",where:"Geminiの「Gem」を新しく作り、その「カスタム指示」"}
];

/* ---- 道具 ---- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const el=(tag,attrs,html)=>{const e=document.createElement(tag);for(const k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e};

/* ---- 色 ---- */
if(M.theme){
 const r=document.documentElement.style;
 if(M.theme.band)r.setProperty("--band-l",M.theme.band);
 if(M.theme.bandDark)r.setProperty("--band-d",M.theme.bandDark);
 if(M.theme.pick)r.setProperty("--pick",M.theme.pick);
 if(M.theme.pickInk)r.setProperty("--pickInk",M.theme.pickInk);
}

/* ---- 項目一覧と初期値 ---- */
const all=[];
const walk=fs=>fs.forEach(f=>{all.push(f);if(f.children)walk(f.children)});
walk(M.fields);
all.forEach(f=>{if(f.type==="ai")f.options=AIS});
const DEF={};
all.forEach(f=>{
 if(f.type==="text")DEF[f.k]=f.default||"";
 else if(f.type==="toggle")DEF[f.k]=!!f.default;
 else if(f.type==="dialect")DEF[f.k]=f.default||(f.auto?"auto":"std");
 else DEF[f.k]=f.default||(f.options&&f.options[0].v);
});
const KEY="maker."+(M.id||"x")+".v1";
let S={...DEF};
try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v)S={...DEF,...v}}catch(e){}
all.forEach(f=>{
 if(f.options&&!f.options.some(o=>o.v===S[f.k]))S[f.k]=DEF[f.k];
 if(f.type==="dialect"&&!DL[S[f.k]])S[f.k]=DEF[f.k];
});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---- 設定から使う道具（H） ---- */
const fieldOf=k=>all.find(f=>f.k===k);
const H={
 v:k=>S[k],
 o:k=>{const f=fieldOf(k);return f&&f.options?(f.options.find(o=>o.v===S[k])||f.options[0]):null},
 on:k=>!!S[k],
 dialect:id=>DL[id]||DL.std,
 dialectName:id=>(DL[id]||DL.std).t.replace(/（.*）/,""),
 dialectEx:id=>{const d=DL[id];return d&&d.ex?`「${d.ex.split("、").join("」「")}」`:""},
 dialectLine:id=>{
  if(!id||id==="auto")return "";
  if(id==="std")return "全編、標準語で話す。";
  const ex=H.dialectEx(id);
  return `全編、自然な${H.dialectName(id)}で話す。${ex?`（${ex}など）`:""}地元の人が聞いても違和感のない言い回しにし、分かりにくい言葉は使いすぎない。`;
 },
 ai:()=>AIS.find(a=>a.v===S.ai)||AIS[0]
};

/* ---- 画面を組み立てる ---- */
document.body.innerHTML="";
const head=el("header",{class:"head"},`<div class="in">${M.back?`<a class="back" href="${esc(M.back)}">← シリーズ一覧</a>`:""}<h1>${esc(M.title)}</h1><p>${esc(M.lead||"")}</p></div>`);
const main=el("main",{class:"main"});
document.body.append(head,main);

function chipsHTML(f,list){return `<div class="opts" data-k="${esc(f.k)}">${list.map(o=>`<button type="button" class="opt" data-v="${esc(o.v)}" aria-pressed="false">${esc(o.t)}</button>`).join("")}</div>`}
function renderField(f,parent){
 let box;
 if(f.type==="chips"||f.type==="ai"){
  box=el("fieldset",{class:"grp"});
  let h=`<legend>${esc(f.label||(f.type==="ai"?"貼り付けるAI":""))}</legend>`;
  if(f.note)h+=`<p class="why">${esc(f.note)}</p>`;
  if(f.groups)h+=f.groups.map(g=>`<p class="sub">${esc(g.label)}</p>${chipsHTML(f,f.options.filter(o=>o[f.by||"g"]===g.val))}`).join("");
  else h+=chipsHTML(f,f.options);
  h+=`<p class="hint" data-hint="${esc(f.k)}" hidden></p>`;
  box.innerHTML=h;
 }else if(f.type==="dialect"){
  box=el("div",{class:"grp"});
  const opts=(f.auto?`<option value="auto">おまかせ</option>`:"")+DIALECTS.map(([g,a])=>{const o=a.map(d=>`<option value="${esc(d.v)}">${esc(d.t)}</option>`).join("");return g?`<optgroup label="${esc(g)}">${o}</optgroup>`:o}).join("");
  box.innerHTML=`<label class="lb" for="f-${esc(f.k)}">${esc(f.label||"方言")}</label>${f.note?`<p class="why">${esc(f.note)}</p>`:""}<select class="sel" id="f-${esc(f.k)}" data-k="${esc(f.k)}">${opts}</select><p class="hint" data-hint="${esc(f.k)}" hidden></p>`;
 }else if(f.type==="text"){
  box=el("div",{class:"grp"});
  box.innerHTML=`<label class="lb" for="f-${esc(f.k)}">${esc(f.label)}</label>${f.note?`<p class="why">${esc(f.note)}</p>`:""}<input class="txt" id="f-${esc(f.k)}" data-k="${esc(f.k)}" maxlength="${f.max||30}" placeholder="${esc(f.placeholder||"")}">`;
 }else if(f.type==="toggle"){
  box=el("fieldset",{class:"grp"});
  box.innerHTML=`<legend>${esc(f.label)}</legend><label class="tog"><input type="checkbox" data-k="${esc(f.k)}">${esc(f.text||"使う")}</label>`;
  if(f.children){
   const inner=el("div",{"data-under":f.k});
   f.children.forEach(c=>{const cb=renderField(c,null);cb.style.margin="8px 0 0";inner.append(cb)});
   box.append(inner);
  }
 }
 if(parent)parent.append(box);
 return box;
}
M.fields.forEach(f=>renderField(f,main));

const slip=el("section",{class:"slipwrap","aria-label":"できあがり"},`
 <div class="slip">
  <div class="bar t"><div><h2>できあがり</h2><p class="sum" id="sum"></p></div><button class="copy" type="button">コピー</button></div>
  <pre class="out" id="out"></pre>
  <div class="bar b"><button class="copy" type="button">コピー</button></div>
 </div>
 <div id="notes"></div>
 <button class="reset" id="reset" type="button">はじめの設定に戻す</button>
 ${M.foot?`<p class="foot">${M.foot}</p>`:""}`);
main.append(slip);
const credit=el("footer",{class:"credit"},`
 <p class="by">企画・制作：${esc(CREDIT.name)}</p>
 <p class="links">${CREDIT.links.map(l=>`<a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a>`).join("")}</p>
 <h2>ご利用について</h2>
 <ul>${CREDIT.terms.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
 <p class="copy-r">© ${esc(CREDIT.year)} ${esc(CREDIT.name)} ／ ${esc(CREDIT.series)}</p>`);
main.append(credit);

/* ---- 操作 ---- */
main.addEventListener("click",e=>{
 const b=e.target.closest(".opt");if(!b)return;
 const k=b.parentElement.dataset.k;S[k]=b.dataset.v;save();sync();
});
main.addEventListener("change",e=>{
 const t=e.target,k=t.dataset&&t.dataset.k;if(!k)return;
 S[k]=t.type==="checkbox"?t.checked:t.value;save();sync();
});
main.addEventListener("input",e=>{
 const t=e.target;if(t.tagName!=="INPUT"||t.type!=="text")return;
 S[t.dataset.k]=t.value.trim();save();build();
});

/* ---- 自動組み立て（build を書かない場合） ----
   role / situation / sections / style / craft / rules / start を並べるだけでプロンプトになる */
const res=x=>typeof x==="function"?x(S,H):x;
const flat=arr=>{const out=[];(arr||[]).forEach(x=>{const v=res(x);if(Array.isArray(v))out.push(...v);else out.push(v)});return out.filter(v=>v!==null&&v!==undefined&&v!==false&&v!=="")};
const isOn=f=>{const p=all.find(t=>t.type==="toggle"&&(t.children||[]).includes(f));return !p||!!S[p.k]};
function lineOf(k){
 const f=fieldOf(k);if(!f||!isOn(f))return null;
 if(f.type==="text")return S[k]?`- ${f.label}：${S[k]}`:null;
 const o=H.o(k);if(!o||o.v==="n")return null;
 return `- ${f.label}：${o.t}${o.d?`。${o.d}`:""}`;
}
function autoBuild(){
 const L=["# あなたの役割",...flat(M.role),""];
 const sit=(M.situation||[]).map(lineOf).filter(Boolean);
 if(sit.length)L.push("# 状況",...sit,"");
 (M.sections||[]).forEach(s=>{const ls=flat(s.lines);if(ls.length)L.push("# "+s.h,...ls,"")});
 const craft=[...(M.style||[]).map(lineOf).filter(Boolean),...flat(M.craft).map(r=>r.startsWith("- ")?r:"- "+r)];
 const df=all.find(f=>f.type==="dialect");
 if(df&&S[df.k]&&S[df.k]!=="std"&&S[df.k]!=="auto"){const ex=H.dialectEx(S[df.k]);craft.push(`- 言葉は${H.dialectName(S[df.k])}で自然に言える形にする。${ex?`（${ex}など）`:""}`)}
 if(craft.length)L.push("# 言葉の作り方",...craft,"");
 const rules=flat(M.rules).map(r=>r.startsWith("- ")?r:"- "+r);
 if(rules.length)L.push("# 守ること",...rules,"");
 if(M.start)L.push("# 会話の始め方",...flat([M.start]));
 return L;
}
function autoSummary(){
 const s=all.filter(f=>f.type==="chips"&&isOn(f)).map(f=>{const o=H.o(f.k);return o&&o.v!=="n"?o.t:""});
 all.filter(f=>f.type==="dialect").forEach(f=>s.push(S[f.k]==="std"||S[f.k]==="auto"?"":H.dialect(S[f.k]).t));
 return s;
}

function build(){
 const lines=(M.build?M.build(S,H):autoBuild()).filter(l=>l!==null&&l!==undefined&&l!==false);
 const text=lines.join("\n").replace(/\n{3,}/g,"\n\n").trim();
 document.getElementById("out").textContent=text;
 document.getElementById("sum").textContent=(M.summary?M.summary(S,H):autoSummary()).filter(Boolean).join("・");
 const ai=H.ai();
 const notes=[`<b>貼る場所：</b>${esc(ai.where)}に貼り付けて、${esc(M.firstSend||"話しかけて")}ください。`].concat(M.notes?M.notes(S,H):[]);
 document.getElementById("notes").innerHTML=notes.map(n=>`<p class="note">${n}</p>`).join("");
 all.forEach(f=>{
  const h=main.querySelector(`[data-hint="${f.k}"]`);if(!h)return;
  let t="";
  if(f.hint)t=f.hint(S,H)||"";
  else if(f.type==="dialect"){const d=DL[S[f.k]];t=d&&d.ex?`例：${d.ex}`:""}
  else if(f.showDesc){const o=H.o(f.k);t=o&&o.d||""}
  h.textContent=t;h.hidden=!t;
 });
 return text;
}
function sync(){
 main.querySelectorAll(".opts").forEach(box=>{const k=box.dataset.k;box.querySelectorAll(".opt").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===S[k]))});
 main.querySelectorAll("select[data-k]").forEach(s=>s.value=S[s.dataset.k]);
 main.querySelectorAll("input[type=text][data-k]").forEach(i=>{if(document.activeElement!==i)i.value=S[i.dataset.k]||""});
 main.querySelectorAll("input[type=checkbox][data-k]").forEach(i=>i.checked=!!S[i.dataset.k]);
 main.querySelectorAll("[data-under]").forEach(u=>u.hidden=!S[u.dataset.under]);
 build();
}
async function doCopy(b){
 const t=build();let ok=false;
 try{await navigator.clipboard.writeText(t);ok=true}catch(e){
  try{const r=document.createRange();r.selectNodeContents(document.getElementById("out"));const s=getSelection();s.removeAllRanges();s.addRange(r);ok=document.execCommand&&document.execCommand("copy")}catch(e2){}
 }
 b.textContent=ok?"コピーしました":"文章を長押しでコピー";b.classList.toggle("done",ok);
 setTimeout(()=>{b.textContent="コピー";b.classList.remove("done")},2200);
}
slip.querySelectorAll(".copy").forEach(b=>b.addEventListener("click",()=>doCopy(b)));
document.getElementById("reset").addEventListener("click",()=>{S={...DEF};save();sync()});
sync();
}
