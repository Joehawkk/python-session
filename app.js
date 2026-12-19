'use strict';
const criteria=[
 [
  "Объяснил, почему при создании ничего не печатается, а первый next читает A и B.",
  "Показал три соседние пары и объяснил, когда previous меняется с A на B.",
  "Предложил генератор с одной сохранённой переменной и объяснил случай с одним кадром."
 ],
 [
  "Развернул декораторы в brackets(announce(label)) и объяснил, почему в журнале ЛУНА, а в value есть скобки.",
  "Поменял порядок обёрток и объяснил, почему журнал теперь получает [ЛУНА]."
 ],
 [
  "Объяснил, что обе фигуры и start ссылаются на одну точку.",
  "Проследил вызов shift и получил 13 по всем трём ссылкам.",
  "Создал отдельную точку внутри Shape и предсказал 13, 10 и 10 после движения."
 ],
 [
  "Вычислил первый список [0, 2, 4] и объяснил вычисление элементов.",
  "Объяснил, почему второй list получает [] после исчерпания ticks.",
  "Сравнил два способа повторного обхода — сохранить список или создать генератор заново."
 ],
 [
  "Объяснил, когда общая unit перезаписывается, и получил 24 г и 20 г.",
  "Использовал name из замыкания и объяснил, почему теперь получатся 24 см и 20 г."
 ],
 [
  "Показал, что два снимка хранят ссылку на одни часы.",
  "Объяснил, почему оба label читают 15 в момент вызова.",
  "Сохранил число в конструкторе и объяснил, почему первый снимок покажет 10, второй 15."
 ],
 [
  "Проследил чтение до первого нуля и получил сумму 5.",
  "Показал сброс суммы после возобновления и вторую выдачу 5.",
  "Написал или описал алгоритм и объяснил, почему последняя 5 не выдаётся и возникает StopIteration."
 ],
 [
  "Объяснил, почему ошибка возникает при первом вызове до печати, хотя count создан снаружи.",
  "Добавил nonlocal и объяснил независимые номера 1, 1, 2."
 ],
 [
  "Проследил первый резерв и уменьшение остатка до 0.",
  "Объяснил, почему кофе попал в корзину после отказа склада.",
  "Поставил добавление внутрь проверки ответа reserve и получил только чай."
 ],
 [
  "Объяснил, что все выдачи ссылаются на один список.",
  "Показал, как append меняет уже выданные данные, и предсказал три одинаковых списка.",
  "Предложил копию в момент yield и показал три разных снимка."
 ],
 [
  "Объяснил, почему flaky оставляет две записи и возвращает «готово».",
  "Различил две попытки broken и одну wrong и назвал исключения, выходящие наружу."
 ],
 [
  "Нашёл общий атрибут класса lines и объяснил, когда он создаётся.",
  "Показал, почему оба накопителя видят май и июнь.",
  "Создал список в __init__ и назвал требуемый метод write(text)."
 ],
 [
  "Объяснил хранение предыдущего числа и почему обе шестёрки выдаются.",
  "Показал, что 2 прочитана, но не выдана, а 9 осталась в source.",
  "Описал остановку через return и объяснил StopIteration при новом запросе."
 ],
 [
  "Объяснил, почему ноль приводит к повторному вычислению чая, и назвал содержимое runs.",
  "Проверил наличие ключа в словаре и показал, почему каждый товар вычислится один раз."
 ],
 [
  "Объяснил, как append через результат lines меняет внутренний список.",
  "Показал, как копия при возврате оставит в редакторе только a и b.",
  "Объяснил, почему исходный список из конструктора остаётся ещё одним способом изменить данные."
 ],
 [
  "Показал, что до запроса нет печати, а первый фильтр читает 1 и 4 и выдаёт 4.",
  "Объяснил, почему второй фильтр получает 6 из того же источника.",
  "Объяснил, почему 3 не попадает в rest, и создал новый источник для полного обхода."
 ],
 [
  "Проследил 10 в args и доплату 4 в kwargs и объяснил, где доплата теряется.",
  "Передал оба вида аргументов и объяснил результаты 14 и 10."
 ],
 [
  "Объяснил, почему heavy попадает в sent до отказа курьера.",
  "Назвал ответы False и True и обе исходные записи в списке.",
  "Вызвал deliver один раз, сохранил ответ и добавил посылку только при успехе."
 ],
 [
  "Показал, как первый запрос читает 2 и 7 и выдаёт 7.",
  "Объяснил, почему прямой next забирает 1 мимо фильтра.",
  "Проследил выдачу 9 и объяснил, откуда берётся None на конце."
 ],
 [
  "Объяснил, почему «готово» печатается дважды, хотя второй вызов падает с ValueError.",
  "Перенёс печать после вызова и сохранил возврат результата даже для нуля."
 ],
 [
  "Нашёл потерю student=True между киоском и тарифом.",
  "Объяснил, почему при значении по умолчанию обе цены равны 6.",
  "Передал student по имени и объяснил цены 3 и 6 и роль объекта rates."
 ],
 [
  "Показал чтение 1, 2, 3 и паузу до очистки списка.",
  "Объяснил, почему 4 прочитана, но второй запрос возвращает None.",
  "Выдал непустой остаток после цикла и объяснил, как избежать пустого кортежа."
 ],
 [
  "Проследил два запуска register, печать 1, возврат 2 и две записи в истории.",
  "Сохранил результат одного вызова и использовал его и для печати, и для возврата."
 ],
 [
  "Объяснил, почему reverse меняет список самой доски.",
  "Предсказал порядок Б, А после первого вызова и А, Б после второго.",
  "Предложил получить обратный порядок без изменения исходных данных и объяснил требование к форматтеру."
 ],
 [
  "Объяснил, почему первый next читает и выдаёт только 3.",
  "Показал, что 5 выдаётся, а −1 читается и останавливает фильтр.",
  "Объяснил, почему источник ещё отдаёт 8, а повторный обход head пуст."
 ],
 [
  "Различил результат исходной функции 0, печать «получено 0» и возврат None обёрткой.",
  "Добавил return value и объяснил, как сохранить и печать, и результат."
 ],
 [
  "Различил размер первого отчёта 2 и число успешных записей 1.",
  "Показал, почему после ошибки счётчик ошибочно равен 2.",
  "Перенёс увеличение после save, сохранил возврат размера и объяснил поведение при сбое."
 ],
 [
  "Проследил чтение 4 и 7 при пороге 6 и первую выдачу 7.",
  "Объяснил, почему смена словаря даёт [5, 9], а следующий обход пуст.",
  "Передал числовой порог при создании и объяснил, почему чтение внутри генератора было бы поздним."
 ],
 [
  "Объяснил, почему calls += 1 читает ещё не заданную локальную переменную до печати.",
  "Добавил nonlocal и объяснил номер 1, результат «да!» и независимость счётчиков."
 ],
 [
  "Различил ответственность Draft и Archive и объяснил возврат номера 1.",
  "Объяснил, почему после добавления Б она появилась в сохранённой записи.",
  "Скопировал список внутри Archive.save и обосновал, почему для строк такой копии достаточно."
 ],
 [
  "Объяснил первую выдачу А и значение last до возобновления.",
  "Показал, почему второй запрос печатает А и Б, а выдаёт только Б.",
  "Объяснил, почему последняя А попадает в остаток при сравнении с предыдущей буквой."
 ],
 [
  "Развернул вложенные обёртки и показал вычисление (600 + 100) / 2 = 350.",
  "Переставил декораторы и объяснил вычисление 600 / 2 + 100 = 400."
 ],
 [
  "Указал, что при создании касс Hall вызывается дважды.",
  "Объяснил, почему две продажи успешны при двух разных остатках.",
  "Передал обеим кассам один зал и показал, почему вторая продажа теперь отклоняется."
 ],
 [
  "Показал печать 0 и 2 и выдачу пустой строки и «да».",
  "Объяснил, почему на третьем запросе нет печати, а ответ снова пустая строка.",
  "Выбрал отличимую метку конца и объяснил, когда None подходит."
 ],
 [
  "Объяснил, почему return в finally заменяет 7 и подавляет ValueError, а «конец» печатается дважды.",
  "Убрал возврат из finally и показал, что первый вызов даст 7, а второй передаст ошибку."
 ],
 [
  "Объяснил, когда создаётся список по умолчанию и почему он общий у a и b.",
  "Предсказал Иру у a и b и Льва у c, которому передали отдельный список.",
  "Использовал None и создание списка внутри __init__, сохранив явно переданный список."
 ],
 [
  "Показал первые две выдачи и дополнительный запрос list для проверки конца.",
  "Объяснил, почему for забирает 30 до проверки и остаются b = 40 и c = [].",
  "Ограничил чтение до получения элемента и показал исправленные b = 30 и c = [40]."
 ],
 [
  "Объяснил, почему f вызывается при декорировании, в log только 3 и оба ответа равны 6.",
  "Перенёс вызов внутрь call и получил 6, 10 и журнал [3, 5]."
 ],
 [
  "Показал, что проверка в if уже списала 6 и оставила 4.",
  "Объяснил повторный вызов и ошибочный ответ False при состоявшемся списании.",
  "Вернул результат одного вызова charge, получил True и остаток 4."
 ],
 [
  "Показал выдачу 2 и сбой при преобразовании уже прочитанной буквы.",
  "Различил завершённый генератор с c = None и источник, где осталась строка «8».",
  "Перехватил ValueError внутри цикла и объяснил продолжение до числа 8."
 ],
 [
  "Объяснил три одинаковых ответа «кот» и единственную запись False в runs.",
  "Включил флаг в ключ и объяснил, почему повторное вычисление нужно только на втором вызове."
 ],
 [
  "Различил новый внешний список и общие вложенные строки.",
  "Показал, почему 3 видна в обоих списках, а строка [4] только в live.",
  "Скопировал каждую строку таблицы и объяснил, почему снимок сохранит [[1], [2]]."
 ],
 [
  "Проследил две выдачи 2 и 5 и сумму 7 к моменту stop.",
  "Объяснил c = None и d = [] после return и остаток e = [9] в источнике.",
  "Предложил yield total с последующим return и объяснил, почему девятка останется."
 ],
 [
  "Объяснил, как safe превращает ошибку в 0 и почему журнал пишет два сообщения при двух нулевых ответах.",
  "Поместил safe снаружи и объяснил, почему сообщение появится только для строки «0»."
 ],
 [
  "Показал, что лимит списан до ValueError и a получает «сбой».",
  "Объяснил, почему b и c равны None и канал больше не вызывается.",
  "Оставил проверку до отправки, перенёс списание после успеха и получил b = 2, c = None и остаток 0."
 ]
];
if('scrollRestoration' in history)history.scrollRestoration='manual';
const $=s=>document.querySelector(s), main=$('main'), dialog=$('#modal');
const topics=['Генераторы','Декораторы','Объектная модель'];
const signs=['↻','@','{ }'];
const paths={
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',right:'M9 5l7 7-7 7',
 clock:'M12 5a8.5 8.5 0 1 0 .1 0M10 2h4m-2 0v3m0 4v5l3 2M18 7l2-2',
 shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-1 4-3m4-6c2-3 3-3 7-3m-3-3 3 3-3 3',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',up:'M5 19 19 5M6 5h13v13',
 check:'M4 12l5 5L20 6'
};
const svg=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const range=n=>Array.from({length:n},(_,i)=>i), all=range(D.length), tickets=range(D.length/3);
const num=n=>String(n).padStart(2,'0'), random=a=>a[Math.floor(Math.random()*a.length)];
const link=(path,label,cls='')=>`<a class="btn ${cls}" href="#${path}">${label}</a>`;
const btn=(event,label,cls='')=>`<button class="${cls}" onclick="${event}">${label}</button>`;
const bar=(n,max)=>`<div class="bar"><i style="width:${100*n/max}%"></i></div>`;
const storageKey='oralPythonV2';
let S={},local=true;
try {S=JSON.parse(localStorage.getItem(storageKey))||{}}catch{local=false}
function save(){
 try {localStorage.setItem(storageKey,JSON.stringify(S))}
 catch {local=false}
 $('footer').textContent=local?'Устный зачёт по Python · Прогресс хранится в этом браузере':'Хранилище браузера недоступно. После обновления прогресс может потеряться.';
}
const status=j=>S['k'+j]||0, done=j=>status(j)===1, repeat=j=>status(j)===-1;
const live=()=>S.exam&&!S.exam.end;
const hash=()=>location.hash.slice(1)||'home';
function go(path){if(hash()===path)render();else location.hash=path}
function frame(section,body,top=true){
 $('header').innerHTML=`<div class="top">
 <a href="#home" class="brand"><span class="logo">&gt;_</span>Python</a>
 <nav aria-label="Разделы">${['Главная','Билеты','Теория','Мини-тест'].map((title,i)=>`<a ${section===i?'aria-current="page" class="active"':''} href="#${['home','tickets','theory','quiz'][i]}">${title}</a>`).join('')}</nav>
 ${link('exam',svg('clock')+(live()?'На зачёт':S.exam?(S.exam.step===3?'Итоги зачёта':'Проверка'):'Пробный зачёт'),section===4?'primary':'pale')}</div>`;
 if(live()) $('header').innerHTML='<div class="top"><div class="brand"><span class="logo">&gt;_</span>Python</div><span class="chip pale">Пробный зачёт</span></div>';
 main.innerHTML=body;
 document.title=(main.querySelector('h1')?.textContent||'Зачёт')+' · Python';
 if(top)scrollTo({top:0,left:0,behavior:'instant'});
}
function ask(title,text,label,action){
 dialog.innerHTML=`<h2>${title}</h2><p>${text}</p><div class="flex"><button id="cancel">Отмена</button><button id="ok" class="primary">${label}</button></div>`;
 $('#cancel').onclick=()=>dialog.close();
 $('#ok').onclick=()=>{dialog.close();action()};
 dialog.showModal();
}
const rules=`<details><summary>Как оценивают устный зачёт?</summary>
<p>За 15 минут нужно разобрать три задачи в любом порядке. Можно говорить, писать псевдокод или показать короткую правку. Вопросы помогают построить ответ. Каждую задачу оценивают целиком.</p>
<p>Генераторы дают до 3 баллов, декораторы до 2, объектная модель до 3. Для зачёта нужно минимум <b>3,5 из 8</b> и хотя бы одна объяснённая ключевая идея в каждой теме. Если часть основного пропущена при базовом понимании всех тем, потолок оценки составляет 5.</p>
<p>После 8 из 8 можно получить 9 за обоснование решения или проверку с ожидаемым результатом. Для 10 нужны оба пункта. То, что преподаватель не успел проверить, само по себе ошибкой не считается.</p></details>`;
function home(){
 matches=[];filters={topic:"all",state:"all",source:"all",q:""};
 const n=all.filter(done).length,rev=all.filter(repeat),last=S.last;
 const next=last==null?null:!done(last)?last:all.find(j=>j>last&&!done(j))??all.find(j=>!done(j));
 const title=live()?'Зачёт уже идёт':n===45?'Все задачи разобраны':next!=null?'Продолжим практику?':'Подготовка к зачёту';
 const intro=live()?'Время идёт, ответы сохранены. Вернись к своему билету.':n===45?'Проверь, сможешь ли ты объяснить три решения за 15 минут.':next!=null?'Билет '+(1+Math.floor(next/3))+' · '+D[next][0]:'Разбери код по шагам, проверь себя в мини-тесте и попробуй объяснить решение вслух.';
 const target=live()||n===45?'exam':next!=null?'task/'+next:'theory';
 frame(0,`<section class="hero"><img src="./desktop.svg" alt=""><div>
 <span class="eyebrow">Python · Устный зачёт</span><h1>${title}</h1><p>${intro}</p>
 <div class="flex">${link(target,(live()?'Вернуться':n===45?'К зачёту':next!=null?'Продолжить':'Начать с теории')+svg('arrow'),'primary')}</div></div></section>
 <div class="row section"><h2>Прогресс по темам</h2><div class="flex sub"><span class="ring" style="--pct:${n/45*100}%"></span>${n} из 45 разобрано</div></div>
 <div class="box progress">${topics.map((x,i)=>{
 const v=all.filter(j=>j%3===i&&done(j)).length;
 return `<a href="#tickets/${i}"><span class="round c${i}">${signs[i]}</span><div><h3>${x}</h3>${bar(v,15)}</div><small>${v} / 15</small>${svg('right')}</a>`
 }).join('')}</div>
 ${rev.length?`<div class="row notice"><b>На повторение · ${rev.length}</b>${link('tickets/repeat','К заданиям '+svg('arrow'))}</div>`:''}
 <div class="row section"><h2>Как готовиться</h2></div>
 <ol class="guide"><li>Прочитай теорию и реши мини-тест.</li><li>Открой билет и проговори ответ вслух.</li><li>Сверься с разбором и попробуй зачёт на время.</li></ol>`);
}
function entry(j,path,active=false){
 return `<a class="entry ${active?'selected':''}" href="#${path}"><span class="mark c${j%3}" title="${topics[j%3]}">${signs[j%3]}</span><span>${D[j][0]}</span>${done(j)?'<span class="chip yes">✓</span>':repeat(j)?'<span class="chip again">↻</span>':svg('right')}</a>`
}
function ticket(t,ids){
 const count=range(3).filter(i=>done(t*3+i)).length;
 return `<details class="ticket"><summary><b>Билет ${num(t+1)}</b><small>${t<10?'Курс':'Доп.'} · ${count}/3</small></summary>${ids.map(j=>entry(j,'task/'+j)).join('')}</details>`
}
function select(id,options,current,label){
 return `<select aria-label="${label}" id="${id}">${Object.entries(options).map(([v,x])=>`<option value="${v}" ${String(current)===v?'selected':''}>${x}</option>`).join('')}</select>`
}
let filters={topic:"all",state:"all",source:"all",q:""}, matches=[];
function catalogue(filter){
 
 if(filter)filters={topic:filter==='repeat'?'all':filter,state:filter==='repeat'?'repeat':'all',source:'all',q:''};
 frame(1,`<div class="narrow"><div class="row"><h1>Билеты</h1>${btn('randomTask()',svg('shuffle')+'Случайный билет','pale')}</div>
 <p class="lead spaced">Билеты 1–10 взяты из курса, 11–15 составлены для практики. Раскрой билет и выбери задачу.</p>
 <div class="flex search"><input id="q" aria-label="Поиск по названию" type="search" placeholder="Найти задачу…"><button id="filtersButton" aria-expanded="false" onclick="toggleFilters()">Фильтры</button></div><div class="filters" hidden>
 ${select('topic',Object.fromEntries([['all','Все темы'],...topics.map((x,i)=>['t'+i,x])]),filters.topic==='all'?'all':'t'+filters.topic,'Тема')}
 ${select('state',{all:'Все статусы',fresh:'Не разобраны',repeat:'Повторить',done:'Разобрался'},filters.state,'Статус')}
 ${select('source',{all:'Все билеты',course:'Из курса',new:'Дополнительные'},filters.source,'Источник')}</div>
 <div class="row statusrow"><small id="found" aria-live="polite"></small>${btn('resetFilters()','Сбросить фильтры','text')}</div>
 <div id="results" class="spaced"></div></div>`);
 $('#q').value=filters.q;
 for(const id of ['topic','state','source','q'])$('#'+id).oninput=e=>{
  filters[id]=id==='topic'?e.target.value.replace(/^t/,''):e.target.value;showResults();
 };
 showResults();
}
function toggleFilters(){
 const panel=$('.filters');panel.hidden=!panel.hidden;
 $('#filtersButton').setAttribute('aria-expanded',String(!panel.hidden));
}
function resetFilters(){filters={topic:'all',source:'all',state:'all',q:''};catalogue()}
function showResults(){
 const {topic,state,source,q}=filters;
 const norm=s=>s.toLowerCase().replaceAll('ё','е').trim();
 matches=all.filter(j=>(topic==='all'||j%3===+topic)&&(state==='all'||status(j)==={fresh:0,repeat:-1,done:1}[state])&&(source==='all'||(j<30)===(source==='course'))&&norm(D[j][0]+' '+topics[j%3]+' билет '+(1+Math.floor(j/3))).includes(norm(q)));
 const groups=tickets.map(t=>matches.filter(j=>Math.floor(j/3)===t));
 const active=[topic!=='all'?topics[+topic]:'',state!=='all'?$('#state').selectedOptions[0].textContent:'',source!=='all'?$('#source').selectedOptions[0].textContent:''].filter(Boolean);
 $('.statusrow button').hidden=!(active.length||q);
 $('#found').textContent=[...active,'Заданий — '+matches.length].join(' · ');
 $('#results').innerHTML=groups.map((ids,t)=>ids.length?ticket(t,ids):'').join('')||'<p class="sub">Подходящих заданий пока нет. Попробуй изменить фильтры.</p>';
 $('.row button').disabled=!matches.length;
 if(q||active.length)document.querySelectorAll('.ticket').forEach(el=>el.open=true);
}
function randomTask(){
 const t=random([...new Set(matches.map(j=>Math.floor(j/3)))]);
 if(t!=null)go('task/'+matches.find(j=>Math.floor(j/3)===t));
}
function body(j){
 return `<article class="box"><div class="row"><span class="chip c${j%3}">${topics[j%3]}</span><small>До ${j%3===1?'2 баллов':'3 баллов'}</small></div>
 <h2 class="spaced">${D[j][0]}</h2>${D[j][1]}
 <details><summary>Вопросы-опоры</summary>${D[j][2]}</details>
 <details><summary>Черновик ответа <small id="saved"></small></summary>
 <textarea aria-label="Черновик ответа" id="draft" placeholder="Можно ответить вслух или записать здесь свои мысли…"></textarea></details></article>`;
}
function draft(key){
 const el=$('#draft');el.value=S[key]||'';
 el.oninput=()=>{S[key]=el.value;save();$('#saved').textContent=local?'Сохранено':'Только в этой вкладке'};
}
function answer(j){
 const d=D[j];
 return `<details class="solution"><summary>Разбор и самопроверка</summary>${d[5]}
 ${gradeBox(j,'practice'+j)}
 ${j<30?'<details><summary>Ответ из курса</summary>'+d[3]+'</details>':''}</details>
 <details><summary>Вопросы преподавателя</summary>${d[4].map(([q,a])=>`<details><summary>${q}</summary>${a}</details>`).join('')}</details>`;
}
function task(j){
 S.last=j;save();
 const t=Math.floor(j/3);
 frame(1,`<div class="narrow"><a class="back" href="#tickets">${svg('back')}К списку билетов</a>
 <div class="row"><h1>Билет ${num(t+1)}</h1>${link('theory/'+j%3+'/'+related[j],svg('book')+'Теория','text')}</div>
 ${tabs('task',j%3,t*3)}
 ${body(j)}${answer(j)}<div class="row spaced" id="panel"></div></div>`);
 draft('draft'+j);panel(j);rate('practice'+j,j);
}
function panel(j){
 const t=Math.floor(j/3),seq=matches.includes(j)?matches:all, n=seq[seq.indexOf(j)+1];
 $('#panel').innerHTML=`<select aria-label="Статус задания" onchange="setMark(${j},+this.value)">
 ${[[0,'Без отметки'],[1,'✓ Разобрался'],[-1,'↻ Повторить']].map(([v,x])=>`<option value="${v}" ${status(j)===v?'selected':''}>${x}</option>`).join('')}</select>
 ${link(n==null?'tickets':'task/'+n,(n==null?'К билетам':Math.floor(n/3)!==t?'Следующий билет':'Дальше')+svg('arrow'),'primary')}`;
}
function setMark(j,v){S['k'+j]=v;save()}
function mark(j,v){S['k'+j]=status(j)===v?0:v;save();panel(j)}
function tabs(path,i,start=0){
 return `<div class="tabs">${topics.map((x,k)=>link(path+'/'+(start+k),x,k===i?'active':'')).join('')}</div>`;
}
const lessons=[
 [
  {
   "title": "Зачем нужен yield и как работает next",
   "task": 0,
   "body": "<p>Представь функцию, которая читает оценки студентов. Сейчас тебе нужна только первая оценка. Если функция сначала соберёт весь список, ты будешь ждать, пока она прочитает всех. Генератор может отдать первую оценку сразу, а остальные читать по запросу.</p><p>Если в теле функции есть <code>yield</code>, при вызове ты получаешь объект-генератор. У него есть своя позиция в программе и свои локальные переменные. Запрос <code>next(g)</code> означает «выполняй код, пока не встретишь следующую выдачу или конец».</p><p><code>yield</code> отдаёт значение и приостанавливает работу. <code>return</code> завершает этот запуск функции. А <code>print</code> только выводит текст на экран. Эти три действия легко перепутать, поэтому проследим их отдельно.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">grades</span><span class=\"p\">():</span>",
    "    <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"старт\"</span><span class=\"p\">)</span>",
    "    <span class=\"k\">yield</span> <span class=\"mi\">7</span>",
    "    <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"дальше\"</span><span class=\"p\">)</span>",
    "    <span class=\"k\">yield</span> <span class=\"mi\">9</span>",
    "",
    "<span class=\"n\">g</span> <span class=\"o\">=</span> <span class=\"n\">grades</span><span class=\"p\">()</span>",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     7,
     "Создали генератор",
     "В g лежит генератор. Тело grades ещё не запустилось. На экране пусто."
    ],
    [
     8,
     "Попросили первую оценку",
     "Python переходит внутрь grades. Переменной a ещё нет, потому что правая часть присваивания пока выполняется."
    ],
    [
     2,
     "Печать",
     "Появляется «старт». Это сообщение на экране. Запрос next всё ещё ждёт оценку."
    ],
    [
     3,
     "Первая пауза",
     "Число 7 уходит в вызывающий код. Теперь a = 7. Строка с «дальше» ещё не выполнилась."
    ],
    [
     9,
     "Второй запрос",
     "Используем тот же g. Выполнение продолжится сразу после первой выдачи."
    ],
    [
     4,
     "Продолжение",
     "Печатается «дальше». Слово «старт» второй раз не появляется."
    ],
    [
     5,
     "Вторая пауза",
     "Теперь b = 9. Сами числа программа не печатала, они лежат в переменных."
    ]
   ],
   "q": "Что изменится, если написать b = next(grades())?",
   "a": "Создастся другой генератор. Он снова напечатает «старт» и отдаст 7. Первый генератор по-прежнему ждёт продолжения после своей первой выдачи.",
   "say": "Сначала я создал генератор, поэтому печати ещё нет. Первый next запустил тело и получил 7. Второй продолжил после первого yield и получил 9. На экране будут только «старт» и «дальше».",
   "out": "старт\nдальше"
  },
  {
   "title": "Сколько чисел прочитает один next",
   "task": 15,
   "body": "<p>Один запрос просит одно значение у конкретного генератора. Сколько элементов ему придётся прочитать для этого, зависит от условия внутри цикла.</p><p>Здесь есть два генератора. <code>source</code> выдаёт все числа и печатает каждое прочитанное. <code>even</code> перебирает их и выдаёт только чётные. Когда вызываешь <code>next(g)</code>, ты обращаешься к <code>even</code>. Его цикл <code>for</code> сам просит данные у <code>source</code>.</p><p>Веди две отдельные записи на бумаге. В одну заноси всё, что напечатал источник, во вторую — только значения, дошедшие до <code>yield</code> фильтра.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">source</span><span class=\"p\">():</span>",
    "    <span class=\"k\">for</span> <span class=\"n\">x</span> <span class=\"ow\">in</span> <span class=\"p\">[</span><span class=\"mi\">1</span><span class=\"p\">,</span> <span class=\"mi\">3</span><span class=\"p\">,</span> <span class=\"mi\">4</span><span class=\"p\">,</span> <span class=\"mi\">8</span><span class=\"p\">]:</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"p\">)</span>",
    "        <span class=\"k\">yield</span> <span class=\"n\">x</span>",
    "",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">even</span><span class=\"p\">(</span><span class=\"n\">items</span><span class=\"p\">):</span>",
    "    <span class=\"k\">for</span> <span class=\"n\">x</span> <span class=\"ow\">in</span> <span class=\"n\">items</span><span class=\"p\">:</span>",
    "        <span class=\"k\">if</span> <span class=\"n\">x</span> <span class=\"o\">%</span> <span class=\"mi\">2</span> <span class=\"o\">==</span> <span class=\"mi\">0</span><span class=\"p\">:</span>",
    "            <span class=\"k\">yield</span> <span class=\"n\">x</span>",
    "",
    "<span class=\"n\">g</span> <span class=\"o\">=</span> <span class=\"n\">even</span><span class=\"p\">(</span><span class=\"n\">source</span><span class=\"p\">())</span>",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     11,
     "Две функции вызваны",
     "Созданы два генератора. Ни один ещё не дошёл до print."
    ],
    [
     12,
     "Начинается поиск",
     "Нужно найти одно чётное. Цикл внутри even обращается к источнику."
    ],
    [
     3,
     "Первое число",
     "Источник печатает 1 и через свой yield передаёт 1 фильтру."
    ],
    [
     8,
     "Проверка 1",
     "Остаток от деления на 2 равен 1. Условие ложно, поэтому фильтр берёт ещё число."
    ],
    [
     8,
     "Проверка 3",
     "Источник уже напечатал 3. Оно тоже нечётное. Первый next всё ещё выполняется."
    ],
    [
     9,
     "Проверка 4",
     "На экране уже 1, 3, 4. Четвёрка проходит проверку и попадает в a. До 8 программа ещё не дошла."
    ],
    [
     13,
     "Второй запрос",
     "Теперь читается и печатается 8. Оно подходит сразу, поэтому b = 8."
    ]
   ],
   "q": "Если заменить 4 и 8 на 5 и 7, что сделает первый next(g)?",
   "a": "Будут напечатаны все четыре нечётных числа. Фильтр ни разу не дойдёт до своей выдачи. Вызов next(g) завершится исключением StopIteration, а next(g, None) в той же ситуации вернул бы None.",
   "say": "До первой выдачи прочитаны три числа. Единица и тройка отсеялись, четвёрка дошла до yield. Восьмёрка нужна только при следующем запросе.",
   "out": "1\n3\n4\n8"
  },
  {
   "title": "Список, итератор и повторный обход",
   "task": 3,
   "body": "<p>Список хранит элементы. На каждый вызов <code>iter(список)</code> можно получить новый итератор, который начнёт с первого элемента. Итератор помнит, до какого места уже дошёл. <code>next</code> берёт его очередной элемент.</p><p>Генератор — один из видов итераторов. Для него <code>iter(g)</code> вернёт тот же объект. Выражение в круглых скобках ниже вычисляет удвоенные числа по мере запроса. Для сравнения, запись в квадратных скобках сразу собрала бы список.</p><p><code>list(g)</code> делает запросы до конца и собирает оставшиеся значения. Если <code>next</code> больше нечего отдавать, он вызывает <code>StopIteration</code>. Цикл <code>for</code> и <code>list</code> воспринимают его как обычный конец обхода.</p>",
   "lines": [
    "<span class=\"n\">nums</span> <span class=\"o\">=</span> <span class=\"p\">[</span><span class=\"mi\">2</span><span class=\"p\">,</span> <span class=\"mi\">3</span><span class=\"p\">,</span> <span class=\"mi\">4</span><span class=\"p\">]</span>",
    "<span class=\"n\">g</span> <span class=\"o\">=</span> <span class=\"p\">(</span><span class=\"n\">x</span> <span class=\"o\">*</span> <span class=\"mi\">2</span> <span class=\"k\">for</span> <span class=\"n\">x</span> <span class=\"ow\">in</span> <span class=\"n\">nums</span><span class=\"p\">)</span>",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"nb\">list</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">c</span> <span class=\"o\">=</span> <span class=\"nb\">list</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">d</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">,</span> <span class=\"s2\">\"конец\"</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     1,
     "Исходные данные",
     "В списке nums хранятся 2, 3 и 4. Он останется таким до конца примера."
    ],
    [
     2,
     "Создание",
     "Генератор будет умножать каждое полученное число на 2. Пока ни одного умножения не выполнено."
    ],
    [
     3,
     "Первый элемент",
     "Из 2 получили 4. Теперь a = 4, а генератор уже прошёл первый элемент."
    ],
    [
     4,
     "Собираем остаток",
     "Умножаем 3 и 4 на 2. Получаем b = [6, 8]. Чтобы закончить сбор, list дошёл до конца генератора."
    ],
    [
     5,
     "Повторный обход",
     "У того же g больше нет значений. Поэтому c = []. Исходный nums по-прежнему содержит все три числа."
    ],
    [
     6,
     "Запасное значение",
     "У next задан второй аргумент. Когда выдач больше нет, он возвращает строку «конец»."
    ]
   ],
   "q": "Как получить все три результата два раза?",
   "a": "Можно один раз сделать values = list(x * 2 for x in nums) и дважды пройти по values. Если хранить результаты дорого, создавай выражение заново для каждого обхода. Для этого сам исходный набор должен быть доступен повторно.",
   "say": "Первое значение уже забрал next, поэтому первый list получил только 6 и 8. После этого генератор исчерпан. Новый list не перезапускает вычисления.",
   "out": ""
  },
  {
   "title": "Почему после return в источнике ещё есть числа",
   "task": 24,
   "body": "<p>Обрати внимание на то, кому адресован каждый запрос. В этом примере <code>s</code> — итератор по списку, <code>g</code> — генератор, который читает из него до отрицательного числа. У них разные позиции и отдельные моменты завершения.</p><p>Чтобы узнать, отрицательное ли очередное число, его сначала надо взять из <code>s</code>. К моменту проверки оно уже прочитано. Если теперь сделать <code>return</code>, это число не попадёт к потребителю, но и назад в источник не вернётся.</p><p>Запись <code>return x</code> внутри генератора завершает его. При прямом запросе без запасного значения число можно увидеть в <code>StopIteration.value</code>. В список выдач оно не попадёт.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">positive</span><span class=\"p\">(</span><span class=\"n\">items</span><span class=\"p\">):</span>",
    "    <span class=\"k\">for</span> <span class=\"n\">x</span> <span class=\"ow\">in</span> <span class=\"n\">items</span><span class=\"p\">:</span>",
    "        <span class=\"k\">if</span> <span class=\"n\">x</span> <span class=\"o\">&lt;</span> <span class=\"mi\">0</span><span class=\"p\">:</span>",
    "            <span class=\"k\">return</span> <span class=\"n\">x</span>",
    "        <span class=\"k\">yield</span> <span class=\"n\">x</span>",
    "",
    "<span class=\"n\">s</span> <span class=\"o\">=</span> <span class=\"nb\">iter</span><span class=\"p\">([</span><span class=\"mi\">3</span><span class=\"p\">,</span> <span class=\"mi\">5</span><span class=\"p\">,</span> <span class=\"o\">-</span><span class=\"mi\">1</span><span class=\"p\">,</span> <span class=\"mi\">8</span><span class=\"p\">])</span>",
    "<span class=\"n\">g</span> <span class=\"o\">=</span> <span class=\"n\">positive</span><span class=\"p\">(</span><span class=\"n\">s</span><span class=\"p\">)</span>",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"nb\">list</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">c</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">s</span><span class=\"p\">)</span>",
    "<span class=\"n\">d</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">,</span> <span class=\"kc\">None</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     7,
     "Источник готов",
     "Следующим у s будет число 3. Оно пока не прочитано."
    ],
    [
     8,
     "Подключили обработку",
     "g хранит ссылку на s. Дополнительной копии списка или нового обхода не появилось."
    ],
    [
     9,
     "Первый запрос",
     "Тройка проходит проверку. Получаем a = 3."
    ],
    [
     5,
     "Сбор оставшихся выдач",
     "Во время list(g) число 5 проходит проверку и попадает в будущий список b."
    ],
    [
     4,
     "Остановка",
     "Из s уже взяли −1. Срабатывает return. Генератор g закончен, поэтому b = [5]."
    ],
    [
     11,
     "Прямой запрос",
     "У s следующим осталось 8. Получаем c = 8."
    ],
    [
     12,
     "Снова обращаемся к g",
     "Он уже завершился и отдавать больше нечего. Поэтому d = None."
    ]
   ],
   "q": "Что было бы, если после a сразу выполнить next(s)?",
   "a": "Прямой запрос забрал бы 5. Тогда list(g) сразу встретил бы −1 и вернул пустой список. Если два потребителя используют один итератор, каждый сдвигает общую позицию.",
   "say": "Минус один прочитан для проверки, но не выдан. На нём закончился g. Сам s ещё может отдать восьмёрку.",
   "out": ""
  },
  {
   "title": "Как написать генератор с памятью",
   "task": 6,
   "body": "<p>Если надо сложить числа между нулями, после каждого числа достаточно помнить текущую сумму. Будем называть ноль границей блока. Например, у <code>[2, 3, 0]</code> сумма блока равна 5.</p><p>Начни с вопроса «Когда у меня уже достаточно данных для ответа?». Пока ноль не встретился, могут прийти ещё числа. Поэтому складываем в <code>total</code>, а выдачу ставим в ветку с нулём.</p><p>Другое важное решение — что делать с последним блоком. Здесь условие требует выдавать только закрытые блоки. В задаче про пакеты, где нужен неполный остаток, после цикла пришлось бы отдельно его выдать.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">sums</span><span class=\"p\">(</span><span class=\"n\">items</span><span class=\"p\">):</span>",
    "    <span class=\"n\">total</span> <span class=\"o\">=</span> <span class=\"mi\">0</span>",
    "    <span class=\"k\">for</span> <span class=\"n\">x</span> <span class=\"ow\">in</span> <span class=\"n\">items</span><span class=\"p\">:</span>",
    "        <span class=\"k\">if</span> <span class=\"n\">x</span> <span class=\"o\">==</span> <span class=\"mi\">0</span><span class=\"p\">:</span>",
    "            <span class=\"k\">yield</span> <span class=\"n\">total</span>",
    "            <span class=\"n\">total</span> <span class=\"o\">=</span> <span class=\"mi\">0</span>",
    "        <span class=\"k\">else</span><span class=\"p\">:</span>",
    "            <span class=\"n\">total</span> <span class=\"o\">+=</span> <span class=\"n\">x</span>",
    "",
    "<span class=\"n\">g</span> <span class=\"o\">=</span> <span class=\"n\">sums</span><span class=\"p\">([</span><span class=\"mi\">2</span><span class=\"p\">,</span> <span class=\"mi\">3</span><span class=\"p\">,</span> <span class=\"mi\">0</span><span class=\"p\">,</span> <span class=\"mi\">4</span><span class=\"p\">,</span> <span class=\"mi\">0</span><span class=\"p\">,</span> <span class=\"mi\">7</span><span class=\"p\">])</span>",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"n\">c</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">,</span> <span class=\"kc\">None</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     10,
     "Создание",
     "Числа ещё не обработаны. Даже присваивание total = 0 пока не выполнено."
    ],
    [
     2,
     "Первый запрос",
     "Войдя в генератор, начинаем с нулевой суммы."
    ],
    [
     8,
     "Накопление",
     "Сначала total становится 2, потом 5. До yield пока не дошли."
    ],
    [
     5,
     "Ноль закрывает блок",
     "В a приходит 5. В момент паузы total тоже равен 5."
    ],
    [
     6,
     "Возобновление",
     "Второй next начинает с обнуления. Без него к следующему блоку прибавилась бы старая сумма."
    ],
    [
     5,
     "Второй ноль",
     "Успели прибавить 4. Выдаём её, b = 4."
    ],
    [
     13,
     "Конец без нуля",
     "Последняя 7 прибавилась, но новой границы не было. Выдачи нет, c = None."
    ]
   ],
   "q": "Что даст list(sums([0, 0, 2]))?",
   "a": "Получим [0, 0]. Каждый ноль закрывает блок с текущей суммой 0. Последняя двойка остаётся в незакрытом блоке. Если пустые блоки нужно пропускать, придётся отдельно отслеживать, попадали ли в блок числа.",
   "say": "Между запросами генератор помнит сумму и место остановки. На нуле я выдаю сумму. Сбрасываю её только при продолжении. Последний блок без нуля в ответ не входит.",
   "out": ""
  },
  {
   "title": "Почему уже выданный список может измениться",
   "task": 9,
   "body": "<p>Положим в список <code>history</code> единицу и отдадим его через <code>yield</code>. Получатель запишет ссылку на список в <code>a</code>. Если при следующем запросе добавить в этот же список двойку, она будет видна и через <code>a</code>.</p><p><code>append</code> изменяет существующий список. Если нужно сохранить состояние на конкретный момент, делай копию при выдаче. Список чисел достаточно копировать через <code>history.copy()</code>.</p><p>Для проверки посмотри на первый результат дважды. Сначала сразу после его получения, потом после следующего запроса. Так можно увидеть момент изменения.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">running</span><span class=\"p\">(</span><span class=\"n\">items</span><span class=\"p\">):</span>",
    "    <span class=\"n\">history</span> <span class=\"o\">=</span> <span class=\"p\">[]</span>",
    "    <span class=\"k\">for</span> <span class=\"n\">x</span> <span class=\"ow\">in</span> <span class=\"n\">items</span><span class=\"p\">:</span>",
    "        <span class=\"n\">history</span><span class=\"o\">.</span><span class=\"n\">append</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"p\">)</span>",
    "        <span class=\"k\">yield</span> <span class=\"n\">history</span>",
    "",
    "<span class=\"n\">g</span> <span class=\"o\">=</span> <span class=\"n\">running</span><span class=\"p\">([</span><span class=\"mi\">1</span><span class=\"p\">,</span> <span class=\"mi\">2</span><span class=\"p\">])</span>",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"nb\">next</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">a</span> <span class=\"ow\">is</span> <span class=\"n\">b</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     8,
     "Первая выдача",
     "Создан один список, в него добавили 1. Переменная a указывает на этот список."
    ],
    [
     9,
     "Первая печать",
     "На экране [1]. Это состояние списка прямо сейчас."
    ],
    [
     4,
     "Продолжение после паузы",
     "Второй next переходит к числу 2. Метод append меняет тот же список. Уже сейчас через a видно [1, 2]."
    ],
    [
     5,
     "Вторая выдача",
     "В b записалась ещё одна ссылка на тот же список."
    ],
    [
     11,
     "Проверка старого ответа",
     "На экране [1, 2], хотя переменной a мы больше ничего не присваивали."
    ],
    [
     12,
     "Сравнение объектов",
     "Оператор is проверяет, один ли это объект. Получаем True. Оператор == проверял бы равенство содержимого."
    ]
   ],
   "q": "Что изменится при yield history.copy()?",
   "a": "Обе печати a покажут [1]. В b будет [1, 2], а проверка a is b даст False. При копировании создаётся отдельный список с элементами, которые были на момент выдачи.",
   "say": "Я выдал одну и ту же изменяемую структуру два раза. Когда понадобились независимые снимки, я стал делать копию прямо на yield.",
   "out": "[1]\n[1, 2]\nTrue"
  }
 ],
 [
  {
   "title": "Что делает декоратор и зачем нужен @",
   "task": 37,
   "body": "<p>В Python имя функции можно передать как аргумент. <code>greet</code> обозначает саму функцию, а <code>greet()</code> запускает её. На этой разнице строится обычный декоратор.</p><p>Допустим, каждый вызов приветствия нужно отмечать в журнале. Декоратор получает исходную функцию под именем <code>f</code> и создаёт другую функцию <code>call</code>. Она добавляет печать и сама вызывает <code>f</code>. Эту новую функцию называют обёрткой.</p><p>Запись <code>@log</code> над определением означает, что после создания функции Python выполняет <code>greet = log(greet)</code>. Дальше под именем <code>greet</code> вызывается обёртка. Она помнит исходную функцию благодаря замыканию.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">log</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">):</span>",
    "    <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"настройка\"</span><span class=\"p\">)</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">call</span><span class=\"p\">(</span><span class=\"n\">name</span><span class=\"p\">):</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"вызов\"</span><span class=\"p\">)</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">f</span><span class=\"p\">(</span><span class=\"n\">name</span><span class=\"p\">)</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">call</span>",
    "",
    "<span class=\"nd\">@log</span>",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">greet</span><span class=\"p\">(</span><span class=\"n\">name</span><span class=\"p\">):</span>",
    "    <span class=\"k\">return</span> <span class=\"s2\">\"Привет, \"</span> <span class=\"o\">+</span> <span class=\"n\">name</span>",
    "",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"начало\"</span><span class=\"p\">)</span>",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"n\">greet</span><span class=\"p\">(</span><span class=\"s2\">\"Ира\"</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     8,
     "Применяем декоратор",
     "После создания исходной greet Python передаёт её в log под именем f."
    ],
    [
     2,
     "Настройка",
     "Сразу печатается «настройка». Вызова greet с именем человека ещё не было."
    ],
    [
     6,
     "Возвращаем обёртку",
     "Здесь call без скобок. Под именем greet сохраняется функция, которую можно вызвать позже."
    ],
    [
     12,
     "Обычная строка программы",
     "Печатается «начало». Тело call всё ещё ни разу не выполнялось."
    ],
    [
     13,
     "Первый вызов",
     "Строка «Ира» попадает в параметр name обёртки. Печатается «вызов»."
    ],
    [
     5,
     "Вызов исходной функции",
     "Через f вызывается первоначальная greet. Она собирает строку «Привет, Ира». Обёртка возвращает её наружу, в a. Сама эта строка на экран не выводится."
    ]
   ],
   "q": "Что напечатается, если ещё раз вызвать greet(&quot;Лев&quot;)?",
   "a": "Только «вызов». Декоратор log уже применили при определении функции. Повторно запускается его внутренняя функция call.",
   "say": "При определении log один раз получает исходную функцию и возвращает call. Когда я вызываю greet, запускается call. Он печатает сообщение и передаёт имя исходной функции.",
   "out": "настройка\nначало\nвызов"
  },
  {
   "title": "Что означают *args и **kwargs",
   "task": 16,
   "body": "<p>В вызове <code>price(10, tax=4)</code> число 10 передано по позиции, а 4 по имени tax. Чтобы обёртка могла принять любой такой вызов, её часто пишут с двумя параметрами.</p><p>В заголовке <code>*args</code> собирает позиционные аргументы в кортеж. <code>**kwargs</code> собирает именованные аргументы в словарь. Внутри вызова <code>f(*args, **kwargs)</code> звёздочки делают обратное — передают содержимое кортежа и словаря отдельными аргументами.</p><p>Одиночная звёздочка в <code>price(base, *, tax=0)</code> означает, что tax можно передать только по имени. Проверь, что обёртка не потеряла его по дороге.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">log</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">):</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">call</span><span class=\"p\">(</span><span class=\"o\">*</span><span class=\"n\">args</span><span class=\"p\">,</span> <span class=\"o\">**</span><span class=\"n\">kwargs</span><span class=\"p\">):</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">args</span><span class=\"p\">)</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">kwargs</span><span class=\"p\">)</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">f</span><span class=\"p\">(</span><span class=\"o\">*</span><span class=\"n\">args</span><span class=\"p\">)</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">call</span>",
    "",
    "<span class=\"nd\">@log</span>",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">price</span><span class=\"p\">(</span><span class=\"n\">base</span><span class=\"p\">,</span> <span class=\"o\">*</span><span class=\"p\">,</span> <span class=\"n\">tax</span><span class=\"o\">=</span><span class=\"mi\">0</span><span class=\"p\">):</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">base</span> <span class=\"o\">+</span> <span class=\"n\">tax</span>",
    "",
    "<span class=\"n\">result</span> <span class=\"o\">=</span> <span class=\"n\">price</span><span class=\"p\">(</span><span class=\"mi\">10</span><span class=\"p\">,</span> <span class=\"n\">tax</span><span class=\"o\">=</span><span class=\"mi\">4</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     12,
     "Вход в обёртку",
     "Она получила и 10, и tax=4. На этом шаге ничего не потеряно."
    ],
    [
     3,
     "Позиционные аргументы",
     "Печатается (10,). Запятая показывает, что это кортеж с одним элементом."
    ],
    [
     4,
     "Именованные аргументы",
     "Печатается {&#x27;tax&#x27;: 4}. Видно, что доплата дошла до call."
    ],
    [
     5,
     "Находим ошибку",
     "Вызов f(*args) равносилен f(10). Словарь kwargs не передали."
    ],
    [
     10,
     "Считаем результат",
     "Значение tax берётся по умолчанию. Получилось 10 + 0, поэтому result = 10. Для результата 14 нужно написать return f(*args, **kwargs)."
    ]
   ],
   "q": "А если написать f(args, kwargs) без звёздочек?",
   "a": "Получатся два позиционных аргумента — кортеж и словарь. У price только одно место для позиционного аргумента, поэтому возникнет TypeError. Распаковка нужна именно при передаче дальше.",
   "say": "Внутри обёртки я вижу оба аргумента. Ошибка в строке, где обёртка вызывает исходную функцию. Я передам через две звёздочки и именованные аргументы.",
   "out": "(10,)\n{'tax': 4}"
  },
  {
   "title": "Почему print не заменяет return",
   "task": 22,
   "body": "<p>После декорирования значение проходит через две функции. Сначала исходная функция возвращает его в обёртку. Затем обёртка должна вернуть его туда, где написан вызов.</p><p>Если в конце обёртки есть только <code>print(value)</code>, число появится на экране, а вызывающий код получит <code>None</code>. Если же написать <code>print(f())</code> и ниже <code>return f()</code>, исходная функция запустится дважды.</p><p>В примере каждый вызов добавляет запись. Посмотри, почему напечатанное число отличается от итогового.</p>",
   "lines": [
    "<span class=\"n\">history</span> <span class=\"o\">=</span> <span class=\"p\">[]</span>",
    "",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">trace</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">):</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">call</span><span class=\"p\">():</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">())</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">f</span><span class=\"p\">()</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">call</span>",
    "",
    "<span class=\"nd\">@trace</span>",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">add</span><span class=\"p\">():</span>",
    "    <span class=\"n\">history</span><span class=\"o\">.</span><span class=\"n\">append</span><span class=\"p\">(</span><span class=\"s2\">\"А\"</span><span class=\"p\">)</span>",
    "    <span class=\"k\">return</span> <span class=\"nb\">len</span><span class=\"p\">(</span><span class=\"n\">history</span><span class=\"p\">)</span>",
    "",
    "<span class=\"n\">n</span> <span class=\"o\">=</span> <span class=\"n\">add</span><span class=\"p\">()</span>"
   ],
   "trace": [
    [
     14,
     "Один внешний вызов",
     "Входим в call. Сейчас history пуст."
    ],
    [
     5,
     "Вычисляем аргумент print",
     "Прежде чем что-то напечатать, нужно выполнить f(). В список добавляется «А», длина равна 1."
    ],
    [
     5,
     "Печать",
     "На экране 1. Полученное число не сохранили в переменную."
    ],
    [
     6,
     "Вторые скобки",
     "Здесь стоит ещё один вызов f(). Добавляется вторая «А». Теперь длина списка равна 2."
    ],
    [
     14,
     "Результат",
     "В n записано 2. Чтобы вызвать функцию один раз, в call нужны три строки — value = f(), затем print(value), затем return value."
    ]
   ],
   "q": "Если оставить только print(f()), чему будет равно n?",
   "a": "На экране будет 1, запись появится один раз, а n станет None. Функция call дошла до конца без явного возврата. Даже return print(f()) вернул бы None.",
   "say": "Я считаю, сколько раз выполнится выражение f(). Сейчас дважды. Сохраню результат одного запуска, затем напечатаю и верну то же значение.",
   "out": "1"
  },
  {
   "title": "В каком порядке работают два декоратора",
   "task": 31,
   "body": "<p>Удобно разделять три момента. Сначала Python применяет декораторы снизу вверх. Затем при вызове первой запускается внешняя обёртка. Наконец результат возвращается от исходной функции через внутреннюю обёртку к внешней.</p><p>В записи <code>@half</code> над <code>@shipping</code> получаем <code>price = half(shipping(price))</code>. Чтобы посчитать результат, начни с числа, которое вернёт исходная функция, и выполни операции от внутренних скобок к внешним.</p><p>Здесь скидка должна касаться только товара. Доставка стоит 100 при любой цене.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">half</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">):</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">call</span><span class=\"p\">():</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">f</span><span class=\"p\">()</span> <span class=\"o\">//</span> <span class=\"mi\">2</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">call</span>",
    "",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">shipping</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">):</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">call</span><span class=\"p\">():</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">f</span><span class=\"p\">()</span> <span class=\"o\">+</span> <span class=\"mi\">100</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">call</span>",
    "",
    "<span class=\"nd\">@half</span>",
    "<span class=\"nd\">@shipping</span>",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">price</span><span class=\"p\">():</span>",
    "    <span class=\"k\">return</span> <span class=\"mi\">600</span>",
    "",
    "<span class=\"n\">total</span> <span class=\"o\">=</span> <span class=\"n\">price</span><span class=\"p\">()</span>"
   ],
   "trace": [
    [
     12,
     "Ближайшая обёртка",
     "Сначала исходную price получает shipping. Пока ничего не прибавляется."
    ],
    [
     11,
     "Внешняя обёртка",
     "Теперь half получает обёрнутую функцию. Деления пока тоже нет."
    ],
    [
     3,
     "Вход при вызове",
     "После total = price() запускается обёртка half. Чтобы делить, ей сначала нужно вычислить f()."
    ],
    [
     8,
     "Внутренняя обёртка",
     "Здесь f обозначает уже саму исходную price. Она возвращает 600, затем shipping добавляет 100. Получаем 700."
    ],
    [
     3,
     "Возврат наружу",
     "Обёртка half получила 700 и делит его на 2. Итого 350. Скидка случайно коснулась и доставки."
    ]
   ],
   "q": "Как получить 400?",
   "a": "Поставь @shipping выше @half. Тогда к цене товара сначала применится скидка, 600 // 2 = 300. После этого shipping добавит 100. Если сомневаешься, проверь товар с ценой 0 — доставка всё равно должна стоить 100.",
   "say": "Обёртки создаются снизу вверх. Вызов начинается сверху. Чтобы понять итоговое число, я возвращаюсь от исходной цены 600 к внешней обёртке и выполняю действия по пути.",
   "out": ""
  },
  {
   "title": "Замыкание, nonlocal и счётчик",
   "task": 7,
   "body": "<p>Внутренняя функция может продолжать пользоваться переменными внешней даже после того, как внешняя завершилась. Такое сохранение связи с переменными называют замыканием. Здесь <code>call</code> помнит и функцию <code>f</code>, и её счётчик <code>n</code>.</p><p>Выражение <code>n += 1</code> сначала читает старое число, потом записывает новое. Если убрать <code>nonlocal n</code>, из-за присваивания Python будет считать n локальным именем внутри call. При первой попытке чтения у этого локального имени ещё нет значения. Возникает <code>UnboundLocalError</code>.</p><p><code>nonlocal</code> просит изменить существующую переменную из объемлющей функции. Для простого чтения внешнего имени эта строка не нужна.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">count</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">):</span>",
    "    <span class=\"n\">n</span> <span class=\"o\">=</span> <span class=\"mi\">0</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">call</span><span class=\"p\">():</span>",
    "        <span class=\"k\">nonlocal</span> <span class=\"n\">n</span>",
    "        <span class=\"n\">n</span> <span class=\"o\">+=</span> <span class=\"mi\">1</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"p\">)</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">f</span><span class=\"p\">()</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">call</span>",
    "",
    "<span class=\"nd\">@count</span>",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">hello</span><span class=\"p\">():</span>",
    "    <span class=\"k\">return</span> <span class=\"s2\">\"да\"</span>",
    "",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"n\">hello</span><span class=\"p\">()</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"n\">hello</span><span class=\"p\">()</span>"
   ],
   "trace": [
    [
     2,
     "Один раз при декорировании",
     "Создаётся n = 0. Повторные вызовы hello не запускают count заново."
    ],
    [
     8,
     "Сохраняем call",
     "Возвращённая функция сохраняет доступ к n и к исходной hello."
    ],
    [
     5,
     "Первый вызов",
     "Благодаря nonlocal берём 0 из count и записываем туда 1. На экране появится 1."
    ],
    [
     7,
     "Возврат",
     "Исходная hello возвращает «да». Теперь a = «да». Само число 1 осталось в замыкании."
    ],
    [
     15,
     "Второй вызов",
     "Запускается та же обёртка. Она увеличивает сохранённую единицу до 2. На экране 2, в b снова «да»."
    ]
   ],
   "q": "Что будет, если перенести n = 0 в начало call и убрать nonlocal?",
   "a": "Каждый вызов создаст новый локальный ноль. Оба раза будет напечатана 1. А если применить правильный @count к ещё одной функции, у неё появится отдельный счётчик со своим нулём.",
   "say": "Ноль создаётся при применении декоратора. Внутренняя функция помнит его между вызовами. Чтобы менять это число, я явно указываю nonlocal.",
   "out": "1\n2"
  },
  {
   "title": "Как кешировать ноль и не потерять результат",
   "task": 13,
   "body": "<p>Кеш — место, где функция хранит уже вычисленные ответы. При повторном запросе к тому же ключу можно взять готовое значение. В этом примере ключом служит название товара.</p><p>Проверки <code>if saved.get(name)</code> и <code>if name in saved</code> отвечают на разные вопросы. Первая проверяет, считается ли полученное значение истинным. Вторая проверяет, существует ли запись с таким ключом. Для остатков товара ноль — полноценный ответ.</p><p>Обрати внимание на словарь. Мы меняем его содержимое через <code>saved[name] = ...</code>. Самому имени saved другой словарь не присваиваем, поэтому <code>nonlocal</code> здесь не требуется.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">cache</span><span class=\"p\">(</span><span class=\"n\">f</span><span class=\"p\">):</span>",
    "    <span class=\"n\">saved</span> <span class=\"o\">=</span> <span class=\"p\">{}</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">call</span><span class=\"p\">(</span><span class=\"n\">name</span><span class=\"p\">):</span>",
    "        <span class=\"k\">if</span> <span class=\"n\">name</span> <span class=\"ow\">not</span> <span class=\"ow\">in</span> <span class=\"n\">saved</span><span class=\"p\">:</span>",
    "            <span class=\"n\">saved</span><span class=\"p\">[</span><span class=\"n\">name</span><span class=\"p\">]</span> <span class=\"o\">=</span> <span class=\"n\">f</span><span class=\"p\">(</span><span class=\"n\">name</span><span class=\"p\">)</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">saved</span><span class=\"p\">[</span><span class=\"n\">name</span><span class=\"p\">]</span>",
    "    <span class=\"k\">return</span> <span class=\"n\">call</span>",
    "",
    "<span class=\"nd\">@cache</span>",
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">stock</span><span class=\"p\">(</span><span class=\"n\">name</span><span class=\"p\">):</span>",
    "    <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"считаю\"</span><span class=\"p\">)</span>",
    "    <span class=\"k\">return</span> <span class=\"mi\">0</span>",
    "",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"n\">stock</span><span class=\"p\">(</span><span class=\"s2\">\"чай\"</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"n\">stock</span><span class=\"p\">(</span><span class=\"s2\">\"чай\"</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     2,
     "Создание кеша",
     "Один пустой словарь останется доступен обёртке между вызовами."
    ],
    [
     4,
     "Первый чай",
     "Такого ключа пока нет, поэтому условие истинно."
    ],
    [
     5,
     "Вычисление",
     "Вызываем исходную функцию. Впервые печатается «считаю». В словаре появляется запись «чай» со значением 0."
    ],
    [
     6,
     "Первый результат",
     "Из словаря в a уходит 0."
    ],
    [
     4,
     "Повторный запрос",
     "Ключ «чай» уже существует. Условие ложно, поэтому строка с f(name) пропускается."
    ],
    [
     6,
     "Ответ из кеша",
     "Получаем b = 0 без повторной печати. Всего на экране одно «считаю»."
    ]
   ],
   "q": "Если цена зависит ещё и от скидки, хватит ли ключа name?",
   "a": "Нет. Для разных скидок могут понадобиться разные ответы. Можно взять ключ (name, discount). Чтобы проверить кеш, сравни число реальных запусков функции и ответы при двух разных скидках.",
   "say": "При нулевом остатке запись существует. Я проверяю наличие ключа. Для проверки вызову функцию дважды и посмотрю, что сообщение о вычислении появилось только один раз.",
   "out": "считаю"
  }
 ],
 [
  {
   "title": "Класс, объект, self и __init__",
   "task": 2,
   "body": "<p>Представь два банковских счёта. Оба умеют принимать пополнение, но баланс у каждого свой. Общие правила записываем в классе <code>Account</code>. Конкретный счёт называют объектом или экземпляром этого класса.</p><p>Когда пишем <code>a = Account(10)</code>, Python создаёт экземпляр и вызывает для него <code>__init__</code>. Параметр <code>money</code> получает 10. Строка <code>self.money = money</code> сохраняет это число в поле конкретного объекта.</p><p><code>self</code> — принятое имя первого параметра обычного метода. При вызове <code>a.add(5)</code> Python сам подставляет a в self. Для этого класса вызов равносилен <code>Account.add(a, 5)</code>. Слева от точки можно увидеть, с чьими данными будет работать метод.</p>",
   "lines": [
    "<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Account</span><span class=\"p\">:</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"fm\">__init__</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">money</span><span class=\"p\">):</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">money</span> <span class=\"o\">=</span> <span class=\"n\">money</span>",
    "",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">add</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">n</span><span class=\"p\">):</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">money</span> <span class=\"o\">+=</span> <span class=\"n\">n</span>",
    "",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"n\">Account</span><span class=\"p\">(</span><span class=\"mi\">10</span><span class=\"p\">)</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"n\">Account</span><span class=\"p\">(</span><span class=\"mi\">10</span><span class=\"p\">)</span>",
    "<span class=\"n\">result</span> <span class=\"o\">=</span> <span class=\"n\">a</span><span class=\"o\">.</span><span class=\"n\">add</span><span class=\"p\">(</span><span class=\"mi\">5</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"o\">.</span><span class=\"n\">money</span><span class=\"p\">,</span> <span class=\"n\">b</span><span class=\"o\">.</span><span class=\"n\">money</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     8,
     "Создаём a",
     "При инициализации self указывает на первый счёт, money равен 10. Появляется поле a.money."
    ],
    [
     9,
     "Создаём b",
     "Теперь self указывает на второй экземпляр. У него своё поле b.money, тоже со значением 10."
    ],
    [
     10,
     "Пополняем счёт",
     "Метод вызван через a. Значит, self — первый счёт, n = 5."
    ],
    [
     6,
     "Изменение поля",
     "Берём a.money, прибавляем 5 и записываем 15 обратно. Поле второго объекта не трогали."
    ],
    [
     11,
     "Проверяем",
     "На экране 15 и 10. Значение result равно None, потому что add изменил поле и закончился без return."
    ]
   ],
   "q": "Что будет, если вместо b = Account(10) написать b = a?",
   "a": "Появится ещё одно имя того же объекта. Пополнение будет видно через оба имени, и программа напечатает 15 15. Посчитай, сколько раз выполнено Account(...).",
   "say": "Я создал два экземпляра. Метод вызван через первый, поэтому внутри него self указывает на a. Он меняет баланс, но не возвращает число.",
   "out": "15 10"
  },
  {
   "title": "Почему список оказался общим",
   "task": 11,
   "body": "<p>Если написать <code>items = []</code> прямо в теле класса, список появится при создании класса. У экземпляров, которым не задали собственное поле items, обращение <code>self.items</code> найдёт этот общий список.</p><p>Если написать <code>self.items = []</code> в <code>__init__</code>, новый список будет создаваться при каждой инициализации экземпляра. Для двух независимых корзин нужен именно такой вариант.</p><p>Есть похожая ошибка с параметром <code>def __init__(self, items=[])</code>. Список по умолчанию создаётся один раз при определении функции. Обычно передают <code>None</code>, а внутри метода при <code>items is None</code> создают новый список.</p>",
   "lines": [
    "<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Cart</span><span class=\"p\">:</span>",
    "    <span class=\"n\">items</span> <span class=\"o\">=</span> <span class=\"p\">[]</span>",
    "",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">add</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">name</span><span class=\"p\">):</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">items</span><span class=\"o\">.</span><span class=\"n\">append</span><span class=\"p\">(</span><span class=\"n\">name</span><span class=\"p\">)</span>",
    "",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"n\">Cart</span><span class=\"p\">()</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"n\">Cart</span><span class=\"p\">()</span>",
    "<span class=\"n\">a</span><span class=\"o\">.</span><span class=\"n\">add</span><span class=\"p\">(</span><span class=\"s2\">\"чай\"</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">b</span><span class=\"o\">.</span><span class=\"n\">items</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"o\">.</span><span class=\"n\">items</span> <span class=\"ow\">is</span> <span class=\"n\">b</span><span class=\"o\">.</span><span class=\"n\">items</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     2,
     "Создание класса",
     "Список появился один раз. Он хранится в Cart.items."
    ],
    [
     7,
     "Первая корзина",
     "Экземпляр a ещё не получил собственное поле items."
    ],
    [
     8,
     "Вторая корзина",
     "У b своего списка тоже нет. Оба обращения найдут Cart.items."
    ],
    [
     5,
     "Добавляем чай",
     "append меняет существующий список на месте. Собственное поле у a от этого не появляется."
    ],
    [
     10,
     "Смотрим через b",
     "Видим [&#x27;чай&#x27;]. Проверка через is на следующей строке даст True."
    ]
   ],
   "q": "Как исправить и проверить?",
   "a": "Убери items = [] из тела класса. В методе def __init__(self): напиши self.items = []. Создай две новые корзины и положи чай в первую. У второй список должен остаться пустым.",
   "say": "Экземпляров два, а список создан всего один раз в теле класса. Для отдельных корзин я буду создавать список внутри конструктора.",
   "out": "['чай']\nTrue"
  },
  {
   "title": "Ссылка, копия и защита данных",
   "task": 14,
   "body": "<p>Строка <code>a = b</code> связывает имя a с тем же объектом, на который указывает b. Присваивание само по себе ничего не копирует. В задачах со списками всегда спрашивай, кто ещё может менять этот объект.</p><p>Имя <code>_rows</code> с подчёркиванием подсказывает, что поле предназначено для внутреннего использования. Но если метод вернёт сам список, вызывающий код сможет поменять его через результат метода.</p><p>В этом примере сделаем копию два раза. При создании защитимся от изменений исходного списка. При выдаче снимка защитимся от изменений со стороны читателя.</p>",
   "lines": [
    "<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Notes</span><span class=\"p\">:</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"fm\">__init__</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">rows</span><span class=\"p\">):</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">_rows</span> <span class=\"o\">=</span> <span class=\"n\">rows</span><span class=\"o\">.</span><span class=\"n\">copy</span><span class=\"p\">()</span>",
    "",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">read</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">):</span>",
    "        <span class=\"k\">return</span> <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">_rows</span><span class=\"o\">.</span><span class=\"n\">copy</span><span class=\"p\">()</span>",
    "",
    "<span class=\"n\">data</span> <span class=\"o\">=</span> <span class=\"p\">[</span><span class=\"s2\">\"А\"</span><span class=\"p\">]</span>",
    "<span class=\"n\">notes</span> <span class=\"o\">=</span> <span class=\"n\">Notes</span><span class=\"p\">(</span><span class=\"n\">data</span><span class=\"p\">)</span>",
    "<span class=\"n\">data</span><span class=\"o\">.</span><span class=\"n\">append</span><span class=\"p\">(</span><span class=\"s2\">\"Б\"</span><span class=\"p\">)</span>",
    "<span class=\"n\">view</span> <span class=\"o\">=</span> <span class=\"n\">notes</span><span class=\"o\">.</span><span class=\"n\">read</span><span class=\"p\">()</span>",
    "<span class=\"n\">view</span><span class=\"o\">.</span><span class=\"n\">append</span><span class=\"p\">(</span><span class=\"s2\">\"В\"</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">notes</span><span class=\"o\">.</span><span class=\"n\">read</span><span class=\"p\">())</span>"
   ],
   "trace": [
    [
     9,
     "Создание блокнота",
     "У data и notes._rows одинаковое содержимое, но это уже два списка."
    ],
    [
     10,
     "Изменение снаружи",
     "В исходном списке стало [&#x27;А&#x27;, &#x27;Б&#x27;]. Внутри блокнота осталась только А."
    ],
    [
     11,
     "Чтение",
     "Метод read создаёт третий список. Сейчас view содержит только А."
    ],
    [
     12,
     "Меняем результат",
     "В view теперь [&#x27;А&#x27;, &#x27;В&#x27;]. Изменение не затронуло ни data, ни поле блокнота."
    ],
    [
     13,
     "Повторное чтение",
     "Печатается [&#x27;А&#x27;]. Первая копия защитила от Б, вторая — от В."
    ]
   ],
   "q": "Если внутри лежат списки чисел, достаточно одной copy()?",
   "a": "Нет. Копируется только внешний список, а внутренние строки таблицы остаются общими. Для таблицы со строками из чисел подойдёт [row.copy() for row in rows]. Проверь, что добавление числа внутрь первой строки не меняет снимок.",
   "say": "Я прослеживаю два пути изменения данных. Один через список, переданный в конструктор, второй через результат метода. Для независимого списка строк достаточно поверхностной копии на каждом пути.",
   "out": "['А']"
  },
  {
   "title": "Композиция и замена одного объекта другим",
   "task": 8,
   "body": "<p>Корзина знает, какой товар пользователь хочет добавить. Склад знает, остались ли товары. Поэтому в корзине можно хранить ссылку на склад и при необходимости вызывать его метод. Такой способ собрать поведение нескольких объектов называют композицией.</p><p>Посмотри на <code>self.stock.reserve(item)</code>. Внутри метода корзины <code>self</code> указывает на корзину. Выражение <code>self.stock</code> даёт склад. Когда мы вошли в <code>reserve</code>, там <code>self</code> уже указывает на склад.</p><p>Чтобы заменить склад, достаточно понимать, чего ждёт от него корзина. Нужен метод <code>reserve(item)</code>, который возвращает <code>True</code> при успешном резерве и <code>False</code> при отказе. Это договорённость между объектами.</p>",
   "lines": [
    "<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Stock</span><span class=\"p\">:</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"fm\">__init__</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">):</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">left</span> <span class=\"o\">=</span> <span class=\"mi\">1</span>",
    "",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">reserve</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">item</span><span class=\"p\">):</span>",
    "        <span class=\"k\">if</span> <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">left</span> <span class=\"o\">==</span> <span class=\"mi\">0</span><span class=\"p\">:</span>",
    "            <span class=\"k\">return</span> <span class=\"kc\">False</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">left</span> <span class=\"o\">-=</span> <span class=\"mi\">1</span>",
    "        <span class=\"k\">return</span> <span class=\"kc\">True</span>",
    "",
    "<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Cart</span><span class=\"p\">:</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"fm\">__init__</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">stock</span><span class=\"p\">):</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">stock</span> <span class=\"o\">=</span> <span class=\"n\">stock</span>",
    "        <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">items</span> <span class=\"o\">=</span> <span class=\"p\">[]</span>",
    "",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">add</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">item</span><span class=\"p\">):</span>",
    "        <span class=\"k\">if</span> <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">stock</span><span class=\"o\">.</span><span class=\"n\">reserve</span><span class=\"p\">(</span><span class=\"n\">item</span><span class=\"p\">):</span>",
    "            <span class=\"bp\">self</span><span class=\"o\">.</span><span class=\"n\">items</span><span class=\"o\">.</span><span class=\"n\">append</span><span class=\"p\">(</span><span class=\"n\">item</span><span class=\"p\">)</span>",
    "",
    "<span class=\"n\">s</span> <span class=\"o\">=</span> <span class=\"n\">Stock</span><span class=\"p\">()</span>",
    "<span class=\"n\">cart</span> <span class=\"o\">=</span> <span class=\"n\">Cart</span><span class=\"p\">(</span><span class=\"n\">s</span><span class=\"p\">)</span>",
    "<span class=\"n\">cart</span><span class=\"o\">.</span><span class=\"n\">add</span><span class=\"p\">(</span><span class=\"s2\">\"чай\"</span><span class=\"p\">)</span>",
    "<span class=\"n\">cart</span><span class=\"o\">.</span><span class=\"n\">add</span><span class=\"p\">(</span><span class=\"s2\">\"кофе\"</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     20,
     "Создание склада",
     "У s одна доступная единица. В этой упрощённой модели запас общий для всех товаров."
    ],
    [
     21,
     "Создание корзины",
     "В cart.stock сохраняется ссылка на s. У корзины есть собственный пустой список items."
    ],
    [
     17,
     "Добавляем чай",
     "Корзина передаёт запрос складу. Теперь результат условия зависит от ответа reserve."
    ],
    [
     8,
     "Внутри склада",
     "Остаток уменьшается с 1 до 0. Склад возвращает True."
    ],
    [
     18,
     "Снова в корзине",
     "Условие выполнилось. В списке корзины появился чай."
    ],
    [
     7,
     "Добавляем кофе",
     "Остаток уже 0. Склад возвращает False. Корзина пропускает append, и в ней остаётся только чай."
    ]
   ],
   "q": "Как убедиться, что корзина действительно учитывает ответ склада?",
   "a": "Подставь объект, чей reserve всегда возвращает False. После попытки добавления список обязан остаться пустым. Если товар появился, корзина игнорирует решение склада.",
   "say": "Корзина хранит товары и запрашивает резерв. Склад отвечает за остаток. Я меняю список только при положительном ответе и не проверяю поля склада вручную.",
   "out": ""
  },
  {
   "title": "Наследование и вызов super()",
   "task": 20,
   "body": "<p>Иногда нужна новая версия уже существующего класса. Например, обычный тариф берёт два рубля за страницу, а студенческий даёт скидку в половину стоимости. Студенческий тариф можно описать как разновидность обычного.</p><p>Запись <code>class Student(Rate)</code> задаёт наследование. Если у Student есть собственный метод <code>cost</code>, при обращении через экземпляр Student будет найден этот метод. Так работает переопределение.</p><p><code>super().cost(pages)</code> продолжает поиск метода дальше по порядку наследования. В этом примере попадаем в Rate. Расчёт выполняется для того же объекта. Это позволяет взять готовую формулу и изменить только итог.</p>",
   "lines": [
    "<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Rate</span><span class=\"p\">:</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">cost</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">pages</span><span class=\"p\">):</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">pages</span> <span class=\"o\">*</span> <span class=\"mi\">2</span>",
    "",
    "<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Student</span><span class=\"p\">(</span><span class=\"n\">Rate</span><span class=\"p\">):</span>",
    "    <span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">cost</span><span class=\"p\">(</span><span class=\"bp\">self</span><span class=\"p\">,</span> <span class=\"n\">pages</span><span class=\"p\">):</span>",
    "        <span class=\"n\">base</span> <span class=\"o\">=</span> <span class=\"nb\">super</span><span class=\"p\">()</span><span class=\"o\">.</span><span class=\"n\">cost</span><span class=\"p\">(</span><span class=\"n\">pages</span><span class=\"p\">)</span>",
    "        <span class=\"k\">return</span> <span class=\"n\">base</span> <span class=\"o\">//</span> <span class=\"mi\">2</span>",
    "",
    "<span class=\"n\">a</span> <span class=\"o\">=</span> <span class=\"n\">Rate</span><span class=\"p\">()</span>",
    "<span class=\"n\">b</span> <span class=\"o\">=</span> <span class=\"n\">Student</span><span class=\"p\">()</span>",
    "<span class=\"n\">x</span> <span class=\"o\">=</span> <span class=\"n\">a</span><span class=\"o\">.</span><span class=\"n\">cost</span><span class=\"p\">(</span><span class=\"mi\">3</span><span class=\"p\">)</span>",
    "<span class=\"n\">y</span> <span class=\"o\">=</span> <span class=\"n\">b</span><span class=\"o\">.</span><span class=\"n\">cost</span><span class=\"p\">(</span><span class=\"mi\">3</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     12,
     "Обычный тариф",
     "У a класс Rate. Передаём три страницы, получаем x = 6."
    ],
    [
     13,
     "Студенческий тариф",
     "У b класс Student. Первым найден метод cost из Student."
    ],
    [
     7,
     "Повторное использование формулы",
     "Вызов через super передаёт три страницы в метод Rate. Переменная self по-прежнему обозначает b."
    ],
    [
     3,
     "Расчёт в Rate",
     "Возвращается 3 × 2 = 6. В методе Student теперь base = 6."
    ],
    [
     8,
     "Применяем скидку",
     "Получили 6 // 2, поэтому y = 3."
    ]
   ],
   "q": "Почему нельзя заменить super().cost(pages) на self.cost(pages)?",
   "a": "Поиск через self снова начнётся с Student и вызовет тот же самый метод. Он будет вызывать себя, пока Python не выдаст RecursionError. А если киоск хранит тариф в поле и просит его посчитать цену, это уже пример композиции.",
   "say": "Student переопределяет стоимость. Через super я получаю базовую цену 6, затем применяю скидку и возвращаю 3. Киоску достаточно уметь вызвать cost у выбранного тарифа.",
   "out": ""
  },
  {
   "title": "Исключения и состояние после ошибки",
   "task": 26,
   "body": "<p>В задачах на сбой найди первую строку, которая не завершилась. Действия до неё уже произошли. Например, если сначала увеличить счётчик, а потом вызвать метод с ошибкой, число само назад не уменьшится.</p><p><code>raise</code> создаёт ситуацию, когда обычное выполнение прерывается. В блоке <code>try</code> Python пропустит оставшиеся строки и начнёт искать подходящий <code>except</code>. Если обработчик не подходит, ошибка передаётся дальше по цепочке вызовов.</p><p><code>else</code> выполняется, если блок try дошёл до конца обычным способом. <code>finally</code> выполняется при выходе и в успешном случае, и при ошибке. Поэтому сообщение об успехе нельзя безусловно помещать в finally.</p>",
   "lines": [
    "<span class=\"k\">def</span><span class=\"w\"> </span><span class=\"nf\">save</span><span class=\"p\">(</span><span class=\"n\">text</span><span class=\"p\">):</span>",
    "    <span class=\"k\">if</span> <span class=\"ow\">not</span> <span class=\"n\">text</span><span class=\"p\">:</span>",
    "        <span class=\"k\">raise</span> <span class=\"ne\">ValueError</span><span class=\"p\">(</span><span class=\"s2\">\"пусто\"</span><span class=\"p\">)</span>",
    "    <span class=\"k\">return</span> <span class=\"nb\">len</span><span class=\"p\">(</span><span class=\"n\">text</span><span class=\"p\">)</span>",
    "",
    "<span class=\"n\">saved</span> <span class=\"o\">=</span> <span class=\"mi\">0</span>",
    "<span class=\"k\">for</span> <span class=\"n\">text</span> <span class=\"ow\">in</span> <span class=\"p\">[</span><span class=\"s2\">\"да\"</span><span class=\"p\">,</span> <span class=\"s2\">\"\"</span><span class=\"p\">]:</span>",
    "    <span class=\"k\">try</span><span class=\"p\">:</span>",
    "        <span class=\"n\">size</span> <span class=\"o\">=</span> <span class=\"n\">save</span><span class=\"p\">(</span><span class=\"n\">text</span><span class=\"p\">)</span>",
    "    <span class=\"k\">except</span> <span class=\"ne\">ValueError</span><span class=\"p\">:</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"ошибка\"</span><span class=\"p\">)</span>",
    "    <span class=\"k\">else</span><span class=\"p\">:</span>",
    "        <span class=\"n\">saved</span> <span class=\"o\">+=</span> <span class=\"mi\">1</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">size</span><span class=\"p\">)</span>",
    "    <span class=\"k\">finally</span><span class=\"p\">:</span>",
    "        <span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"s2\">\"конец\"</span><span class=\"p\">)</span>",
    "<span class=\"nb\">print</span><span class=\"p\">(</span><span class=\"n\">saved</span><span class=\"p\">)</span>"
   ],
   "trace": [
    [
     9,
     "Первая строка",
     "Передали «да». Вызов завершился без ошибки, size = 2."
    ],
    [
     13,
     "Успешная запись",
     "Переходим в else. Счётчик вырос с 0 до 1. Затем программа печатает размер 2."
    ],
    [
     16,
     "Первый выход",
     "Печатается «конец». Начинается следующая итерация."
    ],
    [
     3,
     "Пустой текст",
     "Возникает ValueError. Вызов save не вернул число, новое присваивание size не состоялось."
    ],
    [
     11,
     "Обработчик",
     "Печатается «ошибка». В else мы не попали, saved по-прежнему равен 1."
    ],
    [
     16,
     "Второй выход",
     "Снова печатается «конец». Блок finally выполнен и на этот раз."
    ],
    [
     17,
     "Итог",
     "Последняя строка печатает 1. Полный вывод по порядку — 2, «конец», «ошибка», «конец», 1."
    ]
   ],
   "q": "Что будет, если перенести saved += 1 в начало try перед вызовом save?",
   "a": "Получится 2 вместо 1. При втором вызове прибавление уже произошло, и except его не отменяет. В декораторе действует та же логика — сообщение об успехе печатай после успешного вызова функции.",
   "say": "На пустой строке выполнение оборвалось внутри save. Обработчик перехватил ошибку и пропустил ветку успеха. Поэтому посчиталась только одна запись, а finally выполнился дважды.",
   "out": "2\nконец\nошибка\nконец\n1"
  }
 ]
];
// Номер урока, который открывается из каждого задания.
const related=[
 0,3,0, 2,4,0, 4,4,3, 5,0,1, 3,5,2,
 1,1,3, 1,2,4, 4,2,2, 3,2,5, 0,4,2,
 4,3,3, 2,2,1, 3,0,3, 3,5,2, 3,3,5
];
const readingStyle=`<style>
.reading .choice{display:block;width:100%;margin:0 0 16px}
.reading .choice select{width:100%;font-size:16px;font-weight:500;min-height:48px;text-overflow:ellipsis}
.reading h2{overflow-wrap:anywhere}
.reading .walk{border:1px solid #dfe8df;border-radius:16px;overflow:hidden;background:#f4f8f2;margin:16px 0}
.reading .walk pre{margin:0;border-radius:0;padding:13px 0;max-height:350px;overflow:auto;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:4}
.reading .ln{display:block;padding:1px 12px 1px 48px;position:relative;min-height:1.55em}
.reading .ln:before{content:attr(data-line);text-align:right;width:26px;left:8px;position:absolute;color:#abc2b8;font-size:.88em;line-height:1.8}
.reading .here{box-shadow:inset 4px 0 #f7d081;background:#3c594c}
.reading .here:before{color:#ffe598;font-weight:bold}
.reading .walktools{padding:12px 15px;display:flex;align-items:center;justify-content:space-between;gap:6px;border-bottom:1px solid #dde7db}
.reading .walktools button{background:#fffffc;padding:8px 14px;min-height:40px}
.reading .walktools .primary{background:#245747;color:white}
.reading .explain{min-height:148px;padding:17px}
.reading .explain p{margin:7px 0 0;line-height:1.55}
.reading .explain strong{color:#245747}
.reading .bottom{display:flex;gap:12px;flex-wrap:wrap;justify-content:space-between;margin-top:22px}
.reading .bottom a{flex:auto}
.reading .good{margin-top:18px}
.reading .good p{margin-bottom:0}
.reading .signpost{letter-spacing:.04em;font-weight:650;font-size:13px;color:#396552;margin-bottom:12px}
.reading .out{padding:14px 18px;font-size:15px;white-space:pre-wrap}
@media(max-width:620px){
 .reading .ln{padding-left:34px;padding-right:6px}
 .reading .ln:before{width:18px;left:5px}
 .reading .walktools{padding:10px 8px}
 .reading .walktools button{padding:8px 11px;font-size:14px}
 .reading .explain{padding:14px;min-height:176px}
 .reading .walk pre{font-size:13px;max-height:32vh}
 .reading .choice select{padding:10px 8px}
 .reading .bottom a{flex-basis:100%}
}
</style>`;
function theory(i,k=0){
 const group=lessons[i];
 if(!Number.isInteger(k)||k<0||k>=group.length)k=0;
 const u=group[k], route='theory/'+i+'/';
 frame(2,`${readingStyle}<div class="narrow reading">
 <div class="row"><h1>Теория</h1><small>Урок ${k+1} из ${group.length}</small></div>
 ${tabs('theory',i)}
 <label class="choice"><select aria-label="Выбрать урок" onchange="go('${route}'+this.value)">
 ${group.map((v,n)=>`<option value="${n}" ${k===n?'selected':''}>${n+1}. ${v.title}</option>`).join('')}</select></label>
 <article class="box">
 <h2>${u.title}</h2>${u.body}
 <h3 class="section">Пройди код по шагам</h3>
 <p class="sub">Сначала попробуй предсказать результат. Нажимай «Дальше» и следи за выделенной строкой.</p>
 <div class="walk"><pre id="program" aria-label="Пример на Python">${u.lines.map((line,n)=>`<span class="ln" data-line="${n+1}">${line||' '}</span>`).join('')}</pre>
 <div class="walktools"><button id="prevStep" type="button">Назад</button><small id="stepNo"></small><button id="nextStep" class="primary" type="button">Дальше</button></div>
 <div class="explain" aria-live="polite" id="explain"></div></div>
 <details><summary>Что появится на экране?</summary>${u.out?`<pre class="out">${u.out}</pre>`:'<p>На экране ничего не появится. В этом примере нет вызова <code>print</code>. Значения сохранились в переменных.</p>'}</details>
 <h3 class="section">Проверь себя</h3><p>${u.q}</p>
 <details class="solution"><summary>Проверить ответ</summary><p>${u.a}</p></details>
 <div class="good"><b>Как сказать на зачёте</b><p>${u.say}</p></div>
 </article>
 <div class="bottom">${link('task/'+u.task,'Билет '+(Math.floor(u.task/3)+1)+' · задание '+(i+1))}${k<5?link(route+(k+1),'Следующий урок '+svg('arrow'),'primary'):link('quiz/'+i,'Мини-тест по теме '+svg('arrow'),'primary')}</div>
 <div class="row spaced">${k?link(route+(k-1),svg('back')+'Предыдущий урок','text'):link('tickets/'+i,'Задачи по теме','text')}${k<5?link('quiz/'+i,'Мини-тест','text'):link('tickets/'+i,'Задачи по теме','text')}</div></div>`);
 const lines=document.querySelectorAll('#program .ln'),pre=$('#program'),prev=$('#prevStep'),next=$('#nextStep');
 let current=0;
 function step(n){
  current=n;
  const [line,title,info]=u.trace[n];
  lines.forEach((node,j)=>node.classList.toggle('here',j+1===line));
  $('#stepNo').textContent='Шаг '+(n+1)+' из '+u.trace.length;
  $('#explain').innerHTML=`<strong>Строка ${line} · ${title}</strong><p>${info}</p>`;
  prev.disabled=n===0;
  next.textContent=n===u.trace.length-1?'Сначала':'Дальше';
  const active=lines[line-1];
  if(active&&pre.clientHeight){
   const delta=active.getBoundingClientRect().top-pre.getBoundingClientRect().top;
   if(delta<10||delta+active.offsetHeight>pre.clientHeight-10)pre.scrollTop+=delta-(pre.clientHeight-active.offsetHeight)/2;
  }
 }
 prev.onclick=()=>step(Math.max(0,current-1));
 next.onclick=()=>step((current+1)%u.trace.length);
 step(0);
}

function quiz(t,i=0,choice=-1){
 const j=t*5+i,[q,c,a,b,d,e]=Q[j], order=[[1,0,2],[2,1,0],[0,2,1],[1,2,0],[2,0,1]][(j*3+t)%5];
 if(choice>=0){S['q'+j]=choice===0;save()}
 frame(3,`<div class="narrow"><div class="row"><h1>Мини-тест</h1><small>Верно ${Q.filter((_,k)=>S['q'+k]).length} из 15</small></div>
 ${tabs('quiz',t)}<div class="box"><div class="eyebrow">Вопрос ${i+1} из 5</div>${bar(i+(choice>=0?1:0),5)}
 <h2 class="spaced">${q}</h2>${c}
 ${order.map((k,x)=>`<button class="opt ${choice<0?'':k===0?'good':k===choice?'bad':''}" ${choice<0?'':'disabled'} onclick="quiz(${t},${i},${k})"><span>${choice>=0&&k===0?'✓':choice===k?'×':'АБВ'[x]}</span>${[a,b,d][k]}</button>`).join('')}
 ${choice>=0?`<div role="status" class="${choice?'bad':'good'}"><b>${choice?'Есть ошибка':'Верно'}</b><p>${e}</p></div><div class="row">${link('theory/'+t,'К теории')}${btn(i===4?'summaryQ('+t+')':'quiz('+t+','+(i+1)+')',(i===4?'Итоги темы':'Дальше')+svg('arrow'),'primary')}</div>`:''}</div></div>`,choice<0);
 
}
function summaryQ(t){
 const count=range(5).filter(i=>S['q'+(5*t+i)]).length;
 frame(3,`<div class="narrow"><h1>${topics[t]}</h1><div class="box"><h2>Верно ${count} из 5</h2>${bar(count,5)}
 ${range(5).map(i=>`<div class="row line"><span>${S['q'+(5*t+i)]?'✓':'×'} ${Q[5*t+i][0]}</span>${btn('quiz('+t+','+i+')','Повторить','text')}</div>`).join('')}</div>
 <div class="row spaced">${link('tickets/'+t,'Практика по теме')}${link(t===2?'exam':'quiz/'+(t+1),(t===2?'К зачёту':'Следующая тема')+svg('arrow'),'primary')}</div></div>`)
}
function exam(){
 if(S.exam)return S.exam.end?review():run(S.exam.i);
 const options={any:'Случайный из всех 15',course:'Случайный из курса · 1–10',extra:'Случайный из дополнительных · 11–15'};
 tickets.forEach(t=>options['n'+t]='Билет '+(t+1)+(t>=10?' · доп.':''));
 frame(4,`<div class="narrow"><h1>Пробный зачёт</h1><div class="box">
 <h2>15 минут на 3 задания</h2><ol>
 <li>Выбери билет и нажми «Начать зачёт». С этого момента время идёт даже при закрытой вкладке.</li>
 <li>Проговори ответы в любом порядке. В каждом задании есть черновик. Переключайся между темами, записи сохранятся.</li>
 <li>В конце откроются разборы. Отметь, какие шаги получилось объяснить. Тренажёр подсчитает баллы.</li></ol>
 <div class="row spaced">${select('variant',options,'any','Билет')}${btn('startExam()','Начать зачёт '+svg('arrow'),'primary')}</div></div>${rules}</div>`);
}
function startExam(){
 const v=$('#variant').value;
 const t=v==='course'?random(tickets.slice(0,10)):v==='extra'?random(tickets.slice(10)):v==='any'?random(tickets):+v.slice(1);
 S.exam={t,time:Date.now()+900000,i:0,a:[0,0,0],b:[false,false,false,false,false]};
 range(3).forEach(i=>(delete S['e'+i],delete S['examgrade'+i]));save();run(0);
}
function run(i){
 if(!live())return exam();
 const r=S.exam;r.i=i;save();
 frame(4,`<div class="narrow"><div class="row timebar"><h1 style="font-size:26px">Билет ${num(r.t+1)}</h1><span class="timer" role="timer"></span></div>
 <div class="tabs">${topics.map((x,k)=>btn('run('+k+')',x,k===i?'active':'')).join('')}</div>
 ${body(r.t*3+i)}<div class="row spaced">${btn('finish()','Завершить зачёт')}${btn('run('+((i+1)%3)+')',(i===2?'К первому заданию':'Дальше')+svg('arrow'),'primary')}</div></div>`);
 draft('e'+i);tick();
}
function tick(){
 if(!live())return;
 const n=Math.max(0,Math.ceil((S.exam.time-Date.now())/1000));
 if(!n){endExam();return}
 const clock=$('.timer');
 if(clock){clock.textContent=num(Math.floor(n/60))+':'+num(n%60);if(n<=60)clock.style.color='#ae3434'}
}
function finish(){ask('Завершить зачёт?','Таймер остановится. Записи сохранятся, и ты сможешь сверить их с разборами.','Завершить',endExam)}
function endExam(){
 if(dialog.open)dialog.close();
 S.exam.end=true;save();review()
}
function gradeBox(j,key){
 const answers=S[key]||[];
 return `<section class="rubric"><h3>Что удалось объяснить?</h3>
 <p class="sub">Сравни с тем, что сказал до разбора. «Да» — объяснил ход решения (1 балл). «Частично» — назвал ответ, но пропустил часть объяснения (0,5). «Нет» — пропустил пункт или ошибся (0).</p>
 ${criteria[j].map((x,k)=>`<label class="criterion"><span>${x}</span><select data-rank="${k}" onchange="rate('${key}',${j},${k},this.value)">
 ${['Выбери','Нет','Частично','Да'].map((v,n)=>`<option value="${n-1}" ${(answers[k]??-1)===n-1?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}
 <div class="points" aria-live="polite" id="points"></div>
 <small>Это тренировочная шкала. На зачёте преподаватель оценивает задание целиком.</small></section>`
}
function estimate(j,key){
 const items=criteria[j].map((_,k)=>S[key]?.[k]??-1);
 return {full:items.includes(2),n:items.filter(x=>x>=0).length,sum:items.reduce((a,b)=>a+Math.max(0,b)/2,0),max:items.length};
}
const fmt=x=>String(x).replace('.',',');
function rate(key,j,k,value){
 if(k!=null){S[key]??=[];S[key][k]=Number(value);save()}
 const a=estimate(j,key);
 $('#points').textContent=a.n<a.max?'Заполнено '+a.n+' из '+a.max:fmt(a.sum)+' из '+a.max+(a.full?' · Основная идея объяснена':' · Попробуй полностью объяснить хотя бы одну идею');
 if($('#advance'))$('#advance').disabled=a.n!==a.max;
}
function review(i=S.exam.step??0){
 const r=S.exam;
 r.step=i;save();
 if(i===3)return results();
 const j=r.t*3+i,key='examgrade'+i;
 frame(4,`<div class="narrow"><a class="back" href="#home">${svg('back')}Главная</a>
 <div class="row"><h1>Проверка ответа</h1><span class="chip pale">Шаг ${i+1} из 3</span></div>
 <article class="box spaced"><div class="eyebrow">Билет ${r.t+1} · ${topics[i]}</div><h2>${D[j][0]}</h2>
 <details><summary>Посмотреть условие</summary>${D[j][1]}</details>
 ${S['e'+i]?'<b>Мой ответ</b><p class="written" id="written"></p>':''}
 <details class="solution"><summary>Разбор по шагам</summary>${D[j][5]}</details>
 ${gradeBox(j,key)}</article>
 <div class="row">${i?btn('review('+(i-1)+')','Назад','text'):''}<button class="primary" id="advance" onclick="review(${i+1})">${i===2?'Узнать результат':'Следующая тема'} ${svg('arrow')}</button></div></div>`);
 if($('#written'))$('#written').textContent=S['e'+i];
 rate(key,j);
}
function results(){
 const r=S.exam, scores=topics.map((_,i)=>estimate(r.t*3+i,'examgrade'+i));
 if(scores.some(a=>a.n<a.max))return review(scores.findIndex(a=>a.n<a.max));
 const n=scores.reduce((a,b)=>a+b.sum,0), missing=topics.filter((_,i)=>!scores[i].full);
 const passed=n>=3.5&&!missing.length;
 frame(4,`<div class="narrow"><h1>Итог попытки</h1><section class="box spaced">
 <div class="eyebrow">Билет ${r.t+1} · самооценка</div><h2>${fmt(n)} из 8 · ${passed?'Зачёт':'Пока не зачёт'}</h2>
 <p>${n<3.5?'До порога не хватает '+fmt(3.5-n)+' балла. ':''}${missing.length?'Объясни хотя бы одну идею полностью в каждой из тем — '+missing.join(', ')+'.':n<3.5?'Вернись к пропущенным шагам.':n===8?'Все основные пункты разобраны.':'Порог пройден по тренировочной шкале. Если пропущена часть основного, преподаватель может ограничить оценку пятью баллами.'}</p>
 ${scores.map((a,i)=>`<button class="reviewline" onclick="review(${i})"><span>${topics[i]}</span><b>${fmt(a.sum)} / ${a.max}</b>${svg('right')}</button>`).join('')}
 ${n===8?`<h3 class="section">Дополнительные баллы</h3>${[3,4].map((k,l)=>`<label><input type="checkbox" ${r.b[k]?'checked':''} onchange="S.exam.b[${k}]=this.checked;bonus()">${l?'Предложил проверку и назвал ожидаемый результат':'Объяснил, почему решение выполняет требование'}</label>`).join('')}<b id="bonus"></b>`:''}
 </section>${rules}<div class="row spaced">${link('tickets','К билетам','text')}${btn('newExam()','Новая попытка','primary')}</div></div>`);
 if(n===8)bonus();
}
function bonus(){save();$('#bonus').textContent='Ориентировочная оценка — '+(8+Number(S.exam.b[3])+Number(S.exam.b[4]))+' из 10'}

function newExam(){ask('Начать заново?','Текущая самооценка и черновики зачёта удалятся. Прогресс практики и мини-тестов сохранится.','Выбрать билет',()=>{delete S.exam;range(3).forEach(i=>(delete S['e'+i],delete S['examgrade'+i]));save();exam()})}
function render(){
 if(dialog.open)dialog.close();
 const [route,param]=hash().split('/');
 if(live()&&route!=='exam'){location.replace('#exam');return}
 const i=Number(param)||0;
 if(route==='tickets')return catalogue(['0','1','2','repeat'].includes(param)?param:null);
 if(route==='task'&&all.includes(i)){if(!hash().startsWith('task/'))return home();return task(i)}
 if(route==='quiz')return quiz(topics[i]?i:0);
 if(route==='theory')return theory(topics[i]?i:0,Number(hash().split('/')[2])||0);
 if(route==='exam')return exam();
 home();
}
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{
 if(e.key!==storageKey)return;
 const wasLive=live();
 S=JSON.parse(e.newValue||'{}');
 if(document.activeElement?.tagName!=='TEXTAREA'||(wasLive&&!live()))render();
});
setInterval(tick,500);
save();render();
