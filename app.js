const samples={
 AAPL:{dir:"অপেক্ষা করুন",conf:"—",reason:"লাইভ মূল্য ও ভলিউম ডেটা যুক্ত নেই। নির্ভরযোগ্য ডেটা ছাড়া দিক নির্ধারণ করা হবে না।",trend:"তথ্য অপর্যাপ্ত",risk:"মূল্যায়ন সম্ভব নয়"},
 MSFT:{dir:"অপেক্ষা করুন",conf:"—",reason:"Microsoft-এর বাস্তব বাজার ডেটা সংযুক্ত নয়।",trend:"তথ্য অপর্যাপ্ত",risk:"মূল্যায়ন সম্ভব নয়"},
 NVDA:{dir:"অপেক্ষা করুন",conf:"—",reason:"NVIDIA-এর বাস্তব বাজার ডেটা সংযুক্ত নয়।",trend:"তথ্য অপর্যাপ্ত",risk:"মূল্যায়ন সম্ভব নয়"},
 AMZN:{dir:"অপেক্ষা করুন",conf:"—",reason:"Amazon-এর বাস্তব বাজার ডেটা সংযুক্ত নয়।",trend:"তথ্য অপর্যাপ্ত",risk:"মূল্যায়ন সম্ভব নয়"},
 SPY:{dir:"অপেক্ষা করুন",conf:"—",reason:"S&P 500 ETF-এর বাস্তব বাজার ডেটা সংযুক্ত নয়।",trend:"তথ্য অপর্যাপ্ত",risk:"মূল্যায়ন সম্ভব নয়"},
 QQQ:{dir:"অপেক্ষা করুন",conf:"—",reason:"Nasdaq 100 ETF-এর বাস্তব বাজার ডেটা সংযুক্ত নয়।",trend:"তথ্য অপর্যাপ্ত",risk:"মূল্যায়ন সম্ভব নয়"}
};
let timeframe="১ দিন";
document.querySelectorAll(".tf").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tf").forEach(x=>x.classList.remove("active"));b.classList.add("active");timeframe=b.dataset.tf;document.getElementById("time").textContent=timeframe;}));
function render(){const s=samples[document.getElementById("asset").value];document.getElementById("direction").textContent=s.dir;document.getElementById("confidence").textContent=s.conf;document.getElementById("reason").textContent=s.reason;document.getElementById("trend").textContent=s.trend;document.getElementById("risk").textContent=s.risk;document.getElementById("time").textContent=timeframe;}
document.getElementById("asset").addEventListener("change",render);document.getElementById("analyze").addEventListener("click",()=>{render();document.getElementById("reason").textContent="বিশ্লেষণ চালানো হয়েছে, কিন্তু লাইভ ডেটা/API না থাকায় কোনো BUY বা SELL সংকেত দেওয়া নিরাপদ নয়।";});render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
