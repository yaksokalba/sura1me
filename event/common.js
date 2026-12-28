var SB='https://gddlzjcoavndcrjfbpcb.supabase.co', KEY='sb_publishable_UDWYubPvAHkeu8K8UysHjg__W1zz6v-';
function rpc(fn,args){return fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(args||{})}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
function $(id){return document.getElementById(id);}
function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;}
function digits(s){return String(s||'').replace(/[^0-9]/g,'');}
