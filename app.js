const T={home:['Accueil','Home','الرئيسية'],menu:['Carte','Menu','القائمة'],experience:['Notre restaurant','Our restaurant','مطعمنا'],reserve:['Réserver une table','Book a table','احجز طاولة'],headline:['Le msemen marocain, réinventé.','Moroccan pancakes reimagined.','فن المسمن الشهي'],intro:['Le msemen marocain revisité, entre tradition et créativité. Découvrez nos recettes salées et sucrées au cœur de Casablanca.','Moroccan msemen, reimagined with tradition and creativity. Discover sweet and savoury recipes in Casablanca.','مسمن مغربي بروح عصرية تجمع بين الأصالة والإبداع في قلب الدار البيضاء.'],discover:['Découvrir la carte','Explore the menu','اكتشف القائمة'],varieties:['Variétés de msemen','Msemen varieties','نوعاً من المسمن'],seats:['Couverts','Seats','مقعداً'],menuTitle:['À chacun son msemen','Find your favourite','لكل ذوق مسمن'],default:['Ordre de la carte','Menu order','ترتيب القائمة'],asc:['Prix croissant','Price: low to high','السعر تصاعدياً'],desc:['Prix décroissant','Price: high to low','السعر تنازلياً'],expText:['Un espace chaleureux, une terrasse végétalisée et un atelier de cuisson visible. Visuels du concept PFE.','A welcoming dining room, green terrace and open cooking station. Concept renderings.','قاعة دافئة وتراس أخضر وورشة طهي مفتوحة. صور تصورية للمشروع.'],room:['Salle intérieure','Dining room','القاعة الداخلية'],atelier:['Atelier msemen','Msemen station','ورشة المسمن'],terrace:['Terrasse','Terrace','التراس'],takeaway:['À emporter','Takeaway','للأخذ معك'],takeText:['Votre msemen gourmand dans un emballage signé MSEMNOVA.','Enjoy your msemen in our signature packaging.','استمتع بالمسمن في تغليف مميز من مسمنوفا.'],team:['Notre équipe','Our team','فريقنا'],teamText:['Une équipe de 12 personnes, de la cuisine au service, imaginée pour une expérience soignée.','A planned team of 12, from kitchen to service.','فريق مكون من 12 شخصاً لخدمتكم ضمن المشروع.'],demo:['Simulation PFE : aucune réservation réelle ne sera envoyée.','Student project demo: no real booking is sent.','محاكاة للمشروع: لن يتم إرسال حجز حقيقي.'],name:['Nom','Name','الاسم'],phone:['Téléphone','Phone','الهاتف'],date:['Date','Date','التاريخ'],time:['Heure','Time','الوقت'],guests:['Personnes','Guests','الأشخاص'],space:['Espace','Area','المكان'],confirm:['Simuler la réservation','Simulate booking','محاكاة الحجز'],footer:['Projet de fin d’études • Site de démonstration','Graduation project • Demo website','مشروع نهاية الدراسة • موقع تجريبي'],basket:['Votre panier','Your basket','سلتك'],checkout:['Simuler la commande','Simulate order','محاكاة الطلب'],add:['Ajouter au panier','Add to basket','أضف إلى السلة'],search:['Rechercher un produit…','Search products…','ابحث عن منتج…'],all:['Tout','All','الكل'],salty:['Salés','Savoury','مالح'],sweet:['Sucrés','Sweet','حلو'],dessert:['Desserts','Desserts','حلويات'],drinks:['Boissons','Drinks','مشروبات'],brunch:['Brunchs','Brunches','برانش'],empty:['Votre panier est vide.','Your basket is empty.','سلتك فارغة.'],done:['Simulation réussie. Aucun envoi réel.','Simulation successful. Nothing was sent.','تمت المحاكاة دون إرسال حقيقي.'],added:['Ajouté au panier','Added to basket','تمت الإضافة'],extra:['Suppléments facultatifs (+15 DH chacun)','Optional extras (+15 DH each)','إضافات اختيارية (15 درهم لكل إضافة)'],choose:['Choisir une boisson','Choose a drink','اختر مشروباً'],limit:['Capacité de la terrasse : 12 personnes.','Terrace capacity: 12 guests.','سعة التراس 12 شخصاً.']};
const rows=[];function put(cat,fr,en,ar,p,desc='',de='',da=''){rows.push({id:rows.length,cat,n:[fr,en,ar],p,d:[desc,de,da]})}
put('salty','Jambon & Fromage','Turkey ham & cheese','جامبون الديك الرومي والجبن',38,'Jambon de dinde, fromage fondant','Turkey ham, melted cheese','جامبون الديك الرومي، جبن ذائب');put('salty','Omelette & Fromage','Omelette & cheese','أومليت وجبن',32,'Omelette, fromage, beurre','Omelette, cheese, butter','بيض، جبن، زبدة');put('salty','Omelette, Fromage & Jambon','Omelette, cheese & ham','أومليت وجبن وجامبون',38,'Omelette, jambon, fromage','Omelette, ham, cheese','بيض، جامبون، جبن');put('salty','Caprese','Caprese','كابريزي',32,'Mozzarella, tomate, basilic, pesto','Mozzarella, tomato, basil, pesto','موزاريلا، طماطم، ريحان، بيستو');put('salty','Poulet Fumé','Smoked chicken','دجاج مدخن',37,'Poulet fumé, fromage, salade','Smoked chicken, cheese, lettuce','دجاج مدخن، جبن، خس');put('salty','Thon Épicé','Spicy tuna','تونة حارة',27,'Thon, harissa, tomate, citron','Tuna, harissa, tomato, lemon','تونة، هريسة، طماطم، ليمون');put('salty','Végétarien','Vegetarian','نباتي',28,'Légumes grillés, fromage, pesto','Grilled vegetables, cheese, pesto','خضر مشوية، جبن، بيستو');put('salty','Poulet Curry','Curry chicken','دجاج بالكاري',43,'Poulet, sauce curry, crème, oignon','Chicken, curry sauce, cream, onion','دجاج، كاري، كريمة، بصل');put('salty','Poulet BBQ','BBQ chicken','دجاج باربكيو',45,'Poulet, sauce BBQ, oignon, cheddar','Chicken, BBQ sauce, onion, cheddar','دجاج، باربكيو، بصل، شيدر');put('salty','Chèvre & Épinards','Goat cheese & spinach','جبن الماعز والسبانخ',40,'Chèvre, épinards, miel, noix','Goat cheese, spinach, honey, walnuts','جبن ماعز، سبانخ، عسل، جوز');put('salty','Kefta & Fromage','Kefta & cheese','كفتة وجبن',45,'Kefta, fromage, oignon caramélisé','Kefta, cheese, caramelised onion','كفتة، جبن، بصل مكرمل');put('salty','Khlii & Œuf','Khlii & egg','خليع وبيض',56,'Khlii, œuf, fromage fondant','Khlii, egg, melted cheese','خليع، بيض، جبن');put('salty','Omelette & Saumon Fumé','Omelette & smoked salmon','أومليت وسلمون مدخن',62,'Omelette, saumon fumé, fromage frais, aneth','Omelette, smoked salmon, cream cheese, dill','بيض، سلمون مدخن، جبن طري، شبت');
put('sweet','Dubaï Pistache','Dubai pistachio','دبي بالفستق',42,'Crème pistache, kunafa, chocolat blanc','Pistachio cream, kunafa, white chocolate','كريمة فستق، كنافة، شوكولاتة بيضاء');put('sweet','Amlou & Kunafa','Amlou & kunafa','أملو وكنافة',39,'Amlou, kunafa, miel, pistache','Amlou, kunafa, honey, pistachio','أملو، كنافة، عسل، فستق');put('sweet','Lotus Biscoff','Lotus Biscoff','لوتس',35,'Crème lotus, biscuit lotus concassé','Lotus cream, crushed biscuits','كريمة لوتس، بسكويت');put('sweet','Oreo & Chocolat Blanc','Oreo & white chocolate','أوريو وشوكولاتة بيضاء',35,'Oreo, chocolat blanc','Oreo, white chocolate','أوريو، شوكولاتة بيضاء');put('sweet','Fruits Rouges & Miel','Red berries & honey','فواكه حمراء وعسل',29,'Fruits rouges, miel, fromage frais','Berries, honey, fresh cheese','فواكه حمراء، عسل، جبن طري');put('sweet','Nutella & Noisettes','Nutella & hazelnuts','نوتيلا وبندق',35,'Nutella, noisettes concassées','Nutella, crushed hazelnuts','نوتيلا، بندق');put('sweet','Pomme & Cannelle','Apple & cinnamon','تفاح وقرفة',18,'Pomme, cannelle, miel, caramel','Apple, cinnamon, honey, caramel','تفاح، قرفة، عسل، كراميل');put('sweet','Choco Banane','Chocolate banana','شوكولاتة وموز',24,'Chocolat, banane, miel, beurre','Chocolate, banana, honey, butter','شوكولاتة، موز، عسل، زبدة');put('dessert','Msemen Glacé','Ice cream msemen','مسمن بالمثلجات',29,'Glace vanille, nutella, noisettes','Vanilla ice cream, Nutella, hazelnuts','مثلجات فانيلا، نوتيلا، بندق');put('dessert','Fondant au Chocolat','Chocolate fondant','فوندان الشوكولاتة',30,'Chocolat noir, beurre, œuf','Dark chocolate, butter, egg','شوكولاتة سوداء، زبدة، بيض');
const drinks = `
Espresso|Espresso|إسبريسو|22|25
Espresso Double|Double espresso|إسبريسو مزدوج|28|26
Macchiato|Macchiato|ماكياتو|28|27
Cappuccino|Cappuccino|كابتشينو|32|28
Latte|Latte|لاتيه|34|29
Café au Lait|Coffee with milk|قهوة بالحليب|26|30
Mocha|Mocha|موكا|38|64
Viennois|Viennese coffee|قهوة فيينا|36|65
Caramel / Toffee|Caramel / toffee|كراميل|38|31
Affogato|Affogato|أفوغاتو|40|32
Thé à la Menthe|Mint tea|شاي بالنعناع|24|33
Thé Vert|Green tea|شاي أخضر|24|34
Thé Noir / Earl Grey|Black tea / Earl Grey|شاي أسود|24|35
Chocolat Chaud|Hot chocolate|شوكولاتة ساخنة|32|36
Chocolat Chaud Viennois|Viennese hot chocolate|شوكولاتة فيينا|36|37
Jus Orange|Orange juice|عصير البرتقال|40|38
Jus Banane|Banana juice|عصير الموز|38|39
Jus Pomme|Apple juice|عصير التفاح|39|40
Jus Fraise|Strawberry juice|عصير الفراولة|42|41
Jus Mangue|Mango juice|عصير المانجو|45|42
Jus Avocat|Avocado juice|عصير الأفوكادو|52|43
Smoothie Mangue & Banane|Mango banana smoothie|سموذي مانجو وموز|46|44
Smoothie Fruits Rouges|Berry smoothie|سموذي فواكه حمراء|48|45
Milkshake Vanille|Vanilla milkshake|ميلك شيك فانيلا|48|46
Milkshake Nutella|Nutella milkshake|ميلك شيك نوتيلا|55|47
Milkshake Oreo|Oreo milkshake|ميلك شيك أوريو|55|48
Mojito Classique|Classic mojito|موهيتو كلاسيكي|45|49
Mojito Pomme|Apple mojito|موهيتو تفاح|46|50
Mojito Fraise|Strawberry mojito|موهيتو فراولة|48|51
Mojito Mangue|Mango mojito|موهيتو مانجو|48|52
Mojito Ananas|Pineapple mojito|موهيتو أناناس|48|53
Mojito Fruits Rouges|Berry mojito|موهيتو فواكه حمراء|50|54
Mojito Passion|Passion fruit mojito|موهيتو باشن|50|55
Mojito Blue Lagoon|Blue lagoon mojito|موهيتو بلو لاغون|50|56
Eau Minérale|Mineral water|ماء معدني|20|57
Soda|Soda|مشروب غازي|20|58
Eau Gazeuse|Sparkling water|ماء غازي|20|59
`;

for (const line of drinks.trim().split('\n')) {
  const [fr, en, ar, price, photo] = line.split('|');
  put('drinks', fr, en, ar, Number(price));
  rows.at(-1).photo = Number(photo);
}
put('brunch','Brunch 1 – Khliî','Brunch 1 – Khlii','برانش 1 – خليع',99,'Khlii & œuf + Amlou & Kunafa + café ou jus d’orange','Khlii & egg + Amlou & kunafa + coffee or orange juice','خليع وبيض + أملو وكنافة + قهوة أو عصير برتقال');put('brunch','Brunch 2 – Classique','Brunch 2 – Classic','برانش 2 – كلاسيكي',69,'Omelette & fromage + Choco Banane + café ou jus d’orange','Omelette & cheese + chocolate banana + coffee or orange juice','أومليت وجبن + شوكولاتة وموز + قهوة أو عصير برتقال');put('brunch','Brunch 3 – Fromage','Brunch 3 – Cheese','برانش 3 – جبن',69,'Jambon de dinde & fromage + Pomme & Cannelle + café ou jus d’orange','Turkey ham & cheese + apple & cinnamon + coffee or orange juice','جامبون وجبن + تفاح وقرفة + قهوة أو عصير برتقال');put('brunch','Brunch 4 – Premium','Brunch 4 – Premium','برانش 4 – بريميوم',89,'Poulet Curry + Dubaï Pistache + café, jus d’orange ou soda','Curry chicken + Dubai pistachio + coffee, orange juice or soda','دجاج بالكاري + دبي بالفستق + قهوة أو عصير برتقال أو مشروب غازي');
const $=id=>document.getElementById(id);let lang=0,cat='salty',basket=[],selected;try{lang=Number(localStorage.getItem('msemnova-lang'))||0; if(![0,1,2,3,4].includes(lang))lang=0;basket=JSON.parse(localStorage.getItem('msemnova-basket')||'[]');if(!Array.isArray(basket))basket=[]}catch(e){basket=[]}const tr=k=>T[k][lang];const cats=['all','salty','sweet','dessert','drinks','brunch'];const extras={salty:[['Fromage','Cheese','جبن'],['Œuf','Egg','بيض'],['Jambon','Ham','جامبون'],['Khlii','Khlii','خليع']],sweet:[['Chocolat','Chocolate','شوكولاتة'],['Nutella','Nutella','نوتيلا'],['Miel','Honey','عسل'],['Pistache','Pistachio','فستق']]};const beverages=[['Café','Coffee','قهوة'],['Jus d’orange','Orange juice','عصير برتقال'],['Soda','Soda','مشروب غازي']];function money(p){return p+' DH'}T.discoverRestaurant = ['Visiter le restaurant','Explore the restaurant','اكتشف المطعم','Conoce el restaurante','Scopri il ristorante'];
function renderHomePicks() {
  if (!document.getElementById('homePicks')) return;
  const categories = [
    ['salty', 'category-salty.jpg'],
    ['sweet', 'category-sweet.jpg'],
    ['dessert', 'menu/24.jpg'],
    ['drinks', 'menu/55.jpg'],
    ['brunch', 'category-brunch.jpg'],
  ];
  $('homePicks').innerHTML = categories.map(([category, photo]) => {
    return `<a class="home-pick" href="?page=menu&amp;category=${category}">
      <img src="assets/${photo}" loading="lazy" alt="">
      <h3>${tr(category)}</h3>
    </a>`;
  }).join('');
}
function render(){renderHomePicks();document.documentElement.lang=['fr','en','ar','es','it'][lang];document.documentElement.dir=lang===2?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t));$('search').placeholder=tr('search');$('tabs').innerHTML=cats.map(c=>`<button class="${cat===c?'active':''}" data-cat="${c}" aria-pressed="${cat === c}">${tr(c)}</button>`).join('');renderItems();renderCart();translateStatic()}
function renderItems() {
  const query = $('search').value.trim().toLowerCase();
  const sort = $('sort').value;
  const items = rows.filter(item => (cat === 'all' || item.cat === cat)
    && item.n.concat(item.d).some(text => text.toLowerCase().includes(query)));

  if (sort !== 'default') {
    const direction = sort === 'asc' ? 1 : -1;
    items.sort((a, b) => direction * (a.p - b.p));
  }

  $('menu').dataset.category = cat;
  $('catalogTitle').textContent = tr(cat === 'all' ? 'menu' : cat);
  const locale = document.documentElement.lang;
  const productLabels = {
    fr: ['produit', 'produits'], en: ['product', 'products'], ar: ['منتج', 'منتجات'],
    es: ['producto', 'productos'], it: ['prodotto', 'prodotti'],
  };
  const emptyLabels = {
    fr: 'Aucun produit trouvé.', en: 'No products found.', ar: 'لم يتم العثور على منتجات.',
    es: 'No se encontraron productos.', it: 'Nessun prodotto trovato.',
  };
  const count = new Intl.NumberFormat(locale).format(items.length);
  $('resultCount').textContent = count + ' ' + productLabels[locale][items.length === 1 ? 0 : 1];
  $('search').setAttribute('aria-label', tr('search'));
  $('findToggle').setAttribute('aria-label', tr('search'));
  $('search').form.querySelector('button').setAttribute('aria-label', tr('search'));
  $('sort').setAttribute('aria-label', tr('default'));
  $('items').innerHTML = items.map(item => {
    const photo = item.photo ?? item.id;
    const description = item.d[lang];
    return `<article class="item" id="dish-${item.id}">
      ${item.id === 28
        ? `<div class="menu-photo coffee-photo" aria-hidden="true">
            <img loading="lazy" decoding="async" alt="" src="assets/menu/29.jpg">
            <img loading="lazy" decoding="async" alt="" src="assets/menu/${photo}.jpg">
          </div>`
        : `<img class="menu-photo" loading="lazy" decoding="async" alt="" src="assets/menu/${photo}.jpg">`}
      <div class="item-body">
        ${cat === 'all' ? `<span class="eyebrow">${tr(item.cat)}</span>` : ''}
        <h3>${item.n[lang]}</h3>
        ${description ? `<p>${description}</p>` : ''}
        <span class="price">${money(item.p)}</span>
        <button data-add="${item.id}">${tr('add')} +</button>
      </div>
    </article>`;
  }).join('') || `<p class="catalog-empty">${emptyLabels[locale]}</p>`;
}

function add(x,opts=[],drink=null){let key=JSON.stringify([x.id,opts,drink]);let old=basket.find(b=>b.key===key);if(old)old.qty++;else basket.push({key,id:x.id,opts,drink,qty:1,p:x.p+opts.length*15});renderCart();$('toast').textContent=tr('added');$('toast').style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('toast').style.display='none',1800)}
function renderCart() {
  try { localStorage.setItem('msemnova-basket', JSON.stringify(basket)); } catch {}

  const text = [
    { total: 'Total', close: 'Fermer', decrease: 'Diminuer la quantité', increase: 'Augmenter la quantité', note: 'Vérifiez puis envoyez votre commande dans WhatsApp.' },
    { total: 'Total', close: 'Close', decrease: 'Decrease quantity', increase: 'Increase quantity', note: 'Review and send your order in WhatsApp.' },
    { total: 'المجموع', close: 'إغلاق', decrease: 'تقليل الكمية', increase: 'زيادة الكمية', note: 'راجع طلبك ثم أرسله عبر واتساب.' },
    { total: 'Total', close: 'Cerrar', decrease: 'Reducir cantidad', increase: 'Aumentar cantidad', note: 'Revisa y envía tu pedido en WhatsApp.' },
    { total: 'Totale', close: 'Chiudi', decrease: 'Riduci quantità', increase: 'Aumenta quantità', note: 'Controlla e invia il tuo ordine su WhatsApp.' },
  ][lang];

  const quantity = basket.reduce((sum, line) => sum + line.qty, 0);
  $('count').textContent = quantity;
  $('cartOpen').dataset.empty = String(quantity === 0);
  $('cartLines').innerHTML = basket.map((line, index) => {
    const item = rows[line.id];
    const options = line.opts.map(option => extras[item.cat][option][lang]);
    if (line.drink !== null) options.push(beverages[line.drink][lang]);

    return `<div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.n[lang]}</strong>
        ${options.length ? `<small>${options.join(' + ')}</small>` : ''}
        <span>${money(line.p * line.qty)}</span>
      </div>
      <div class="cart-quantity">
        <button type="button" data-qty="${index},-1" aria-label="${text.decrease}">−</button>
        <span>${line.qty}</span>
        <button type="button" data-qty="${index},1" aria-label="${text.increase}">+</button>
      </div>
    </div>`;
  }).join('') || `<p class="cart-empty">${tr('empty')}</p>`;

  $('cart').querySelector('.cart-close').setAttribute('aria-label', text.close);
  $('cartTotalLabel').textContent = text.total;
  $('total').textContent = money(basket.reduce((sum, line) => sum + line.p * line.qty, 0));
  $('cartCheckoutNote').textContent = text.note;
  $('cartCheckoutNote').hidden = basket.length === 0;
  $('checkout').disabled = basket.length === 0;
}

document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.cat){cat=b.dataset.cat;render()}if(b.dataset.add!==undefined){selected=rows[+b.dataset.add];if(extras[selected.cat]||selected.cat==='brunch'){$('detailName').textContent=selected.n[lang];$('extras').innerHTML=selected.cat==='brunch'?`<label>${tr('choose')}<select id="drink">${beverages.slice(0,selected.p===89?3:2).map((v,i)=>`<option value="${i}">${v[lang]}</option>`).join('')}</select></label>`:`<p>${tr('extra')}</p>${extras[selected.cat].map((v,i)=>`<label class="extra-choice"><input type="checkbox" value="${i}"> ${v[lang]}</label>`).join('')}`;const photo = $('detailPhoto');
if (photo) photo.src = `assets/menu/${selected.id}.jpg`;
const price = $('detailPrice');
if (price) {
  const updatePrice = () => {
    const count = $('extras').querySelectorAll('input:checked').length;
    price.textContent = money(selected.p + count * 15);
  };
  $('extras').onchange = updatePrice;
  updatePrice();
}
$('detail').showModal()}else add(selected)}if(b.dataset.qty){let [i,n]=b.dataset.qty.split(',').map(Number);basket[i].qty+=n;if(!basket[i].qty)basket.splice(i,1);renderCart()}if(b.hasAttribute('data-close'))b.closest('dialog').close()});$('addConfirm').onclick=()=>{add(selected,[...$('extras').querySelectorAll('input:checked')].map(x=>+x.value),$('drink')?+$('drink').value:null);$('detail').close()};$('cartOpen').onclick=()=>$('cart').showModal();$('checkout').onclick=()=>{if(!basket.length)return;const lines=basket.map(b=>{const r=rows[b.id];const opts=b.opts.map(o=>extras[r.cat][o][0]);if(b.drink!==null)opts.push(beverages[b.drink][0]);return `${b.qty} × ${r.n[0]}${opts.length?' ('+opts.join(', ')+')':''} — ${money(b.p*b.qty)}`});const msg=['Bonjour MSEMNOVA !','Je souhaite passer la commande suivante :','',...lines,'','Total : '+money(basket.reduce((s,b)=>s+b.p*b.qty,0)),'Merci de confirmer ma commande.'].join('\n');location.href='https://wa.me/212718169088?text='+encodeURIComponent(msg);};$('lang').onchange=e=>{lang=+e.target.value;try{localStorage.setItem('msemnova-lang',lang)}catch(e){}render()};$('search').oninput=renderItems;$('sort').onchange=renderItems;let date=$('booking').elements.date;let now=new Date();date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');$('booking').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);if(f.get('space')==='terrace'&&+f.get('guests')>12){$('bookingResult').textContent=tr('limit');return}const msg=['Bonjour MSEMNOVA !','Je souhaite réserver une table.','Nom : '+f.get('name'),'Date : '+f.get('date'),'Heure : '+f.get('time'),'Nombre de personnes : '+f.get('guests'),'Espace : '+(f.get('space')==='terrace'?'Terrasse':'Salle intérieure'),'Merci de confirmer ma réservation.'].join('\n');location.href='https://wa.me/212698453032?text='+encodeURIComponent(msg)};document.querySelectorAll('.gallery img').forEach(im=>im.onclick=()=>{$('photo').querySelector('img').src=im.src;$('photo').showModal()});Object.assign(T,{contact:['Contact','Contact','اتصل بنا'],faq:['FAQ','FAQ','الأسئلة الشائعة'],faq1:['Où se trouve MSEMNOVA ?','Where is MSEMNOVA?','أين يقع مسمنوفا؟'],faq1a:['Maarif, Casablanca.','Maarif, Casablanca.','المعاريف، الدار البيضاء.'],faq2:['Quels sont vos horaires ?','What are your opening hours?','ما هي ساعات العمل؟'],faq2a:['08:00 – 00:00','08:00 – 00:00','08:00 – 00:00'],faq3:['Que proposez-vous ?','What do you offer?','ماذا تقدمون؟'],faq3a:['Msemen salés et sucrés, brunchs, desserts et boissons.','Savoury and sweet msemen, brunches, desserts and drinks.','مسمن مالح وحلو، برانش، حلويات ومشروبات.']});
Object.assign(T,{visualTitle:['Découvrez le msemen autrement','Discover msemen differently','اكتشف المسمن بطريقة جديدة'],visualNote:['Visuels illustratifs du concept et des produits.','Illustrative concept and product images.','صور توضيحية للمفهوم والمنتجات.'],prepTitle:['Les étapes de préparation','Preparation steps','مراحل التحضير'],displayTitle:['Présentation des produits','Product display','عرض المنتجات'],kitchenTitle:['Inspiration cuisine ouverte','Open kitchen inspiration','تصور لمطبخ مفتوح']});

const translations={"home": ["Inicio", "Home"], "menu": ["Carta", "Menù"], "experience": ["Nuestro restaurante", "Il nostro ristorante"], "reserve": ["Reservar mesa", "Prenota un tavolo"], "headline": ["El msemen marroquí, reinventado.", "Il msemen marocchino, reinventato."], "intro": ["El msemen marroquí reinventado, entre tradición y creatividad. Descubre nuestras recetas saladas y dulces en Casablanca.", "Il msemen marocchino rivisitato, tra tradizione e creatività. Scopri le nostre ricette salate e dolci a Casablanca."], "discover": ["Descubrir la carta", "Scopri il menù"], "varieties": ["Variedades de msemen", "Varietà di msemen"], "seats": ["Plazas", "Coperti"], "menuTitle": ["Un msemen para cada gusto", "A ciascuno il suo msemen"], "default": ["Orden de la carta", "Ordine del menù"], "asc": ["Precio ascendente", "Prezzo crescente"], "desc": ["Precio descendente", "Prezzo decrescente"], "expText": ["Un espacio acogedor, una terraza verde y una cocina abierta. Imágenes del concepto del proyecto.", "Uno spazio accogliente, una terrazza verde e una cucina a vista. Immagini del progetto."], "room": ["Sala interior", "Sala interna"], "atelier": ["Taller de msemen", "Laboratorio di msemen"], "terrace": ["Terraza", "Terrazza"], "takeaway": ["Para llevar", "Da asporto"], "takeText": ["Disfruta de tu msemen en nuestro envase MSEMNOVA.", "Gusta il tuo msemen nella confezione MSEMNOVA."], "team": ["Nuestro equipo", "Il nostro team"], "teamText": ["Un equipo de 12 personas, de cocina a servicio, pensado para una experiencia cuidada.", "Un team di 12 persone, dalla cucina al servizio, pensato per un’esperienza curata."], "demo": ["Simulación del proyecto: no se enviará ninguna reserva real.", "Simulazione del progetto: nessuna prenotazione reale verrà inviata."], "name": ["Nombre", "Nome"], "phone": ["Teléfono", "Telefono"], "date": ["Fecha", "Data"], "time": ["Hora", "Ora"], "guests": ["Personas", "Persone"], "space": ["Espacio", "Spazio"], "confirm": ["Simular reserva", "Simula prenotazione"], "footer": ["Proyecto de fin de estudios • Sitio de demostración", "Progetto di fine studi • Sito dimostrativo"], "basket": ["Tu cesta", "Il tuo carrello"], "checkout": ["Simular pedido", "Simula ordine"], "add": ["Añadir a la cesta", "Aggiungi al carrello"], "search": ["Buscar productos…", "Cerca prodotti…"], "all": ["Todo", "Tutto"], "salty": ["Salados", "Salati"], "sweet": ["Dulces", "Dolci"], "dessert": ["Postres", "Dessert"], "drinks": ["Bebidas", "Bevande"], "brunch": ["Brunches", "Brunch"], "empty": ["Tu cesta está vacía.", "Il carrello è vuoto."], "done": ["Simulación realizada. No se ha enviado nada.", "Simulazione riuscita. Nessun invio reale."], "added": ["Añadido a la cesta", "Aggiunto al carrello"], "extra": ["Extras opcionales (+15 DH cada uno)", "Extra facoltativi (+15 DH ciascuno)"], "choose": ["Elegir una bebida", "Scegli una bevanda"], "limit": ["Capacidad de la terraza: 12 personas.", "Capienza della terrazza: 12 persone."], "contact": ["Contacto", "Contatti"], "faq": ["Preguntas frecuentes", "Domande frequenti"], "faq1": ["¿Dónde está MSEMNOVA?", "Dove si trova MSEMNOVA?"], "faq1a": ["Maarif, Casablanca.", "Maarif, Casablanca."], "faq2": ["¿Cuál es vuestro horario?", "Quali sono gli orari?"], "faq2a": ["08:00 – 00:00", "08:00 – 00:00"], "faq3": ["¿Qué ofrecéis?", "Cosa offrite?"], "faq3a": ["Msemen salados y dulces, brunches, postres y bebidas.", "Msemen salati e dolci, brunch, dessert e bevande."], "visualTitle": ["Descubre el msemen de otra manera", "Scopri il msemen in modo diverso"], "visualNote": ["Imágenes ilustrativas del concepto y los productos.", "Immagini illustrative del concept e dei prodotti."], "prepTitle": ["Etapas de preparación", "Fasi di preparazione"], "displayTitle": ["Presentación de productos", "Presentazione dei prodotti"], "kitchenTitle": ["Inspiración de cocina abierta", "Ispirazione per la cucina a vista"]}; Object.entries(translations).forEach(([k,v])=>T[k].push(...v));
const productTranslations=[["Jamón de pavo y queso", "Tortilla y queso", "Tortilla, queso y jamón", "Caprese", "Pollo ahumado", "Atún picante", "Vegetariano", "Pollo al curry", "Pollo BBQ", "Queso de cabra y espinacas", "Kefta y queso", "Khlii y huevo", "Tortilla y salmón ahumado", "Dubái pistacho", "Amlou y kunafa", "Lotus Biscoff", "Oreo y chocolate blanco", "Frutos rojos y miel", "Nutella y avellanas", "Manzana y canela", "Chocolate y plátano", "Msemen con helado", "Fondant de chocolate", "Espresso", "Espresso doble", "Macchiato", "Cappuccino", "Latte", "Café con leche", "Mocha", "Café vienés", "Caramelo / toffee", "Affogato", "Té de menta", "Té verde", "Té negro / Earl Grey", "Chocolate caliente", "Chocolate caliente vienés", "Zumo de naranja", "Zumo de plátano", "Zumo de manzana", "Zumo de fresa", "Zumo de mango", "Zumo de aguacate", "Batido de mango y plátano", "Batido de frutos rojos", "Milkshake de vainilla", "Milkshake de Nutella", "Milkshake de Oreo", "Mojito clásico", "Mojito de manzana", "Mojito de fresa", "Mojito de mango", "Mojito de piña", "Mojito de frutos rojos", "Mojito de maracuyá", "Mojito Blue Lagoon", "Agua mineral", "Refresco", "Agua con gas", "Brunch 1 – Khlii", "Brunch 2 – Clásico", "Brunch 3 – Queso", "Brunch 4 – Premium"], ["Prosciutto di tacchino e formaggio", "Omelette e formaggio", "Omelette, formaggio e prosciutto", "Caprese", "Pollo affumicato", "Tonno piccante", "Vegetariano", "Pollo al curry", "Pollo BBQ", "Formaggio di capra e spinaci", "Kefta e formaggio", "Khlii e uovo", "Omelette e salmone affumicato", "Dubai pistacchio", "Amlou e kunafa", "Lotus Biscoff", "Oreo e cioccolato bianco", "Frutti di bosco e miele", "Nutella e nocciole", "Mela e cannella", "Cioccolato e banana", "Msemen con gelato", "Tortino al cioccolato", "Espresso", "Espresso doppio", "Macchiato", "Cappuccino", "Latte", "Caffellatte", "Mocha", "Caffè viennese", "Caramello / toffee", "Affogato", "Tè alla menta", "Tè verde", "Tè nero / Earl Grey", "Cioccolata calda", "Cioccolata calda viennese", "Succo di arancia", "Succo di banana", "Succo di mela", "Succo di fragola", "Succo di mango", "Succo di avocado", "Smoothie mango e banana", "Smoothie ai frutti di bosco", "Milkshake alla vaniglia", "Milkshake alla Nutella", "Milkshake Oreo", "Mojito classico", "Mojito alla mela", "Mojito alla fragola", "Mojito al mango", "Mojito all’ananas", "Mojito ai frutti di bosco", "Mojito al frutto della passione", "Mojito Blue Lagoon", "Acqua minerale", "Bibita", "Acqua frizzante", "Brunch 1 – Khlii", "Brunch 2 – Classico", "Brunch 3 – Formaggio", "Brunch 4 – Premium"], ["Jamón de pavo, queso fundido", "Tortilla, queso, mantequilla", "Tortilla, jamón, queso", "Mozzarella, tomate, albahaca, pesto", "Pollo ahumado, queso, lechuga", "Atún, harissa, tomate, limón", "Verduras a la parrilla, queso, pesto", "Pollo, salsa curry, nata, cebolla", "Pollo, salsa BBQ, cebolla, cheddar", "Queso de cabra, espinacas, miel, nueces", "Kefta, queso, cebolla caramelizada", "Khlii, huevo, queso fundido", "Tortilla, salmón ahumado, queso crema, eneldo", "Crema de pistacho, kunafa, chocolate blanco", "Amlou, kunafa, miel, pistacho", "Crema Lotus, galletas trituradas", "Oreo, chocolate blanco", "Frutos rojos, miel, queso fresco", "Nutella, avellanas trituradas", "Manzana, canela, miel, caramelo", "Chocolate, plátano, miel, mantequilla", "Helado de vainilla, Nutella, avellanas", "Chocolate negro, mantequilla, huevo", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "Khlii y huevo + Amlou y kunafa + café o zumo de naranja", "Tortilla y queso + Chocolate y plátano + café o zumo de naranja", "Jamón de pavo y queso + Manzana y canela + café o zumo de naranja", "Pollo al curry + Dubái pistacho + café, zumo de naranja o refresco"], ["Prosciutto di tacchino, formaggio fuso", "Omelette, formaggio, burro", "Omelette, prosciutto, formaggio", "Mozzarella, pomodoro, basilico, pesto", "Pollo affumicato, formaggio, lattuga", "Tonno, harissa, pomodoro, limone", "Verdure grigliate, formaggio, pesto", "Pollo, salsa curry, panna, cipolla", "Pollo, salsa BBQ, cipolla, cheddar", "Formaggio di capra, spinaci, miele, noci", "Kefta, formaggio, cipolla caramellata", "Khlii, uovo, formaggio fuso", "Omelette, salmone affumicato, formaggio cremoso, aneto", "Crema di pistacchio, kunafa, cioccolato bianco", "Amlou, kunafa, miele, pistacchio", "Crema Lotus, biscotti sbriciolati", "Oreo, cioccolato bianco", "Frutti di bosco, miele, formaggio fresco", "Nutella, nocciole tritate", "Mela, cannella, miele, caramello", "Cioccolato, banana, miele, burro", "Gelato alla vaniglia, Nutella, nocciole", "Cioccolato fondente, burro, uovo", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "Khlii e uovo + Amlou e kunafa + caffè o succo di arancia", "Omelette e formaggio + Cioccolato e banana + caffè o succo di arancia", "Prosciutto di tacchino e formaggio + Mela e cannella + caffè o succo di arancia", "Pollo al curry + Dubai pistacchio + caffè, succo di arancia o bibita"]]; rows.forEach((r,i)=>{r.n.push(productTranslations[0][i],productTranslations[1][i]);r.d.push(productTranslations[2][i],productTranslations[3][i]);});
extras.salty.forEach((v,i)=>v.push(['Queso','Huevo','Jamón','Khlii'][i],['Formaggio','Uovo','Prosciutto','Khlii'][i]));extras.sweet.forEach((v,i)=>v.push(['Chocolate','Nutella','Miel','Pistacho'][i],['Cioccolato','Nutella','Miele','Pistacchio'][i]));beverages.forEach((v,i)=>v.push(['Café','Zumo de naranja','Refresco'][i],['Caffè','Succo di arancia','Bibita'][i]));
const staticTranslations=[["Notre Histoire", "Nuestra historia", "La nostra storia"], ["Nous trouver sur Google Maps", "Encuéntranos en Google Maps", "Trovaci su Google Maps"], ["1. Où se trouve MSEMNOVA ?", "1. ¿Dónde está MSEMNOVA?", "1. Dove si trova MSEMNOVA?"], ["2. Quels sont vos horaires d’ouverture ?", "2. ¿Cuál es vuestro horario?", "2. Quali sono gli orari?"], ["3. Quels types de msemen proposez-vous ?", "3. ¿Qué tipos de msemen ofrecéis?", "3. Quali tipi di msemen proponete?"], ["4. Proposez-vous des boissons ?", "4. ¿Ofrecéis bebidas?", "4. Offrite bevande?"], ["5. Peut-on manger sur place ?", "5. ¿Se puede comer en el local?", "5. Si può mangiare sul posto?"], ["6. Proposez-vous un service de livraison ?", "6. ¿Ofrecéis entrega a domicilio?", "6. Offrite consegna a domicilio?"], ["7. Comment passer une commande ?", "7. ¿Cómo hacer un pedido?", "7. Come ordinare?"], ["8. Comment consulter votre menu et vos prix ?", "8. ¿Cómo consultar la carta y los precios?", "8. Come consultare il menù e i prezzi?"], ["9. Comment vous contacter ?", "9. ¿Cómo contactar?", "9. Come contattarvi?"], ["10. Êtes-vous présents sur les réseaux sociaux ?", "10. ¿Estáis en redes sociales?", "10. Siete sui social?"], ["11. Comment trouver votre restaurant ?", "11. ¿Cómo encontrar el restaurante?", "11. Come trovare il ristorante?"], ["12. Peut-on découvrir les nouveautés de MSEMNOVA ?", "12. ¿Cómo descubrir las novedades?", "12. Come scoprire le novità?"], ["FAQ – FOIRE AUX QUESTIONS", "Preguntas frecuentes", "Domande frequenti"], ["Vous avez des questions ? Nous avons les réponses.", "¿Tienes preguntas? Tenemos las respuestas.", "Hai domande? Abbiamo le risposte."]]; function translateStatic(){document.querySelectorAll("[data-extra-lang]").forEach(e=>{e.innerHTML=staticTranslations[+e.dataset.extraLang][lang===3?1:lang===4?2:0]});}
T.confirm=['Réserver via WhatsApp','Book via WhatsApp','احجز عبر واتساب','Reservar por WhatsApp','Prenota via WhatsApp'];
T.demo=['Envoyez votre demande via WhatsApp. Réservation sous réserve de confirmation.','Send your request via WhatsApp. Booking subject to confirmation.','أرسل طلبك عبر واتساب. الحجز رهن التأكيد.','Envía tu solicitud por WhatsApp. Reserva sujeta a confirmación.','Invia la richiesta via WhatsApp. Prenotazione soggetta a conferma.'];
T.backToTop=['Retour en haut','Back to top','العودة إلى الأعلى','Volver arriba','Torna in alto'];
T.checkout=['Commander via WhatsApp','Order via WhatsApp','اطلب عبر واتساب','Pedir por WhatsApp','Ordina via WhatsApp'];
const urlParams = new URLSearchParams(location.search);
const requestedCategory = urlParams.get('category');
if (cats.includes(requestedCategory)) cat = requestedCategory;
$('search').value = urlParams.get('q') || '';
let page=urlParams.get('page')||'home';if(!['home','menu','experience','reserve','brunch','contact','faq','history'].includes(page))page='home';
document.querySelectorAll('[data-page]').forEach(el=>el.hidden=el.dataset.page!==(page==='brunch'?'menu':page));
if(page==='brunch'){cat='brunch';$('tabs').hidden=true;T.menuTitle=T.brunch;}
document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='?page='+page)a.setAttribute('aria-current','page')});$('lang').value=String(lang);render();

document.addEventListener('click',e=>{const im=e.target.closest('.product-img');if(im){$('photo').querySelector('img').src=im.src;$('photo').showModal()}});

const scrollPage = document.scrollingElement;
const siteHeader = document.querySelector('header');
const topButton = $('backToTop');
const scrollProgress = $('progress');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let scrollFrame = null;

function updateScrollControls() {
  scrollFrame = null;
  const distance = scrollPage.scrollHeight - scrollPage.clientHeight;
  const position = scrollPage.scrollTop;
  const progress = distance > 0 ? Math.min(1, Math.max(0, position / distance)) : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
  topButton.hidden = position < Math.min(scrollPage.clientHeight, 640);
}

function requestScrollUpdate() {
  if (scrollFrame === null) scrollFrame = requestAnimationFrame(updateScrollControls);
}

function labelTopButton() {
  const label = tr('backToTop');
  topButton.setAttribute('aria-label', label);
  topButton.title = label;
}

const scrollLayout = new ResizeObserver(() => {
  document.documentElement.style.setProperty('--sticky-header-height', `${siteHeader.offsetHeight}px`);
  requestScrollUpdate();
});
scrollLayout.observe(siteHeader);
scrollLayout.observe(document.body);
window.addEventListener('resize', requestScrollUpdate);
window.addEventListener('scroll', requestScrollUpdate, { passive: true });
$('lang').addEventListener('change', labelTopButton);
topButton.addEventListener('click', () => {
  siteHeader.querySelector('.brand').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
});
labelTopButton();
requestScrollUpdate();

function setSearchOpen(open) {
  $('findToggle').setAttribute('aria-expanded', String(open));
  $('find').hidden = !open;
  if (open) $('search').focus();
}
if (!$('menu').hidden) {
  $('tabs').before($('find'));
} else {
  setupSearchPopover();
}

function setupSearchPopover() {
  setSearchOpen(false);
  $('findToggle').addEventListener('click', () => setSearchOpen($('find').hidden));
  document.addEventListener('click', event => {
    if (!event.target.closest('#find, #findToggle')) setSearchOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('find').hidden) {
      setSearchOpen(false);
      $('findToggle').focus();
    }
  });
}
