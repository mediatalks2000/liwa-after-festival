import {makeEnquiry} from './model.mjs';
let language = 'ar';
const demoNames = { en: 'Liwa Demo Producer', ar: 'منتج تجريبي من ليوا' };
const $ = id => document.getElementById(id);
function translate() { document.documentElement.lang = language; document.body.dir = language === 'ar' ? 'rtl' : 'ltr'; document.querySelectorAll('[data-en]').forEach(el => {el.textContent = el.dataset[language];}); $('lang').textContent = language === 'en' ? 'العربية' : 'English'; $('producer').placeholder = demoNames[language]; if (Object.values(demoNames).includes(producer)) { producer = demoNames[language]; $('producerTitle').textContent = producer; } }
function msg(en, ar) {return language === 'ar' ? ar : en;}
function download(name, text, type='application/json') {const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

let producer=demoNames.en;
function createDraft(){try{$('draft').value=makeEnquiry({productId:$('product').value,quantity:$('quantity').value,producer,language,area:$('area').value,date:$('date').value});$('draftStatus').textContent=msg('Draft ready. Nothing has been sent.','المسودة جاهزة. لم يتم إرسال شيء.');}catch{$('draft').value='';$('draftStatus').textContent=msg('Choose a valid product, quantity (1–20), and producer name.','اختر منتجًا وكمية صحيحة (1–20) واسم منتج.');}}
$('preview').addEventListener('click',()=>{const value=$('producer').value.trim();if(!value||value.length>80){$('previewStatus').textContent=msg('Enter a display name (1–80 characters).','أدخل اسمًا من 1 إلى 80 حرفًا.');return;}producer=value;$('producerTitle').textContent=producer;$('previewStatus').textContent=msg('Local preview updated. Not published.','تم تحديث المعاينة محليًا، ولم تُنشر.');$('draft').value='';$('draftStatus').textContent='';});
$('enquiryForm').addEventListener('submit',e=>{e.preventDefault();createDraft();});
for(const id of ['product','quantity','area','date'])$(id).addEventListener('input',()=>{$('draft').value='';$('draftStatus').textContent='';});
$('download').addEventListener('click',()=>{if(!$('draft').value){$('draftStatus').textContent=msg('Create a draft first.','أنشئ مسودة أولًا.');return;}download('liwa-demo-enquiry.txt',$('draft').value,'text/plain;charset=utf-8');$('draftStatus').textContent=msg('Draft downloaded, not sent.','تم تنزيل المسودة، ولم تُرسل.');});
$('copy').addEventListener('click',async()=>{if(!$('draft').value){$('draftStatus').textContent=msg('Create a draft first.','أنشئ مسودة أولًا.');return;}try{await navigator.clipboard.writeText($('draft').value);$('draftStatus').textContent=msg('Copied. Nothing is sent unless you paste and send it yourself.','تم النسخ. لن يُرسل شيء إلا إذا لصقته وأرسلته بنفسك.');}catch{$('draft').select();$('draftStatus').textContent=msg('Select the text and copy it.','حدّد النص وانسخه.');}});
$('lang').addEventListener('click',()=>{language=language==='en'?'ar':'en';translate();$('previewStatus').textContent='';if($('draft').value)createDraft();});translate();
