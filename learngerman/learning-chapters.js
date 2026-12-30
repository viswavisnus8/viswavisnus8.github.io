const {skills, titles, skillMap, chapters} = window.germanLearning;
const params = new URLSearchParams(location.search);
const levels = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
const level = levels.includes(params.get('level')) ? params.get('level') : 'a1';
const requestedSkill = (params.get('skill') || '').replace('ö','oe');
const skill = Object.hasOwn(skills, requestedSkill) ? requestedSkill : 'sprechen';
const [skillName, instruction] = skills[skill];
const key = level + '-' + skill;
const byId = id => document.getElementById(id);
const levelLink = byId('level-link');
levelLink.href = '/learngerman/level.html?level=' + level;
levelLink.textContent = level.toUpperCase();
byId('title').textContent = level.toUpperCase() + ' · ' + skillName;
const button = byId('continue');
function createCard(url, title, label, description) {
  const card = document.createElement('a');
  card.className = 'card';
  card.href = url;
  for (const [tag, value] of [['small', label], ['strong', title], ['span', description]]) {
    const element = document.createElement(tag);
    element.textContent = value;
    card.append(element);
  }
  return card;
}
function saved(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function showLessons() {
  let passed = {};
  try { passed = JSON.parse(saved('viswavisnus-learngerman-a1-progress-v1', '{}')) || {}; } catch {}
  const lessons = skillMap[skill];
  const lessonUrl = id => '/learngerman/lesson.html?skill=' + skill + '#lesson-' + id;
  const done = lessons.filter(id => passed[id]).length;
  byId('progress').textContent = done + ' of ' + lessons.length + ' selected course lessons passed';
  byId('lessons-block').hidden = false;
  byId('lessons').append(...lessons.map(id => createCard(lessonUrl(id), titles[id - 1],
    'Lesson ' + id + (passed[id] ? ' · Quiz passed' : ''), instruction + ' →')));
  button.href = lessonUrl(lessons.find(id => !passed[id]) || lessons[0]);
  button.textContent = 'Continue A1 lessons →';
}
if (chapters[key]) {
  const practiceUrl = '/learngerman/practice.html#';
  byId('intro').textContent = instruction + '. Choose an activity below.';
  byId('practice-block').hidden = false;
  byId('all-practice').href = practiceUrl + key;
  byId('chapters').append(...chapters[key].map((chapter, index) =>
    createCard(practiceUrl + chapter.id, chapter.title, 'Chapter ' + (index + 1), instruction + ' →')));
  const last = saved('learn-german-last-' + key, '');
  const resume = chapters[key].find(chapter => chapter.id === last);
  button.href = practiceUrl + (resume || chapters[key][0]).id;
  button.textContent = resume ? 'Continue practice →' : 'Start first chapter →';
  if (level === 'a1') showLessons();
} else {
  byId('intro').textContent = 'Coming Soon';
  button.href = '/learngerman/level.html?level=b1';
  button.textContent = 'Start with B1 →';
}
