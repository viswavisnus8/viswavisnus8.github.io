(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const levelButtons = [...document.querySelectorAll('[data-practice-level]')];
  const skillLinks = [...document.querySelectorAll('[data-practice-skill]')];
  if (!levelButtons.length) return;
  const descriptions = {
    a1: 'A1 · Build short sentences and understand key everyday details.',
    a2: 'A2 · Connect everyday ideas, explain a reason and make a simple plan.',
    b1: 'B1 · Explain your view, weigh alternatives and respond to another person.'
  };
  const challenges = window.LEARNGERMAN_CHALLENGES || {
    a1: [
      ['Wie sagt man „I live in Berlin“?', ['Ich wohne in Berlin.', 'Ich wohnen in Berlin.', 'Ich wohnt in Berlin.'], 0, 'After ich, use wohne: Ich wohne in Berlin.'],
      ['Der Film beginnt um halb acht. Wann beginnt er?', ['7:30', '8:30', '8:00'], 0, 'Halb acht means halfway to eight: 7:30.'],
      ['Welches Wort passt? „___ heißt du?“', ['Wo', 'Wie', 'Was'], 1, 'Wie heißt du? asks someone’s name.']
    ],
    a2: [
      ['Welche Antwort nennt einen Grund?', ['Ich komme, aber ich bin müde.', 'Ich komme später, weil mein Bus Verspätung hat.', 'Ich komme um acht Uhr.'], 1, 'Weil introduces the reason. The verb hat comes at the end.'],
      ['„Bei Regen treffen wir uns drinnen.“ Was bedeutet das?', ['Wenn es regnet, treffen wir uns im Haus.', 'Das Treffen fällt bei Regen aus.', 'Wir treffen uns nur bei Sonne.'], 0, 'Bei Regen means if it rains; drinnen means indoors.'],
      ['Welche Bitte ist höflich?', ['Gib sofort!', 'Könnten Sie das bitte wiederholen?', 'Du wiederholen!'], 1, 'Könnten Sie … bitte? is a polite way to make a request.']
    ],
    b1: [
      ['Welche Antwort reagiert konstruktiv auf einen Vorschlag?', ['Das ist eben so.', 'Dein Vorschlag ist gut. Allerdings sollten wir die Kosten bedenken.', 'Es gibt keinen Vorschlag.'], 1, 'The answer acknowledges the idea and introduces a relevant concern with allerdings.'],
      ['„Obwohl es regnet, findet das Fest statt.“ Was ist richtig?', ['Das Fest wurde abgesagt.', 'Das Fest findet trotz des Regens statt.', 'Es regnet erst nach dem Fest.'], 1, 'Obwohl signals a contrast: the rain does not stop the event.'],
      ['Welche Formulierung nennt einen Zweck?', ['Wir treffen uns früher, damit wir genug Zeit haben.', 'Wir trafen uns gestern.', 'Wir haben uns zufällig getroffen.'], 0, 'Damit introduces the purpose: having enough time.']
    ]
  };
  let level = 'a1', question = 0;
  const topicSelect = $('challenge-topic');
  const levelSelect = $('challenge-level-select');
  function pool() {
    const filtered=challenges[level].filter(item => topicSelect.value==='all' || (item[4] || 'grammar')===topicSelect.value);
    return filtered.length ? filtered : challenges[level];
  }
  try { question = Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',day:'numeric'}).format(new Date())) % pool().length; } catch (_) { /* First challenge remains available. */ }
  function drawChallenge() {
    const items=pool(); question=((question%items.length)+items.length)%items.length;
    const item = items[question];
    $('challenge-counter').textContent='Question '+(question+1)+' of '+items.length;
    $('previous-challenge').disabled=question===0;
    $('next-challenge').textContent=question===items.length-1 ? 'Start again ↻' : 'Next question →';
    $('challenge-level').textContent = level.toUpperCase();
    $('challenge-question').textContent = item[0];
    $('challenge-feedback').textContent = '';
    $('challenge-options').replaceChildren(...item[1].map((text,index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = text;
      button.addEventListener('click', () => {
        for (const child of $('challenge-options').children) child.disabled = true;
        button.dataset.result = index === item[2] ? 'correct' : 'retry';
        $('challenge-options').children[item[2]].dataset.result = 'correct';
        $('challenge-feedback').textContent = (index === item[2] ? 'Richtig! ' : 'Good try. ') + item[3];
      });
      return button;
    }));
  }
  function selectLevel(nextLevel) {
    level = nextLevel; question=0; levelSelect.value=level;
    for (const other of levelButtons) other.setAttribute('aria-pressed',String(other.dataset.practiceLevel === level));
    for (const link of skillLinks) link.href = 'practice.html#' + level + '-' + link.dataset.practiceSkill;
    $('level-description').textContent = descriptions[level];
    drawChallenge();
  }
  for (const button of levelButtons) button.addEventListener('click',()=>selectLevel(button.dataset.practiceLevel));
  levelSelect.addEventListener('change',()=>selectLevel(levelSelect.value));
  topicSelect.addEventListener('change',()=>{question=0;drawChallenge();});
  $('next-challenge').addEventListener('click',()=>{question=(question+1)%pool().length;drawChallenge();});
  $('previous-challenge').addEventListener('click',()=>{question=Math.max(0,question-1);drawChallenge();});
  drawChallenge();
  const browser = $('lesson-browser'), search = $('lesson-search'), show = $('show-lessons');
  function setExpanded(expanded) {
    browser.classList.toggle('is-compact',!expanded);
    show.setAttribute('aria-expanded',String(expanded));
    show.textContent = expanded ? 'Show fewer lessons ↑' : 'Show all 30 A1 lessons ↓';
  }
  show.addEventListener('click',()=>setExpanded(show.getAttribute('aria-expanded') !== 'true'));
  search.addEventListener('input',()=>{setExpanded(Boolean(search.value.trim()));show.hidden=Boolean(search.value.trim());});
  const key='viswavisnus-a1-last-opened-v1'; let last=0;
  try { const saved=Number(localStorage.getItem(key));if(Number.isInteger(saved)&&saved>=0&&saved<30)last=saved; } catch (_) { /* Storage is optional. */ }
  function remember(index) {
    if (!Number.isInteger(index) || index<0 || index>=30) return;
    last=index;
    try { localStorage.setItem(key,String(last)); } catch (_) { /* Lessons work without storage. */ }
    $('continue-a1').textContent='Continue A1 · Lesson '+(last+1)+' →';
  }
  $('continue-a1').textContent=last ? 'Continue A1 · Lesson '+(last+1)+' →' : 'Start A1 lesson 1 →';
  $('continue-a1').addEventListener('click',()=>{
    if(search.value){search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));}
    document.querySelector('#lesson-list [data-lesson="'+last+'"]')?.click();
  });
  $('lesson-list').addEventListener('click',event=>{
    const button=event.target.closest('[data-lesson]');if(button)remember(Number(button.dataset.lesson));
  });
  for(const id of ['start-a1','next-lesson']) $(id).addEventListener('click',()=>{
    const match=$('lesson-label').textContent.match(/LESSON\s+(\d+)/);if(match)remember(Number(match[1])-1);
  });
})();
