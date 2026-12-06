const keys=['Sign in','Sign up','Reserve','Verify','Collections','Auction','More'];
const translations={
 ur:'سائن ان|رجسٹر کریں|ریزرو|تصدیق|مجموعے|نیلامی|مزید',
 ar:'تسجيل الدخول|إنشاء حساب|حجز|تحقق|المجموعات|المزاد|المزيد',
 hi:'साइन इन|साइन अप|आरक्षित करें|सत्यापित करें|संग्रह|नीलामी|और',
 bn:'সাইন ইন|নিবন্ধন|সংরক্ষণ|যাচাই|সংগ্রহ|নিলাম|আরও',
 zh:'登录|注册|预约|验证|系列|拍卖|更多',
 'zh-Hant':'登入|註冊|預約|驗證|系列|拍賣|更多',
 ja:'ログイン|登録|予約|認証|コレクション|オークション|もっと見る',
 ko:'로그인|가입|예약|인증|컬렉션|경매|더 보기',
 es:'Iniciar sesión|Registrarse|Reservar|Verificar|Colecciones|Subasta|Más',
 fr:'Se connecter|Créer un compte|Réserver|Vérifier|Collections|Enchères|Plus',
 de:'Anmelden|Registrieren|Reservieren|Verifizieren|Sammlungen|Auktion|Mehr',
 pt:'Entrar|Criar conta|Reservar|Verificar|Coleções|Leilão|Mais',
 it:'Accedi|Registrati|Prenota|Verifica|Collezioni|Asta|Altro',
 ru:'Войти|Регистрация|Резерв|Проверка|Коллекции|Аукцион|Ещё',
 tr:'Giriş yap|Kaydol|Rezerve et|Doğrula|Koleksiyonlar|Açık artırma|Daha fazla',
 id:'Masuk|Daftar|Pesan|Verifikasi|Koleksi|Lelang|Lainnya',
 ms:'Log masuk|Daftar|Tempah|Sahkan|Koleksi|Lelongan|Lagi',
 vi:'Đăng nhập|Đăng ký|Đặt trước|Xác minh|Bộ sưu tập|Đấu giá|Thêm',
 th:'เข้าสู่ระบบ|สมัครสมาชิก|จอง|ยืนยัน|คอลเลกชัน|ประมูล|เพิ่มเติม',
 fa:'ورود|ثبت‌نام|رزرو|تأیید|مجموعه‌ها|مزایده|بیشتر',
 fil:'Mag-sign in|Magrehistro|Magreserba|Beripikahin|Mga koleksyon|Subasta|Higit pa',
 sw:'Ingia|Jisajili|Hifadhi nafasi|Thibitisha|Mikusanyiko|Mnada|Zaidi',
 nl:'Inloggen|Registreren|Reserveren|Verifiëren|Collecties|Veiling|Meer',
 pl:'Zaloguj się|Zarejestruj się|Rezerwuj|Weryfikuj|Kolekcje|Aukcja|Więcej',
 uk:'Увійти|Зареєструватися|Резерв|Перевірка|Колекції|Аукціон|Більше',
 ta:'உள்நுழை|பதிவு செய்|முன்பதிவு|சரிபார்|தொகுப்புகள்|ஏலம்|மேலும்',
 te:'లాగిన్|నమోదు|రిజర్వ్|ధృవీకరించు|సేకరణలు|వేలం|మరిన్ని',
 pa:'ਸਾਈਨ ਇਨ|ਰਜਿਸਟਰ ਕਰੋ|ਰਿਜ਼ਰਵ|ਤਸਦੀਕ|ਸੰਗ੍ਰਹਿ|ਨੀਲਾਮੀ|ਹੋਰ',
 ne:'लगइन|दर्ता|आरक्षण|प्रमाणीकरण|सङ्ग्रह|लिलामी|थप',
 he:'כניסה|הרשמה|שריון|אימות|אוספים|מכירה פומבית|עוד',
 el:'Σύνδεση|Εγγραφή|Κράτηση|Επαλήθευση|Συλλογές|Δημοπρασία|Περισσότερα',
 ro:'Autentificare|Înregistrare|Rezervă|Verifică|Colecții|Licitație|Mai multe',
 sv:'Logga in|Registrera|Reservera|Verifiera|Samlingar|Auktion|Mer',
 am:'ግባ|ይመዝገቡ|ያስያዙ|ያረጋግጡ|ስብስቦች|ጨረታ|ተጨማሪ'
};
const dictionary=Object.fromEntries(Object.entries(translations).map(([code,values])=>[
 code,Object.fromEntries(values.split('|').map((value,index)=>[keys[index],value]))
]));
const homepage={
 ur:['این ایف ٹی مارکیٹ','NovaLoveNFT پر ڈیجیٹل نوادرات دریافت کریں۔','ویب ۳ مارکیٹ','متعدد مراعات','بہتر اسٹیکنگ','نمایاں مجموعے','مزید دیکھیں','مارکیٹ دیکھیں'],
 ar:['سوق الرموز غير القابلة للاستبدال','اكتشف المقتنيات الرقمية على NovaLoveNFT.','سوق الويب 3','حوافز متعددة','تحصيص محسّن','مجموعات مميزة','استكشف المزيد','استكشف السوق'],
 hi:['एनएफटी बाज़ार','NovaLoveNFT पर डिजिटल संग्रहणीय वस्तुएँ खोजें।','वेब3 बाज़ार','अनेक प्रोत्साहन','बेहतर स्टेकिंग','चुनिंदा संग्रह','और देखें','बाज़ार देखें'],
 es:['El mercado NFT','Descubre coleccionables digitales en NovaLoveNFT.','El mercado Web3','Incentivos múltiples','Staking mejorado','Colecciones destacadas','Explorar más','Explora el mercado'],
 fr:['Le marché NFT','Découvrez les objets de collection numériques de NovaLoveNFT.','Le marché Web3','Incitations multiples','Staking amélioré','Collections à la une','Explorer davantage','Explorez le marché']
};
const homepageKeys=['The NFT marketplace','Discover digital collectibles on NovaLoveNFT.','The Web3 marketplace','Multi Incentives','Enhanced Staking','Featured Collections','Explore More','Explore the marketplace'];

export function translatedCopy(code,key){
 return dictionary[code]?.[key] || homepage[code]?.[homepageKeys.indexOf(key)];
}
