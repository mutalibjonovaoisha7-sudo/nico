// Google Apps Script — Telegramga demo bron so‘rovini yuborish.
// Token va chat ID ni faqat shu maxfiy server-side loyihaga kiriting.
const BOT_TOKEN = "PASTE_BOT_TOKEN_HERE";
const CHAT_ID = "PASTE_CHAT_ID_HERE";
function doPost(e){
 try{
  const d=JSON.parse(e.postData.contents||"{}");
  const clean=v=>String(v||"—").replace(/[<>]/g,"");
  const msg="✈️ <b>NICO HAVO YO‘LLARI — BRON SO‘ROVI</b>\n\n"+
  "👤 Ism: "+clean(d.name)+"\n📞 Telefon: "+clean(d.phone)+"\n📧 Email: "+clean(d.email)+
  "\n🛫 Reys: "+clean(d.flight)+"\n📍 "+clean(d.from)+" → "+clean(d.to)+
  "\n📅 Sana: "+clean(d.date)+"\n🕒 "+clean(d.depart)+" – "+clean(d.arrive)+
  "\n💺 Klass: "+clean(d.travelClass)+"\n💰 Demo narx: "+clean(d.price)+
  "\n📝 Izoh: "+clean(d.note)+"\n\n⚠️ Demo so‘rov, chipta tasdig‘i emas.";
  const r=UrlFetchApp.fetch("https://api.telegram.org/bot"+BOT_TOKEN+"/sendMessage",{method:"post",contentType:"application/json",payload:JSON.stringify({chat_id:CHAT_ID,text:msg,parse_mode:"HTML"}),muteHttpExceptions:true});
  return ContentService.createTextOutput(JSON.stringify({ok:r.getResponseCode()===200})).setMimeType(ContentService.MimeType.JSON);
 }catch(err){return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON)}
}
