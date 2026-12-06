import {translatedCopy} from './localeActions.js';
import React,{createContext,useContext,useState,useEffect} from 'react';
const rows={
en:['Language','Home','Earn','Stake','Assets','My','English'],
ur:['زبان','ہوم','کمائیں','اسٹیک','اثاثے','میرا اکاؤنٹ','اردو'],
ar:['اللغة','الرئيسية','اكسب','التحصيص','الأصول','حسابي','العربية'],
hi:['भाषा','होम','कमाएँ','स्टेक','संपत्तियाँ','मेरा खाता','हिन्दी'],
bn:['ভাষা','হোম','আয়','স্টেক','সম্পদ','আমার অ্যাকাউন্ট','বাংলা'],
zh:['语言','首页','赚取','质押','资产','我的','简体中文'],
'zh-Hant':['語言','首頁','賺取','質押','資產','我的','繁體中文'],
ja:['言語','ホーム','獲得','ステーク','資産','マイページ','日本語'],
ko:['언어','홈','수익','스테이킹','자산','내 계정','한국어'],
es:['Idioma','Inicio','Ganar','Participar','Activos','Mi cuenta','Español'],
fr:['Langue','Accueil','Gagner','Staking','Actifs','Mon compte','Français'],
de:['Sprache','Start','Verdienen','Staking','Vermögen','Mein Konto','Deutsch'],
pt:['Idioma','Início','Ganhar','Staking','Ativos','Minha conta','Português'],
it:['Lingua','Home','Guadagna','Staking','Asset','Il mio conto','Italiano'],
ru:['Язык','Главная','Заработок','Стейкинг','Активы','Мой аккаунт','Русский'],
tr:['Dil','Ana sayfa','Kazan','Stake','Varlıklar','Hesabım','Türkçe'],
id:['Bahasa','Beranda','Dapatkan','Staking','Aset','Akun saya','Bahasa Indonesia'],
ms:['Bahasa','Utama','Peroleh','Staking','Aset','Akaun saya','Bahasa Melayu'],
vi:['Ngôn ngữ','Trang chủ','Kiếm','Staking','Tài sản','Tài khoản','Tiếng Việt'],
th:['ภาษา','หน้าหลัก','รับ','สเตก','สินทรัพย์','บัญชีของฉัน','ไทย'],
fa:['زبان','خانه','کسب','استیک','دارایی‌ها','حساب من','فارسی'],
fil:['Wika','Home','Kumita','Stake','Mga asset','Account ko','Filipino'],
sw:['Lugha','Nyumbani','Pata','Staking','Mali','Akaunti yangu','Kiswahili'],
nl:['Taal','Start','Verdienen','Staking','Activa','Mijn account','Nederlands'],
pl:['Język','Start','Zarabiaj','Staking','Aktywa','Moje konto','Polski'],
uk:['Мова','Головна','Заробіток','Стейкінг','Активи','Мій акаунт','Українська'],
ta:['மொழி','முகப்பு','சம்பாதி','ஸ்டேக்','சொத்துகள்','என் கணக்கு','தமிழ்'],
te:['భాష','హోమ్','సంపాదించు','స్టేక్','ఆస్తులు','నా ఖాతా','తెలుగు'],
pa:['ਭਾਸ਼ਾ','ਹੋਮ','ਕਮਾਓ','ਸਟੇਕ','ਸੰਪਤੀਆਂ','ਮੇਰਾ ਖਾਤਾ','ਪੰਜਾਬੀ'],
ne:['भाषा','गृह','कमाउनुहोस्','स्टेक','सम्पत्ति','मेरो खाता','नेपाली'],
he:['שפה','בית','להרוויח','סטייקינג','נכסים','החשבון שלי','עברית'],
el:['Γλώσσα','Αρχική','Κέρδη','Staking','Περιουσία','Λογαριασμός','Ελληνικά'],
ro:['Limbă','Acasă','Câștigă','Staking','Active','Contul meu','Română'],
sv:['Språk','Hem','Tjäna','Staking','Tillgångar','Mitt konto','Svenska'],
am:['ቋንቋ','መነሻ','አግኝ','ስቴክ','ንብረቶች','መለያዬ','አማርኛ']
};
const keys=['Language','Home','Earn','Stake','Assets','My'];
export const languages=Object.entries(rows).map(([code,row])=>({code,name:row[6]}));
const Context=createContext({code:'en',setCode:()=>{},t:k=>k});
export function LocaleProvider({children}){const [code,setCode]=useState(()=>{try{const k=localStorage.getItem('nova-language');const browser=navigator.language||'en';return Object.hasOwn(rows,k)?k:Object.hasOwn(rows,browser)?browser:Object.hasOwn(rows,browser.split('-')[0])?browser.split('-')[0]:'en'}catch{return 'en'}});useEffect(()=>{document.documentElement.lang=code;try{localStorage.setItem('nova-language',code)}catch{}},[code]);const t=k=>rows[code]?.[keys.indexOf(k)]||translatedCopy(code,k)||k;return <Context.Provider value={{code,setCode,t}}>{children}</Context.Provider>}
export function useLocale(){return useContext(Context)}
export function LanguageMenu({onClose}){const {code,setCode,t}=useLocale(),[query,setQuery]=useState('');return <div className="language-menu nova-language-menu"><strong>{t('Language')}</strong><input type="search" aria-label="Search languages" placeholder="Search languages" value={query} onChange={e=>setQuery(e.target.value)}/><div className="nova-language-list">{languages.filter(l=>(l.name+' '+l.code).toLowerCase().includes(query.toLowerCase())).map(l=><button key={l.code} type="button" lang={l.code} dir="auto" aria-pressed={code===l.code} onClick={()=>{setCode(l.code);onClose()}}>{l.name}{code===l.code?' ✓':''}</button>)}</div></div>}
