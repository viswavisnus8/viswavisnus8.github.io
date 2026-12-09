(() => {
  'use strict';
  const items = {
    career:['CAREER / TOOLKIT','Get Hired\nwith AI.','A clearer plan for your next application.',12,'books/get-hired-with-ai-2027.html','books/get-hired-with-ai-2027.pdf'],
    ai:['AI / EVERYDAY WORK','AI Productivity\nPlaybook','Six practical workflows to try with your own tasks.',7,'books/ai-productivity-playbook.html','books/ai-productivity-playbook.pdf'],
    interview:['INTERVIEWS / PRACTICE','Interview\nConfidence','Turn your experience into answers you can explain.',6,'books/interview-confidence-guide.html','books/interview-success-guide.pdf'],
    german:['GERMAN / A1–B1','German Weekly\nPractice Planner','A weekly routine and space for your own progress.',2,'learngerman/#study-plan','books/german-weekly-practice-planner.pdf']
  };
  const buttons=[...document.querySelectorAll('[data-feature]')];
  const $=id=>document.getElementById(id);
  for(const button of buttons) button.addEventListener('click',()=>{
    const item=items[button.dataset.feature];if(!item)return;
    for(const other of buttons)other.setAttribute('aria-pressed',String(other===button));
    $('spotlight-category').textContent=item[0];
    $('spotlight-title').textContent=item[1];
    $('spotlight-subtitle').textContent=item[2];
    $('spotlight-pages').textContent=item[3]+' PAGES · FREE PDF';
    $('spotlight-count').textContent=String(buttons.indexOf(button)+1).padStart(2,'0')+' / 04';
    $('spotlight-read').href=item[4];$('spotlight-download').href=item[5];
    $('spotlight-book').dataset.theme=button.dataset.feature;
    $('spotlight-status').textContent='Previewing '+item[1].replace('\n',' ')+' '+item[3]+' pages.';
  });
})();
