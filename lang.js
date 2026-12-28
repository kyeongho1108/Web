/* ==========================================================================
   Korean / English switch, on every page.

   - The English text stays in the HTML. An element with data-ko="some.key"
     shows KO['some.key'] below when the visitor picks Korean.
   - To translate a new text: add data-ko="page.name" to its element and one
     line here. Text without data-ko stays the same in both languages.
     When you change an English text, change its Korean line here too.
   - The choice is remembered in the browser. A link ending in ?lang=ko or
     ?lang=en opens the page in that language.
   - This file is loaded in <head>, so a Korean visitor never sees the page
     flash in English first.
   ========================================================================== */

const KO = {
  // ---------- Every page ----------
  'name': '박경호',
  'nav.works': '작업',
  'nav.info': '소개',
  'nav.close': '닫기',
  'cat.digital': '디지털',
  'cat.physical': '제품',
  'foot': '© 2026 박경호<br>포트폴리오',
  'pager.prev': '&larr; 이전 프로젝트',
  'pager.next': '다음 프로젝트 &rarr;',
  'pager.back-prev': '&larr; 목록으로',
  'pager.back-next': '목록으로 &rarr;',
  'credit.solo': '디자인: 박경호',

  // ---------- Home and Information: introduction ----------
  'intro.1': '박경호는 서울에서 활동하는 디자이너입니다. 제품을 만드는 산업 디자인에서 시작해, 제품을 둘러싼 시스템을 바꾸는 디자인까지 다룹니다.',
  'intro.2': '디자인으로 <span class="highlight">더 나은 미래를 현실적이고 오래가는 방법으로 만드는 일</span>에 관심이 있습니다. 요즘은 스스로 지속되는 디자인, 제품 하나의 수명이 끝나도 일상의 바탕으로 남는 디자인을 고민하고 있습니다.',

  // ---------- Information ----------
  'info.edu': '학력:',
  'info.edu.v': 'KAIST, 2026. 한양대학교, 2024.',
  'info.exp': '경력:',
  'info.exp.v': 'Wonderlab, SpaceTop, 삼성, 안산시의회.',
  'info.resume': '이력서:',
  'info.resume.v': 'PDF 다운로드 (영문) ↓',
  'info.links': '링크:',
  'info.awards': '수상',
  'info.exhibitions': '전시',
  'info.press': '언론',
  'award.dyson': '제임스 다이슨 어워드',
  'award.if': 'iF 디자인 학생 어워드',
  'award.lexus': '렉서스 디자인 어워드',
  'award.ksyda': '코리아+스웨덴 어워드',
  'award.lg': 'LG 로봇 인큐베이션',
  'award.daejeon': '대전 트램 디자인',
  'award.kde': '대한민국디자인전람회',
  'award.kikkerland': '키커랜드 어워드',
  'award.pinup': '핀업 디자인 어워드',
  'award.d2b': 'D2B 디자인페어',
  'award.universal': '유니버설 디자인 어워드',
  'result.bronze': '프로페셔널 브론즈',
  'result.top20': '글로벌 Top 20',
  'result.national': '국내전 우승',
  'result.winner': '수상',
  'result.finalist': '파이널리스트',
  'result.mention': '장려상',
  'exh.design-korea': '디자인코리아',
  'exh.hibiya': '미드타운 히비야',
  'city.dubai': '두바이',
  'city.seoul': '서울',
  'city.milan': '밀라노',
  'city.tokyo': '도쿄',
  'press.korea-times': '코리아타임스',
  'press.dyson': '다이슨 어워드 Top 20',
  'press.ksyda': '코리아+스웨덴',
  'press.lexus-milan': '렉서스 어워드, 밀라노',
  'press.lexus-2023': '렉서스 어워드 2023',
  'press.lexus': '렉서스 디자인 어워드',

  // ---------- Unreleased ----------
  'unreleased.title': '아직 공개 전인 프로젝트입니다.',
  'unreleased.text': '곧 자세한 내용을 올리겠습니다.',
  'unreleased.back': '← 프로젝트 목록으로',

  // ---------- Pomodo ----------
  'pomodo.credit': '리드 디자이너 박경호, FFD Lab',
  'pomodo.desc': 'POMODO는 내가 일하는 방식을 AI가 익혀 가는 뽀모도로 타이머입니다. 처음에는 25분 집중, 5분 휴식으로 시작하고, 쓸수록 내 패턴에 맞게 집중 시간과 쉬는 시간이 달라집니다.',
  'pomodo.moments': '집중이<br>흐트러지는 순간',
  'pomodo.moments.text': '책을 읽거나 공부할 때, 회의가 길어질 때 우리는 시간 가는 줄 모릅니다. 언제 쉬어야 할지 모르면 집중도 오래가지 않습니다.',
  'pomodo.question': '똑같은 시간을 쓰면서도 일과 휴식의 구분 없이 늘 쫓기듯 지내고 있지는 않나요?',
  'pomodo.rhythm': '나만의 리듬',
  'pomodo.rhythm.text': '25분 집중하고 5분 쉬는 뽀모도로 기법이 바탕입니다. 여기에 AI를 더해, 일하는 방식에 따라 매번 시간을 맞춰 줍니다.',
  'pomodo.life': '리듬이 생긴 하루',
  'pomodo.life.text': '책상에서도, 책 읽는 의자에서도 POMODO가 시간을 챙겨 줍니다.',
  'pomodo.form': '형태를 찾는 과정',
  'pomodo.form.text': '정사각형 하나에 원 두 개를 어떻게 담을지, 목업을 수십 개 만들며 찾았습니다. 다이얼의 크기와 겹치는 정도, 깊이를 바꿔 가며 책상에 놓았을 때와 손에 쥐었을 때의 앞모습을 비교했고, 가장 또렷한 구성 하나를 골라 레드와 화이트로 완성했습니다.',
  'pomodo.finish.text': '색과 마감, 다이얼 그래픽을 하나하나 비교하며 POMODO다운 모습을 다듬었습니다.',
  'pomodo.finish.credit': '프로토타입과 최종 제품',
  'pomodo.dk': '디자인코리아 2026, 코엑스 (2026. 11)',
  'pomodo.dk.text': '서울 코엑스에서 열린 디자인코리아에 POMODO를 전시했습니다. 관람객들은 영상을 보고 제품을 가까이에서 살펴봤습니다.',
  'pomodo.bts': '촬영 현장',

  // ---------- Beyond the Glass ----------
  'beyond.credit': '디자인: 박경호 / KAIST Wonderlab',
  'beyond.desc': 'Beyond the Glass는 박물관 유리 진열장 속 유물을 직접 만지듯 살펴볼 수 있는 XR 인터페이스입니다.',
  'beyond.types': '유물을 다루는 세 가지 방식: 맨손, 햅틱 완드, 비디오 시스루.',
  'beyond.head': '머리 움직임에 따라 화면이 반응합니다. 장면 전환이 자연스럽고 깊이감이 살아나 더 몰입하게 됩니다.',
  'beyond.depth': '거리와 위치를 쉽게 알 수 있도록 깊이 단서를 디자인했습니다.',
  'beyond.stamp': '+ 어보 찍어 보기',
  'beyond.kettle': '+ 옛 주전자로 물 따라 보기',
  'beyond.setup': '매립형과 독립형',

  // ---------- Oxynizer ----------
  'oxynizer.credit': '디자인: Jiwon Kim, Jiwon Lee, 박경호, Yeuhyun Jeong, Seungjun Lee / KAIST IDM+',
  'oxynizer.desc': '<span class="highlight">Oxynizer는 전기 없이 쓰는 산소 발생기입니다.</span> 호스를 여러 펌프에 쉽게 연결할 수 있고, 필터에는 지속 가능한 소재를 썼습니다. 가벼운 호흡 곤란부터 만성 호흡기 질환까지, 산소가 필요한 환자에게 폭넓게 쓸 수 있습니다. 관리할 것이 적고 사용법도 간단해, 의료 시설이 부족한 개발도상국에서 환자의 생명을 살릴 수 있습니다.',
  'oxynizer.steps': '4단계: 연결 → 마스크 쓰기 → 펌프 30회 → 10초 리프레시 → 반복',

  // ---------- BubbleTalk ----------
  'bubble.credit': '디자인: 박경호, Heeji Kim',
  'bubble.desc': '말풍선을 손으로 만질 수 있다면 어떨까요? BubbleTalk은 수조 표면에 손을 대면 메시지가 담기는 인터랙티브 미디어입니다.',

  // ---------- Zero Bag ----------
  'zerobag.credit': '디자인: 박경호, Yejin Heo',
  'zerobag.desc': '<span class="highlight">Zero Bag은 해조류 추출물로 만들어 물에 녹는 포장재입니다.</span> 합성 소재를 덜 쓰고, 더 지속 가능한 미래로 나아가기 위해 만들었습니다.',
  'zerobag.steps': '넣고, 녹이고, 깨끗하게',
  'zerobag.material': '소재 실험',

  // ---------- Oy ----------
  'oyster.desc': '<span class="highlight">Oy는 굴 껍데기로 만든 부표입니다.</span> 양식장에서 쓰는 플라스틱 부표를 대신합니다. <span class="highlight">수명이 다하면 바다에 가라앉아 인공 어초가 되고,</span> 쓰레기로 남는 대신 바다 생물의 터전이 됩니다. 독성이 없어 어민에게도 바다에도 이롭습니다.',

  // ---------- Frog stopper ----------
  'frog.desc': '개구리가 새는 물을 막아 주는 한국 전래동화에서 아이디어를 얻었습니다. 옛이야기에 키커랜드 특유의 유쾌함을 더해, 평범한 욕실용품을 이야기가 담긴 물건으로 만들었습니다.',
  'frog.prototype': '3D 프린터로 뽑은 틀에 실리콘을 부어 만든 프로토타입.',

  // ---------- The Bell ----------
  'bell.desc': '이웃과 가깝게 지내는 일이 점점 줄고 있습니다. 아파트든 빌라든, 닫힌 현관문을 보면 마음까지 닫힌 것 같습니다. 현관 앞에 작은 창이 하나 있다면 다시 가까워질 수 있을까요? 초인종이 문뿐 아니라 마음도 열 수 있을까요?',
  'bell.caption': '예전에는 집안을 대표하는 사람의 초상을 걸었습니다.<br>현관에는 우리를 지키고 가려 주는 것을 겁니다.<br>요즘 집 안에는 저마다 좋아하는 것을 겁니다.',

  // ---------- Flow ----------
  'flow.credit': '디자인: 박경호, Wonyeong Lee, Yeeun Han, Sangjun Lee',
  'flow.desc': 'Flow는 대전시 공공디자인 공모전에 낸 트램 정류장 디자인입니다. 시민과 도시의 자연을 잇는 새로운 흐름을 정류장에 담았습니다. 모듈 방식이라 세 가지 유형을 골라 조합할 수 있어, 도시 곳곳의 환경에 맞게 설치할 수 있습니다.',

  // ---------- Public Banner Design Guide ----------
  'banner.name': '공공 현수막 디자인 가이드',
  'banner.title': '공공 현수막 디자인 가이드 (2023)',
  'banner.credit': '디자인: Minji Kang, 박경호, Jongha Kim, Kwonho Kim',
  'banner.desc': '한양대학교와 안산시가 함께한 산학협력 프로젝트로, 안산시 공공 현수막의 디자인 가이드라인을 만들었습니다. 기존 현수막 120여 개를 유형별로 나눠 분석하고, 생성형 AI로 디자인 소스를 만들었습니다. 그 결과로 만든 현수막 템플릿을 안산시에 배포하고, 전 과정을 아카이브 북 한 권에 담았습니다.',

  // ---------- The Fold ----------
  'fold.desc': '<span class="highlight">가방 속 서류처럼 가볍게.</span> The Fold는 평소에는 납작하게 펴 두는 버티컬 마우스입니다. 노트북 가방에 종이 한 장처럼 쏙 들어갑니다. 쓸 때는 가운데를 접어 세우면, 악수하듯 편한 자세로 쥘 수 있습니다.',
  'fold.problem': '문제',
  'fold.problem.sub': '코로나19',
  'fold.problem.text': '2023년, 디지털 기기를 많이 쓰면서 손목터널증후군 같은 질환이 크게 늘었습니다. 코로나19로 재택근무와 온라인 수업이 많아져 컴퓨터 앞에 오래 앉아 있게 됐고, 손목과 손을 다치거나 아파하는 사람도 많아졌습니다.',
  'fold.size': '너무 큰 부피',
  'fold.size.text': '버티컬 마우스는 부피가 커서 노트북과 함께 들고 다니기 불편합니다. 파우치나 가방에 넣으면 불룩 튀어나오고 망가지기도 쉽습니다.',
  'fold.weight': '무게',
  'fold.weight.text': '손목을 위해 만든 버티컬 마우스는 대개 일반 마우스보다 무겁습니다. 들고 다니기 번거롭고, 오래 쓰면 손이 피로합니다.',
  'fold.opportunity': '디자인 방향',
  'fold.key.light': '가벼움',
  'fold.key.grip': '그립감',
  'fold.key.portable': '휴대성',
  'fold.key.soft': '부드러움',
  'fold.need.1': '넣어 두기 쉽게',
  'fold.need.2': '쥐기 편하게',
  'fold.need.3': '기존 버티컬 마우스보다 가볍게',
  'fold.need.4': '촉감이 너무 딱딱하지 않게',
  'fold.solution': '해결책',
  'fold.solution.text': '가방에 넣을 때는 납작하게 펴고, 쓸 때는 접어서 세우는 버티컬 마우스, The Fold.',
  'fold.process': '과정',
  'fold.process.sub': '마우스 기능, 패키지, 프로토타입',
  'fold.step.1': '접히는 마우스',
  'fold.step.2': '제품 설명서',
  'fold.step.3': '패키징',
  'fold.step.4': '프로토타이핑',
  'fold.label.fold': '접히는 구조',
  'fold.label.vibration': '클릭 촉감을 만드는 진동 모듈',
  'fold.label.power': '클릭용 진동 모듈과 전원 제어부',
  'fold.vertical': '세워지는 구조',
  'fold.vertical.text': '접으면 57°로 세워집니다. 손이 가장 편한 악수 자세 그대로 자연스럽게 쥘 수 있습니다.',
  'fold.angle': '각도 조절',
  'fold.angle.text': '가운데를 접는 정도에 따라 23°에서 57°까지 조절됩니다.',
  'fold.materials': '0.5mm 아크릴, TPU 소재, 광학 센서, 리튬 배터리',
  'fold.clicks': '진동으로 느끼는 클릭',
  'fold.click.left': '왼쪽 클릭',
  'fold.click.right': '오른쪽 클릭',
  'fold.click.wheel': '마우스 휠',
  'fold.final': '가방 속 서류처럼',
};

(function(){
  const KEY = 'lang';
  const root = document.documentElement;
  const valid = l => l === 'ko' || l === 'en';
  const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = l => { try { localStorage.setItem(KEY, l); } catch (e) {} };

  const asked = new URLSearchParams(location.search).get('lang');
  let lang = valid(asked) ? asked : valid(saved()) ? saved() : 'en';
  if (valid(asked)) save(lang);

  const english = new WeakMap();   // each element's original English
  let ready = false;

  // Times New Roman has no Korean letters: pair it with a Korean serif.
  function loadKoreanSerif(){
    if (document.getElementById('ko-serif')) return;
    const link = document.createElement('link');
    link.id = 'ko-serif';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400&display=swap';
    document.head.append(link);
  }

  function apply(){
    root.lang = lang;
    if (lang === 'ko') loadKoreanSerif();
    if (!ready) return;
    document.querySelectorAll('[data-ko]').forEach(el => {
      if (!english.has(el)) english.set(el, el.innerHTML);
      const ko = KO[el.dataset.ko];
      const html = lang === 'ko' && ko ? ko : english.get(el);
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    document.querySelectorAll('.lang button').forEach(b =>
      b.setAttribute('aria-pressed', String(b.lang === lang)));
  }

  function choose(next){
    lang = next;
    save(lang);
    // A leftover ?lang= would undo the choice on reload.
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      history.replaceState(history.state, '', url);
    }
    apply();
  }

  function addSwitch(){
    const nav = document.querySelector('.sidebar nav');
    if (!nav) return;
    const box = document.createElement('div');
    box.className = 'lang';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language / 언어');
    box.innerHTML =
      '<button type="button" lang="en" aria-label="English">EN</button>' +
      '<button type="button" lang="ko" aria-label="한국어">KR</button>';
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b) choose(b.lang);
    });
    nav.after(box);
  }

  if (lang === 'ko') root.classList.add('lang-wait');   // hidden until translated
  apply();

  document.addEventListener('DOMContentLoaded', () => {
    ready = true;
    addSwitch();
    apply();
    root.classList.remove('lang-wait');
  });

  // Back / Forward can restore a page from before the switch was used.
  addEventListener('pageshow', e => {
    if (e.persisted && valid(saved()) && saved() !== lang) { lang = saved(); apply(); }
  });
})();
