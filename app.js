'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const main = $('#main'), modal=$('#modal'), modalContent=$('#modal-content');
const symbols={
  bag:'<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c0-4 3.3-7 7.5-7s7.5 3 7.5 7"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  book:'<path d="M12 5c-3-2-7-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1Zm0 0v15"/>',
  local:'<path d="m12 4 8 8-8 8M20 12H4"/>',
  chevron:'<path d="m14 6-6 6 6 6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="M5 5l14 14m0-14L5 19"/>',
  heart:'<path d="M20.8 4.8a5.4 5.4 0 0 0-7.6 0L12 6l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.7L12 21l8.8-8.5a5.4 5.4 0 0 0 0-7.7Z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  pen:'<path d="m13 5 6 6M4 20l5-1 12-12a2 2 0 0 0-5-5L4 14z"/>',
  phone:'<path d="M5 3h4l2 5-2.5 2a14 14 0 0 0 5.5 5.5l2-2.5 5 2v4c0 2-2 3-4 2C10 19 5 14 3 7 2 5 3 3 5 3Z"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m4 17 6-6 4 4 3-3 4 4"/><circle cx="16" cy="8" r="1.5"/>',
  stamp:'<path d="M4 4h16v16H4z" stroke-dasharray="2 2"/><rect x="7" y="7" width="10" height="10" rx="1"/>',
  receipt:'<path d="M5 3l2 1 2-1 3 1 3-1 2 1 2-1v18l-3-1-4 1-4-1-3 1zM8 8h8M8 12h8"/>'
};
function icon(k){return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${symbols[k]||''}</svg>`}
document.querySelectorAll('[data-icon]').forEach(node=>node.replaceWith(document.createRange().createContextualFragment(icon(node.dataset.icon))));
const escapeText=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const digits=value=>Number(value).toLocaleString('fa-IR');
const money=n=>`${digits(n)} تومان`;
const byId=id=>postcards.find(c=>c.id===Number(id))||archivedPostcards.find(c=>c.id===Number(id));
const collection=key=>stories.collections.find(c=>c.key===key);
const formats={physical:'فیزیکی',digital:'دیجیتال',hybrid:'فیزیکی + دیجیتال'};
const formatsPrice=(card,format)=>format==='digital'?card.digitalPrice:card.physicalPrice;
const storageKey='vajeh-phase-one-v1';
const initialPerson=name=>({name,address:'',favorites:[],cart:[],orders:[],cards:[]});
const demoNames={visitor1:'رها',visitor2:'آرمان',visitor3:'نوا'};
function readState(){
  let stored;
  try{stored=JSON.parse(localStorage.getItem(storageKey));}catch{}
  if(!stored?.people?.[stored.active])stored={active:'visitor1',people:{}};
  for(const [id,name] of Object.entries(demoNames)){
    if(!stored.people[id])stored.people[id]=initialPerson(name);
    else if(stored.people[id].name==='نمونه '+digits(id.slice(-1)))stored.people[id].name=name;
  }
  return stored;
}
let state=readState();
const person=()=>state.people[state.active];
let toastTimer;
function notify(message){
  const area=$('#toast');area.textContent=message;area.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>area.classList.remove('show'),2700);
}
function change(apply){
  const next=readState();
  if(next.active!==state.active){state=next;render();notify('حساب نمایشی تغییر کرده است. دوباره تلاش کنید.');return false}
  apply(next.people[next.active],next);
  try{localStorage.setItem(storageKey,JSON.stringify(next));state=next;headerState();return true}
  catch{notify('فضای ذخیره مرورگر در دسترس نیست یا پر شده است.');return false}
}
function uid(){return globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2,9)}`}
function headerState(){
  const count=person().cart.reduce((sum,c)=>sum+c.qty,0);
  $('#cart-count').textContent=digits(count);
  $('.cart-tool').setAttribute('aria-label',`سبد خرید، ${digits(count)} کارت`);
}
function crumb(title, parent=''){return `<div class="crumb"><a href="#home">خانه</a><span aria-hidden="true">/</span>${parent}<span>${title}</span></div>`}
function page(title,body,parent=''){return `<div class="wrap page">${crumb(title,parent)}${body}</div>`}
function empty(title,body,link='',label='',symbol='mail'){
  return `<div class="empty">${icon(symbol)}<h2>${title}</h2><p>${body}</p>${link?`<a class="button secondary" href="${link}">${label}</a>`:''}</div>`;
}
function collectionTiles(heading='h3'){
  return stories.collections.map(c=>`
    <a href="#shop/${c.key}" class="collection">
      <div class="cover"><img src="./assets/${c.key}.webp" alt="" width="768" height="512"></div>
      <div class="collection-copy">
        <div class="collection-line"><${heading}>${c.name}</${heading}>${icon('chevron')}</div>
        <p>${c.subtitle}</p>
      </div>
    </a>`).join('');
}
function home(){
  return `<div class="wrap home-intro"><section class="hero">
    <div><p class="eyebrow">استودیوی کارت‌پستال واژه</p>
      <h1>سکوت، <em>واژه می‌شود.</em></h1>
      <p class="lead">گاهی یک کارت‌پستال همان حرفی را می‌زند که مدت‌ها در دل مانده. در واژه، تصویر و دست‌خط و صدا کنار هم می‌نشینند تا آن حرف به دست کسی برسد.</p>
      <div class="actions"><button type="button" class="button story-cta" data-action="story">${icon('book')} روایت واژه</button>
        <a class="text-link" href="#shop">ورود به فروشگاه</a></div>
    </div>
    <figure class="hero-art"><img src="./assets/atelier.webp" width="1360" height="1020" alt="کارت‌پستال آبی با تصویر پرستو، مهر قرمز و پاکت پستی" fetchpriority="high"></figure>
  </section><div class="airmail" aria-hidden="true"></div></div>`;
}
function shopPage(){
  return page('فروشگاه',`
    <div class="page-head shop-heading">
      <h1>فروشگاه واژه</h1>
      <p class="page-intro">یک کالکشن انتخاب کن تا کارت‌پستال‌هایش را ببینی.</p>
    </div>
    <div class="collections shop-collections">${collectionTiles('h2')}</div>`);
}
function availableFormats(card){
  return Object.keys(formats).filter(format=>{
    if(format==='digital')return Number.isFinite(card.digitalPrice);
    if(format==='physical')return Number.isFinite(card.physicalPrice);
    return Number.isFinite(card.physicalPrice)&&Number.isFinite(card.digitalPrice);
  });
}
function product(card){
  const fav=person().favorites.includes(card.id);
  const choices=availableFormats(card);
  const startingPrice=Math.min(...choices.map(format=>formatsPrice(card,format)));
  return `<article class="product">
    <button class="product-art" data-card="${card.id}" aria-label="مشاهده ${card.title}">${artFor(card.id)}</button>
    <button type="button" class="tool heart" data-favorite="${card.id}" aria-label="علاقه‌مندی، ${card.title}" aria-pressed="${fav}">${icon('heart')}</button>
    <div class="product-info">
      <h3><button data-card="${card.id}">${card.title}</button></h3>
      <div class="card-formats" role="group" aria-label="قالب‌های قابل سفارش">
        ${choices.map(format=>`<button type="button" data-card="${card.id}" data-format="${format}" aria-label="${card.title}، ${formats[format]}">${formats[format]}</button>`).join('')}
      </div>
      <p class="price">از ${money(startingPrice)}</p>
    </div>
  </article>`;
}
let query='';
function norm(s){return s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\s]+/g,' ').trim().toLowerCase()}
function renderProducts(current){
  const items=postcards.filter(c=>c.collection===current.name&&norm(`${c.title} ${c.collection} ${c.description}`).includes(norm(query)));
  const target=$('#results');if(!target)return;
  target.innerHTML=items.length?`<div class="product-grid">${items.map(product).join('')}</div>`:empty('کارتی پیدا نشد','نام کوتاه‌تری را در همین کالکشن جست‌وجو کن.');
  $('#results-count').textContent=`${digits(items.length)} طرح نمونه`;
}
function momentTitle(card){return `لحظه ${digits(Number(card.key))}`}
function momentFile(card,extension){return `./assets/moments/${card.key}.${extension}`}
function momentGallery(cards, origin){
  const heading=origin==='profile'?'کارت‌های من':'کارت‌پستال‌های لحظه';
  if(!cards.length)return '';
  return `<section class="moment-gallery" aria-label="${heading}">
    <div class="section-bar"><h2>${heading}</h2><span class="note">${digits(cards.length)} کارت</span></div>
    <div class="moment-list">${cards.map(card=>`<a class="moment-tile" href="#moment/${card.key}/${origin}">
      <div class="moment-cover"><img src="${momentFile(card,'webp')}" alt="${escapeText(card.alt)}" loading="lazy">${card.kind==='video'?'<span class="moment-kind">ویدئو</span>':''}</div>
      <div class="moment-caption"><h3>${momentTitle(card)}</h3><p>${escapeText(card.text)}</p>${card.date?`<small>${escapeText(card.date)}</small>`:''}<span class="moment-open">مشاهده کارت و QR</span></div>
    </a>`).join('')}</div>
  </section>`;
}
const hostedDemo='https://vajeh-postcard-shop.oddrabbit8.chatgpt.site/';
function shareAddress(card){
  const local=/^(localhost|127(?:\.\d+){3}|\[::1\])$/.test(location.hostname);
  const url=new URL(location.protocol==='file:'||local?hostedDemo:location.href);
  url.hash='';
  url.search='';
  url.searchParams.set('card',card.token);
  return url.href;
}
function qrImage(url){
  const encoder=new PostcardQR.Encoder(-1,PostcardQR.correction);
  encoder.addData(url);
  encoder.make();
  const size=encoder.getModuleCount(), margin=4;
  const modules=[];
  for(let row=0;row<size;row++){
    for(let col=0;col<size;col++){
      if(encoder.isDark(row,col))modules.push(`M${col+margin} ${row+margin}h1v1h-1z`);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size+2*margin} ${size+2*margin}" width="320" height="320" shape-rendering="crispEdges" role="img" aria-label="کد QR کارت"><rect width="100%" height="100%" fill="white"/><path d="${modules.join('')}" fill="black"/></svg>`;
}
function sharingPanel(card){
  const url=shareAddress(card), svg=qrImage(url);
  return `<section class="share-card" aria-label="ارسال کارت">
    <div class="qr-image">${svg}</div>
    <div><h2>کد QR ${momentTitle(card)}</h2><p>با دوربین گوشی اسکن کن تا همین کارت باز شود.</p>
      <div class="share-links"><a class="small-link" href="?card=${card.token}">مشاهده به‌عنوان گیرنده</a>
      <a class="small-link" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}" download="vajeh-moment-${card.key}-qr.svg">دانلود کد برای چاپ</a></div>
    </div></section>`;
}
function letter(card,origin='gift'){
  const ownerView=origin==='profile'&&card?.owner===state.active;
  if(!card)return page('کارت‌پستال',empty('کارت پیدا نشد','کد روی کارت را دوباره اسکن کن.','#home','خانه'));
  const image=momentFile(card,'webp');
  const media=card.kind==='video'
    ?`<video controls playsinline preload="metadata" poster="${image}" aria-label="${escapeText(card.alt)}"><source src="${momentFile(card,'mp4')}" type="video/mp4"></video>`
    :`<img src="${image}" alt="${escapeText(card.alt)}">`;
  return `<div class="wrap page moment-page">
    ${ownerView?'<a class="text-link" href="#profile/cards">بازگشت به کارت‌های دیجیتال من</a>':origin==='collection'?'<a class="text-link" href="#shop/moment">بازگشت به کالکشن لحظه</a>':''}
    <article class="moment-letter"><div class="moment-reading">
      <p class="eyebrow">کالکشن لحظه</p><h1>${momentTitle(card)}</h1>
      ${card.date?`<p class="moment-date">${escapeText(card.date)}</p>`:''}
      <p class="moment-text">${escapeText(card.text)}</p>
      ${origin==='collection'&&card.catalogId?`<button class="button secondary" data-card="${card.catalogId}" data-format="digital">سفارش با این تصویر</button>`:''}
    </div><figure class="moment-media">${media}</figure></article>
     ${(ownerView||origin==='collection')?sharingPanel(card):''}</div>`;
}
function momentPage(key,origin){
  const card=momentCards.find(item=>item.key===key);
  return letter(card,origin);
}
function giftPage(token){
  return letter(momentCards.find(card=>card.token===token));
}
function collectionPage(c){
  const title=`کالکشن ${c.name}`;
  const parent='<a href="#shop">فروشگاه</a><span aria-hidden="true">/</span>';
  const intro=`<section class="collection-intro">
      <div><h1>${title}</h1><p class="collection-subtitle">${c.subtitle}</p>
        <p class="page-intro">${c.paragraphs[0]}</p>
        <details class="prose"><summary>روایت کامل کالکشن</summary>${c.paragraphs.slice(1).map(s=>`<p>${s}</p>`).join('')}</details>
      </div>
      <img src="./assets/${c.key}.webp" alt="تصویر کالکشن ${c.name}">
    </section>`;
  if(c.key==='moment')return page(title,intro+momentGallery(momentCards,'collection'),parent);
  return page(title,`${intro}<section class="collection-catalog" aria-labelledby="catalog-title">
      <div class="shop-tools">
        <div><h2 id="catalog-title">کارت‌پستال‌های قابل سفارش</h2><p class="note" id="results-count" aria-live="polite"></p></div>
        <label class="search">${icon('search')}<input id="search" type="search" placeholder="جست‌وجو در طرح‌ها" aria-label="جست‌وجو در طرح‌های کالکشن ${c.name}" value="${escapeText(query)}"></label>
      </div>
      <div id="results"></div>
    </section>`,parent);
}
function about(){
  return page('درباره من',`<div class="about">
    <div><h1>درباره من | کیانا کریمی</h1>
      <div class="prose">
        <p>من کیانا کریمی هستم؛ علاقه‌مند به دنیای هنر، تصویر و روایت احساسات.</p>
        <p>همیشه باور داشتم بعضی احساسات را نمی‌توان به‌سادگی با کلمات بیان کرد؛ گاهی یک تصویر، یک شعر یا حتی یک جزئیات کوچک می‌تواند حرف‌هایی را بزند که مدت‌ها در دل ما مانده‌اند.</p>
        <p>«واژه» از همین نگاه متولد شد؛ از علاقه‌ام به پیوند میان هنر و احساس و از این ایده که بتوانم به آدم‌ها کمک کنم حرف‌هایی را که شاید گفتنشان برایشان دشوار است، به شکلی متفاوت بیان کنند.</p>
        <p>برای من، واژه فقط ساختن یک کارت‌پستال نیست؛ خلق فرصتی‌ست برای ثبت خاطره‌ها، زنده نگه داشتن احساسات و رساندن حرف‌هایی که شاید هیچ‌وقت گفته نشده‌اند.</p>
        <p>من کیانا کریمی هستم و اینجا، سکوت به واژه تبدیل می‌شود.</p>
      </div>
      <a class="button secondary" href="#contact">${icon('mail')} ارتباط با من</a>
    </div><img class="portrait" src="./assets/portrait.webp" alt="پرتره کیانا کریمی، کنار شاخه‌های شکوفه">
  </div>`);
}
function contact(){return page('ارتباط با واژه',`<div class="page-head"><h1>ارتباط با واژه</h1><p class="page-intro">برای صحبت درباره‌ی کارت‌پستال‌ها می‌تونی از این راه‌ها پیام بدی.</p></div><div class="contact-list"><a class="contact-link panel" href="mailto:Kianakarimi200317@gmail.com">${icon('mail')} ایمیل <bdi>Kianakarimi200317@gmail.com</bdi></a><a class="contact-link panel" href="https://wa.me/989176300653" target="_blank" rel="noopener">${icon('phone')} واتساپ <bdi>0917 630 0653</bdi></a></div>`)}
let draft=null, storyStep=0;
function showModal(){if(!modal.open)modal.showModal();modal.scrollTop=0}
function closeModal(){if(modal.open)modal.close();draft=null}
function story(step){
  storyStep=step;const slides=[`<img class="logo-big" src="./assets/vajeh.webp" alt="واژه"><h2 id="modal-title">روایت واژه</h2>`,`<h2 id="modal-title">سکوت، واژه می‌شود.</h2><p>${stories.brand[0]}</p>`,`<h2 id="modal-title">از یک احساس تا یک کارت</h2><p>${stories.brand[1]}</p><p>${stories.brand[2]}</p>`];
  modalContent.innerHTML=`<div class="story-slide"><p class="stage">${digits(step+1)} از ۳</p>${slides[step]}<button class="button primary" data-action="story-next">${step===2?'ورود به فروشگاه':'ادامه‌ی روایت'}</button></div>`;showModal();
}
const safePhoto=src=>/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(src||'')?src:'';
function artFor(id,photo){
  const src=safePhoto(photo);
  if(src)return `<img src="${src}" alt="تصویر شخصی‌سازی‌شده کارت">`;
  const card=byId(id);
  return card?.image?`<img src="${card.image}" alt="${escapeText(card.title)}">`:card?.svgArt||'';
}
function openCard(id,cartId=null,requestedFormat=null){
  const card=byId(id);if(!card)return;
  const item=cartId?person().cart.find(v=>v.uid===cartId):null;
  const choices=availableFormats(card);
  const format=item?.format||(choices.includes(requestedFormat)?requestedFormat:choices[0]);
  draft={id:card.id,uid:item?.uid||null,format,recipient:item?.recipient||'',sender:item?.sender||'',message:item?.message??card.suggestedQuote,photo:item?.photo||'',back:false};
  modalContent.innerHTML=`<p class="eyebrow">کالکشن ${card.collection}</p><h2 id="modal-title" class="dialog-title">${card.title}</h2><p class="note">${card.description}</p><div class="compose"><div class="art-side"><div id="card-preview" class="preview-paper"></div><div class="preview-controls"><span class="preview-note" id="face-label"></span><button class="small-link" data-action="flip">برگرداندن کارت</button></div></div><form id="compose-form"><fieldset><legend>نوع کارت</legend><div class="options">${choices.map(v=>`<label><input type="radio" name="format" value="${v}" ${draft.format===v?'checked':''}>${formats[v]}</label>`).join('')}</div></fieldset><div class="form-grid"><label class="field">برای<input id="recipient" placeholder="نام گیرنده" maxlength="60" value="${escapeText(draft.recipient)}"></label><label class="field">از طرف<input id="sender" placeholder="نام فرستنده" maxlength="60" value="${escapeText(draft.sender)}"></label></div><label class="field">پیام پشت کارت<textarea id="message" rows="3" maxlength="500">${escapeText(draft.message)}</textarea></label><details><summary>استفاده از تصویر دلخواه</summary><label class="field">تصویر روی کارت<input id="photo-upload" type="file" accept="image/jpeg,image/png,image/webp"></label><button class="small-link" type="button" data-action="reset-art">بازگشت به طرح آماده</button></details><div class="form-footer"><span id="draft-price"></span><button class="button primary" id="save-item" type="submit">${draft.uid?'ذخیره تغییرات':'افزودن به سبد'}</button></div></form></div>`;
  updatePreview();showModal();
}
function updatePreview(){
  if(!draft)return;$('#card-preview').innerHTML=draft.back?`<span class="preview-note">برای ${escapeText(draft.recipient||'…')}</span><p>${escapeText(draft.message||'…')}</p><span class="preview-note">از طرف ${escapeText(draft.sender||'…')}</span>`:artFor(draft.id,draft.photo);
  $('#face-label').textContent=draft.back?'پشت کارت':'روی کارت';$('#draft-price').textContent=money(formatsPrice(byId(draft.id),draft.format));
}
async function resizeImage(file){
  if(!['image/jpeg','image/webp','image/png'].includes(file.type))throw Error('یک تصویر JPG، PNG یا WebP انتخاب کن.');
  const url=URL.createObjectURL(file);
  try{const img=new Image();img.src=url;await img.decode();const ratio=Math.min(1,800/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));const ctx=canvas.getContext('2d');ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/jpeg',.72)}
  finally{URL.revokeObjectURL(url)}
}

const total=items=>items.reduce((sum,c)=>sum+c.price*c.qty,0);
function orderLines(items){return items.map(v=>`<div class="order"><div class="split"><strong>${byId(v.id)?.title||'کارت‌پستال'}</strong><span>${money(v.price*v.qty)}</span></div><p class="note">${formats[v.format]} · ${digits(v.qty)} عدد${v.recipient?' · برای '+escapeText(v.recipient):''}</p><p>${escapeText(v.message)}</p></div>`).join('')}
function cartPage(){
  const cart=person().cart;
  const content=cart.length?`<div class="cart-layout"><div class="panel">${cart.map(item=>`<div class="line-item"><div class="line-image">${artFor(item.id,item.photo)}</div><div><h3>${byId(item.id).title}</h3><div class="note">${formats[item.format]} · ${money(item.price)}${item.recipient?' · برای '+escapeText(item.recipient):''}</div><div class="line-actions"><button class="small-link" data-edit-item="${item.uid}">ویرایش کارت</button><button class="small-link" data-remove-item="${item.uid}">حذف</button></div></div><div class="stepper"><button data-qty="1" data-uid="${item.uid}" aria-label="افزایش تعداد" ${item.qty>=99?'disabled':''}>+</button><span>${digits(item.qty)}</span><button data-qty="-1" data-uid="${item.uid}" aria-label="کاهش تعداد" ${item.qty<=1?'disabled':''}>−</button></div></div>`).join('')}</div><aside class="panel summary"><h2>خلاصه سفارش</h2><div class="totals"><span>تعداد کارت‌ها</span><strong>${digits(cart.reduce((s,c)=>s+c.qty,0))}</strong></div><div class="totals"><span>جمع کارت‌ها</span><strong>${money(total(cart))}</strong></div><a class="button primary" href="#checkout">بررسی و ثبت سفارش</a><a class="button secondary" href="#shop">ادامه‌ی خرید</a></aside></div>`:empty('سبد خریدت خالی است','یک کارت از کالکشن مورد علاقه‌ات انتخاب کن.','#shop','دیدن کارت‌پستال‌ها','bag');
  return page('سبد خرید',`<div class="page-head"><h1>سبد خرید</h1></div>${content}`);
}
function checkoutPage(){
  if(!person().cart.length)return cartPage();
  const physical=person().cart.some(i=>i.format!=='digital');
  return page('ثبت سفارش',`<div class="page-head"><h1>مرور و ثبت سفارش</h1><p class="page-intro">این سفارش برای تمرین ارائه است. مبلغی پرداخت نمی‌شود.</p></div><div class="cart-layout"><section class="panel"><h2>کارت‌های انتخاب‌شده</h2>${orderLines(person().cart)}</section><form class="panel summary" id="checkout-form"><h2>اطلاعات سفارش</h2>${physical?`<label class="field">نشانی نمایشی<textarea required maxlength="250" name="address" placeholder="یک نشانی فرضی برای تمرین" rows="2">${escapeText(person().address)}</textarea></label><p class="note">روش تحویل نمونه: پست عادی</p><div class="totals"><span>ارسال نمایشی</span><span>رایگان</span></div>`:'<p class="note">کارت دیجیتال در پنل همین حساب نمایش داده می‌شود.</p>'}<div class="totals"><span>مبلغ کل نمونه</span><strong>${money(total(person().cart))}</strong></div><button class="button primary">ثبت سفارش نمایشی</button><a class="button secondary" href="#cart">بازگشت به سبد</a></form></div>`);
}
const profileTabs={orders:'سفارش‌ها',cards:'کارت‌های دیجیتال',favorites:'علاقه‌مندی‌ها',info:'مشخصات و نشانی'};
function cardsPanel(){
  const p=person();
  const fromOrders=p.orders.flatMap(o=>o.items.filter(i=>i.format!=='physical'));
  const all=[...p.cards,...fromOrders];
  const gallery=momentGallery(momentCards.filter(card=>card.owner===state.active),'profile');
  if(!all.length)return gallery||empty('هنوز کارت دیجیتالی در این پنل نیست','کارت‌های شخصی این حساب اینجا قرار می‌گیرند. برای امتحان، یک کارت دیجیتال سفارش بده.','#shop','انتخاب کارت دیجیتال');
  return `${gallery}<div class="grid-two">${all.map(i=>`<article class="panel personal-card"><h2>${escapeText(i.title||byId(i.id)?.title||'کارت من')}</h2><div class="preview-paper">${artFor(i.id,i.photo)}</div>${i.recipient?`<span class="note">برای ${escapeText(i.recipient)}</span>`:''}<p>${escapeText(i.message)}</p>${i.sender?`<p class="note">از طرف ${escapeText(i.sender)}</p>`:''}</article>`).join('')}</div>`;
}
function profileContent(tab){
  const p=person();
  if(tab==='cards')return cardsPanel();
  if(tab==='favorites'){
    const cards=p.favorites.map(id=>postcards.find(card=>card.id===id)).filter(Boolean);
    return cards.length?`<div class="product-grid">${cards.map(product).join('')}</div>`:empty('هنوز کارتی ذخیره نکرده‌ای','با زدن قلب روی یک طرح، آن را اینجا نگه دار.','#shop','دیدن فروشگاه','heart');
  }
  if(tab==='info')return `<form class="panel" id="info-form"><h2>مشخصات حساب نمایشی</h2><label class="field">نام نمایشی<input name="name" required maxlength="40" value="${escapeText(p.name)}"></label><label class="field">نشانی نمایشی<textarea name="address" maxlength="250" rows="2">${escapeText(p.address)}</textarea></label><button class="button primary">ذخیره مشخصات</button></form>`;
  return p.orders.length?`<div class="panel">${p.orders.map(o=>`<details class="order"><summary>سفارش ${escapeText(o.number)} · ${money(total(o.items))}</summary><p class="note">ثبت‌شده در دمو · ${new Date(o.date).toLocaleDateString('fa-IR')}</p>${orderLines(o.items)}${o.address?`<p class="note">نشانی: ${escapeText(o.address)}</p>`:''}</details>`).join('')}</div>`:empty('هنوز سفارشی ثبت نکرده‌ای','بعد از ثبت سفارش نمایشی، جزئیات کارت‌ها را اینجا می‌بینی.','#shop','دیدن فروشگاه','receipt');
}
function profilePage(key){
  const tab=Object.hasOwn(profileTabs,key)?key:'cards';
  return page('پنل کاربری',`<div class="split page-head"><div><h1>پنل کاربری</h1><p class="note">داده‌های هر حساب نمایشی در همین مرورگر ذخیره می‌شوند.</p></div><div class="profile-switch"><label for="visitor">حساب نمایشی</label><select id="visitor">${Object.entries(state.people).map(([id,p])=>`<option value="${id}" ${id===state.active?'selected':''}>${escapeText(p.name)}</option>`).join('')}</select></div></div><div class="tabs">${Object.entries(profileTabs).map(([k,v])=>`<a class="chip ${tab===k?'active':''}" href="#profile/${k}" ${tab===k?'aria-current="page"':''}>${v}</a>`).join('')}</div><div class="tab-panel">${profileContent(tab)}</div>`);
}
function receiptPage(key){
  const order=person().orders.find(o=>o.uid===key);
  if(!order)return profilePage('orders');
  return page('رسید سفارش',`<div class="page-head"><p class="eyebrow">سفارش نمایشی ثبت شد</p><h1>رسید سفارش ${escapeText(order.number)}</h1></div><div class="panel"><div class="totals"><strong>مبلغ کل نمونه</strong><strong>${money(total(order.items))}</strong></div>${orderLines(order.items)}</div><div class="actions"><a href="#profile/orders" class="button primary">${icon('user')} سفارش‌های من</a><a class="button secondary" href="#shop">بازگشت به فروشگاه</a></div>`);
}
function route(){
  if(location.hash.length>1)return location.hash.slice(1).split('/');
  const query=new URLSearchParams(location.search);
  return query.has('card')?['gift',query.get('card')]:['home'];
}
const pageNames={moment:'کارت لحظه',home:'خانه',shop:'فروشگاه',cart:'سبد خرید',checkout:'ثبت سفارش',receipt:'رسید سفارش',profile:'پنل کاربری',about:'درباره من',contact:'ارتباط با واژه'};
function render(){
  const [name,key,origin]=route();
  const selected=name==='shop'?collection(key):null;
  if(name==='collections'||(name==='shop'&&key&&!selected)){
    location.replace('#shop');
    return;
  }
  const pages={gift:giftPage,moment:momentPage,home,shop:shopPage,about,contact,cart:cartPage,checkout:checkoutPage,profile:profilePage,receipt:receiptPage};
  const pageFn=Object.hasOwn(pages,name)?pages[name]:home;
  main.innerHTML=selected?collectionPage(selected):pageFn(key,origin);
  document.body.classList.toggle('recipient-view',name==='gift');
  document.querySelectorAll('a.logo').forEach(logo=>{logo.href=name==='gift'?'./index.html#home':'#home'});
  document.title=`${name==='gift'||name==='moment'||selected?(main.querySelector('h1')?.textContent||'کارت لحظه'):(pageNames[name]||'خانه')} | واژه`;
  if(selected&&selected.key!=='moment')renderProducts(selected);
  main.querySelectorAll('.product-art svg').forEach(svg=>svg.setAttribute('aria-hidden','true'));
  document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  headerState();$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
}
window.addEventListener('hashchange',()=>{query='';closeModal();render();window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true})});
window.addEventListener('storage',e=>{if(e.key===storageKey){state=readState();closeModal();render()}});
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
modal.addEventListener('close',()=>{draft=null});
document.addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button)return;
  const d=button.dataset;
  if(button.id==='menu'){const open=$('#nav').classList.toggle('open');button.setAttribute('aria-expanded',String(open));return}
  if(button.classList.contains('close')){closeModal();return}
  if(d.card){openCard(d.card,null,d.format);return}
  if(d.favorite){
    const id=Number(d.favorite);if(change(p=>{p.favorites=p.favorites.includes(id)?p.favorites.filter(v=>v!==id):[...p.favorites,id]})){
      if(route()[0]==='profile')render();else button.setAttribute('aria-pressed',String(person().favorites.includes(id)));
    }return;
  }
  if(d.editItem){const item=person().cart.find(i=>i.uid===d.editItem);if(item)openCard(item.id,item.uid);return}
  if(d.removeItem){if(change(p=>p.cart=p.cart.filter(i=>i.uid!==d.removeItem)))render();return}
  if(d.qty){if(change(p=>{const i=p.cart.find(v=>v.uid===d.uid);if(i)i.qty=Math.min(99,Math.max(1,i.qty+Number(d.qty)))}))render();return}
  switch(d.action){
    case 'story':story(0);break;
    case 'story-next':if(storyStep<2)story(storyStep+1);else{closeModal();location.hash='shop'}break;
    case 'flip':if(draft){draft.back=!draft.back;updatePreview()}break;
    case 'reset-art':if(draft){draft.photo='';draft.back=false;$('#photo-upload').value='';updatePreview()}break;
  }
});
document.addEventListener('input',e=>{
  const node=e.target;
  if(node.id==='search'){query=node.value;renderProducts(collection(route()[1]));return}
  if(draft&&['recipient','sender','message'].includes(node.id)){draft[node.id]=node.value;draft.back=true;updatePreview()}
});
document.addEventListener('change',async e=>{
  const node=e.target;
  if(node.id==='visitor'){if(Object.hasOwn(state.people,node.value)&&change((p,s)=>{s.active=node.value}))render();return}
  if(draft&&node.name==='format'){draft.format=node.value;updatePreview();return}
  if(node.id==='photo-upload'&&node.files[0]&&draft){
    const target=draft, file=node.files[0], save=$('#save-item');save.disabled=true;
    try{const photo=await resizeImage(file);if(draft===target&&node.files[0]===file){draft.photo=photo;draft.back=false;updatePreview()}}
    catch{if(draft===target){node.value='';node.setCustomValidity('تصویر خوانده نشد. یک فایل JPG، PNG یا WebP انتخاب کن.');node.reportValidity();node.setCustomValidity('')}}
    finally{if(draft===target)save.disabled=false}
  }
});
document.addEventListener('submit',e=>{
  e.preventDefault();const form=e.target;
  if(form.id==='compose-form'&&draft){
    const card=byId(draft.id), item={id:card.id,uid:draft.uid||uid(),format:draft.format,recipient:draft.recipient.trim(),sender:draft.sender.trim(),message:draft.message.trim(),photo:draft.photo,price:formatsPrice(card,draft.format),qty:1};
    const editing=draft.uid;
    if(change(p=>{const old=p.cart.find(i=>i.uid===item.uid);if(old)Object.assign(old,item,{qty:old.qty});else p.cart.push(item)})){
      closeModal();if(route()[0]==='cart')render();notify(editing?'تغییرات کارت ذخیره شد.':'کارت به سبد خرید افزوده شد.');
    }return;
  }
  if(form.id==='info-form'){
    const fields=new FormData(form),name=String(fields.get('name')).trim();if(!name){form.elements.name.focus();return}
    if(change(p=>{p.name=name;p.address=String(fields.get('address')).trim()})){render();notify('مشخصات ذخیره شد.')}return;
  }
  if(form.id==='checkout-form'){
    const number=`و-${digits(Date.now()%1000000)}`,id=uid();const fields=new FormData(form);
    const address=String(fields.get('address')||'').trim();
    if(form.elements.address&&!address){form.elements.address.focus();return}
    let created=false;
    if(change(p=>{if(!p.cart.length)return;const order={uid:id,number,date:new Date().toISOString(),items:p.cart,address};p.orders.unshift(order);if(address)p.address=address;p.cart=[];created=true})&&created)location.hash='receipt/'+id;
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu').focus()}});
render();


const momentBacks = {
  '01': '1.webp',
  '02': '5.webp',
  '03': '4.webp',
  '04': '6.webp',
  '05': '3.webp',
  '06': '2.webp'
};

function momentBackFile(card) {
  return './assets/moments/backs/' + momentBacks[card.key];
}

momentGallery = function(cards, origin) {
  const heading = origin === 'profile'
    ? 'کارت‌های من'
    : 'کارت‌پستال‌های لحظه';

  if (!cards.length) return '';

  return `<section class="moment-gallery">
    <div class="section-bar">
      <h2>${heading}</h2>
      <span class="note">${digits(cards.length)} کارت</span>
    </div>

    <div class="moment-list">
      ${cards.map(card => `
        <article class="moment-tile">
          <button type="button"
            class="moment-cover moment-flip"
            data-moment-stage
            data-moment-flip
            aria-pressed="false"
            aria-label="برگرداندن ${momentTitle(card)}">

            <div class="moment-face" data-front>
              <img src="${momentFile(card,'webp')}"
                alt="${escapeText(card.alt)}" loading="lazy">
              ${card.kind === 'video'
                ? '<span class="moment-kind">ویدئو</span>' : ''}
            </div>

            <img class="moment-back"
              data-back hidden loading="lazy"
              src="${momentBackFile(card)}"
              alt="پشت ${momentTitle(card)}">

            <span class="flip-label">↻ پشت کارت</span>
          </button>

          <a class="moment-caption"
            href="#moment/${card.key}/${origin}">
            <h3>${momentTitle(card)}</h3>
            <p>${escapeText(card.text)}</p>
            ${card.date
              ? `<small>${escapeText(card.date)}</small>` : ''}
            <span class="moment-open">مشاهده کارت و QR</span>
          </a>
        </article>
      `).join('')}
    </div>
  </section>`;
};

const originalMomentLetter = letter;

letter = function(card, origin = 'gift') {
  const html = originalMomentLetter(card, origin);
  if (!card) return html;

  const template = document.createElement('template');
  template.innerHTML = html;

  const figure = template.content.querySelector('.moment-media');
  if (!figure) return html;

  const front = figure.innerHTML;
  figure.setAttribute('data-moment-stage', '');

  figure.innerHTML = `
    <div class="moment-detail-front" data-front>
      ${front}
    </div>
    <img class="moment-back" data-back hidden
      src="${momentBackFile(card)}"
      alt="پشت ${momentTitle(card)}">
    <button type="button"
      class="button secondary"
      data-moment-flip
      aria-pressed="false">
      <span class="flip-label">↻ مشاهده پشت کارت</span>
    </button>
  `;

  return template.innerHTML;
};

document.addEventListener('click', event => {
  const button = event.target.closest('[data-moment-flip]');
  if (!button) return;

  const stage = button.closest('[data-moment-stage]');
  const front = stage.querySelector('[data-front]');
  const back = stage.querySelector('[data-back]');
  const showBack = back.hidden;

  if (showBack) front.querySelector('video')?.pause();

  front.hidden = showBack;
  back.hidden = !showBack;

  button.setAttribute('aria-pressed', String(showBack));

  const label = button.querySelector('.flip-label');
  label.textContent = showBack
    ? '↻ روی کارت' : '↻ پشت کارت';

  stage.classList.add('moment-turned');
});

const momentStyles = document.createElement('style');

momentStyles.textContent = `
  .moment-flip {
    display: block;
    padding: 0;
    width: 100%;
    cursor: pointer;
    position: relative;
  }

  .moment-face {
    width: 100%;
    height: 100%;
  }

  .moment-cover .moment-back {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: white;
  }

  .moment-cover .flip-label {
    position: absolute;
    bottom: 8px;
    left: 8px;
    background: #001c55ed;
    color: white;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: .8rem;
  }

  .moment-detail-front {
    width: 100%;
  }

  .moment-media .moment-back {
    width: 100%;
    object-fit: contain;
    background: white;
  }

  .moment-media .button {
    margin-top: 12px;
  }

  .moment-turned [data-front]:not([hidden]),
  .moment-turned [data-back]:not([hidden]) {
    animation: vajehTurn .35s ease;
  }

  @keyframes vajehTurn {
    from {
      transform: perspective(1000px) rotateY(90deg);
      opacity: .4;
    }
    to {
      transform: perspective(1000px) rotateY(0);
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .moment-turned [data-front],
    .moment-turned [data-back] {
      animation: none !important;
    }
  }
`;

document.head.appendChild(momentStyles);
render();

