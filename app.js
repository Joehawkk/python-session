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
 const intro=live()?'Время идёт, ответы сохранены. Вернись к своему билету.':n===45?'Проверь, сможешь ли ты объяснить три решения за 15 минут.':next!=null?'Билет '+(1+Math.floor(next/3))+' · '+D[next][0]:'Начни с короткой теории, проверь себя в мини-тесте и попробуй объяснить решение вслух.';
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
 <div class="row"><h1>Билет ${num(t+1)}</h1>${link('theory/'+j%3,svg('book')+'Теория','text')}</div>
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
function theory(i){
 const [week,title,a,b,c,say,j]=notes[i];
 frame(2,`<div class="narrow"><h1>Теория</h1>${tabs('theory',i)}
 <article class="box"><div class="eyebrow">Неделя ${week}</div><h2>${title}</h2>
 <p>${a}</p><p>${b}</p><p>${c}</p>
 <h3 class="section">Попробуй объяснить вслух</h3>${Q[j][0]}${Q[j][1]}
 <details class="solution"><summary>Сравнить с примером ответа</summary>${say}</details></article>
 <details><summary>Что делать, если возникло исключение?</summary>
 <p>Найди строку, на которой программа прервалась. Остальные строки внутри <code>try</code> пропускаются. Если есть подходящий <code>except</code>, управление переходит к нему.</p>
 <p>Блок <code>else</code> выполнится, если блок try дошёл до конца без ошибки. Блок <code>finally</code> выполнится и при ошибке, и при обычном выходе.</p>
 <p>Уже сделанные изменения сохраняются. Например, если нужно посчитать успешные записи, увеличивай счётчик после сохранения.</p></details>
 <div class="row spaced">${link('tickets/'+i,'К задачам')}${link('quiz/'+i,'Мини-тест по теме '+svg('arrow'),'primary')}</div></div>`)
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
 if(route==='theory')return theory(topics[i]?i:0);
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
