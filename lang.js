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
  'intro.1': '박경호는 서울을 기반으로 활동하는 디자이너로, 전통적인 산업 디자인부터 시스템 차원의 디자인 혁신까지 폭넓게 작업합니다.',
  'intro.2': '그의 작업은 디자인이 <span class="highlight">실용적이고 지속 가능한 방식으로 더 나은 미래에 기여하는</span> 방법을 탐구합니다. 지금의 관심은 스스로 지속될 수 있는 디자인, 하나의 제품 수명을 넘어 일상의 토대가 되는 디자인에 있습니다.',

  // ---------- Information ----------
  'info.edu': '학력:',
  'info.edu.v': 'KAIST, 2026. 한양대학교, 2024.',
  'info.exp': '경력:',
  'info.exp.v': 'Wonderlab, SpaceTop, 삼성, 안산시의회.',
  'info.resume': '이력서:',
  'info.resume.v': 'PDF 다운로드 (영문) ↓',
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
  'unreleased.title': '아직 공개되지 않은 프로젝트입니다.',
  'unreleased.text': '곧 더 많은 내용을 공개할 예정입니다.',
  'unreleased.back': '← 프로젝트 목록으로',

  // ---------- Pomodo ----------
  'pomodo.credit': '리드 디자이너 박경호, FFD Lab',
  'pomodo.desc': 'POMODO는 AI로 사용자의 작업 방식을 배우는 뽀모도로 타이머입니다. 25분 집중, 5분 휴식이라는 전통적인 주기에서 시작해, 개인의 패턴에 맞춰 집중 시간과 휴식 시간을 조금씩 조정합니다.',
  'pomodo.moments': '집중이 흐트러지는<br>일상의 순간',
  'pomodo.moments.text': '책을 읽을 때도, 공부할 때도, 긴 회의 중에도 우리는 시간을 잊곤 합니다. 언제 쉬어야 할지 모르면 집중을 이어가기도 어렵습니다.',
  'pomodo.question': '같은 시간을 보내면서도, 우리는 일과 휴식의 경계 없이 계속 쫓기고 있는 것은 아닐까요?',
  'pomodo.rhythm': '나만의 리듬',
  'pomodo.rhythm.text': 'POMODO는 뽀모도로 기법에서 출발합니다. 25분 집중, 5분 휴식. 여기에 AI를 더해 세션마다 사용자의 작업 방식에 맞게 길이를 조정합니다.',
  'pomodo.life': '리듬이 있는 생활',
  'pomodo.life.text': '책상에서 독서 의자까지, POMODO가 시간을 지켜 줍니다.',
  'pomodo.form': '형태 찾기',
  'pomodo.form.text': '하나의 정사각형 안에 두 개의 원이 어떻게 놓일 수 있을지, 수십 개의 목업을 만들어 실험했습니다. 다이얼의 크기와 겹침, 깊이를 바꿔 가며 책상 위와 손안에서 정면이 어떻게 읽히는지 비교했고, 레드와 화이트로 이루어진 하나의 명확한 구성으로 좁혀 갔습니다.',
  'pomodo.finish.text': 'POMODO의 성격을 완성하기 위해 색, 마감, 다이얼 그래픽을 하나씩 비교했습니다.',
  'pomodo.finish.credit': '프로토타입과 최종 제품 이미지',
  'pomodo.dk': '디자인코리아 2026, 코엑스 (2026. 11)',
  'pomodo.dk.text': '서울 코엑스에서 열린 디자인코리아에서 관람객들은 소개 영상을 보고 POMODO의 형태를 가까이에서 살펴보았습니다.',
  'pomodo.bts': '비하인드 신',

  // ---------- Beyond the Glass ----------
  'beyond.credit': '디자인: 박경호 / KAIST Wonderlab',
  'beyond.desc': 'Beyond the Glass는 관람객이 유리 진열장 안의 전시물을 탐색하고 직접 상호작용할 수 있게 하는 박물관용 XR 인터페이스입니다.',
  'beyond.types': '박물관 전시물과 상호작용하는 세 가지 인터페이스 (맨손, 햅틱 완드, 비디오 시스루).',
  'beyond.head': '헤드 트래킹 인터랙션으로 전환과 깊이감을 개선해 더 몰입감 있는 공간 경험을 만들었습니다.',
  'beyond.depth': '공간 인식을 돕는 깊이 단서 디자인.',
  'beyond.stamp': '+ 어보(왕실 도장) 찍기.',
  'beyond.kettle': '+ 옛 주전자로 물 따르기.',
  'beyond.setup': '빌트인 & 스탠드얼론',

  // ---------- Oxynizer ----------
  'oxynizer.credit': '디자인: Jiwon Kim, Jiwon Lee, 박경호, Yeuhyun Jeong, Seungjun Lee / KAIST IDM+',
  'oxynizer.desc': '<span class="highlight">Oxynizer는 전기 없이 작동하는 산소 발생기로,</span> 범용 호스 시스템과 지속 가능한 필터 소재를 갖추었습니다. 다양한 펌프에 쉽게 연결되며, 가벼운 호흡 곤란부터 만성 호흡기 질환까지 여러 상태의 환자에게 산소를 공급합니다. 높은 호환성, 적은 유지 관리, 직관적인 사용법 덕분에 의료 인프라가 부족한 개발도상국의 환자들에게 생명을 구하는 도구가 될 수 있습니다.',
  'oxynizer.steps': '4단계: 연결 → 마스크 착용 → 펌프 30회 → 10초 리프레시 → 반복',

  // ---------- BubbleTalk ----------
  'bubble.credit': '디자인: 박경호, Heeji Kim',
  'bubble.desc': '우리의 말풍선이 손에 잡힌다면 어떨까요? BubbleTalk은 수조의 표면을 만져 메시지를 저장할 수 있는 인터랙티브 미디어입니다.',

  // ---------- Zero Bag ----------
  'zerobag.credit': '디자인: 박경호, Yejin Heo',
  'zerobag.desc': '<span class="highlight">Zero Bag은 해조류 추출물로 만든 수용성 포장재로,</span> 합성 소재 사용을 줄여 더 지속 가능한 미래를 지향합니다.',
  'zerobag.steps': '넣고, 풀리고, 깨끗하게',
  'zerobag.material': '소재 실험',

  // ---------- Oy ----------
  'oyster.desc': '<span class="highlight">Oy는 굴 껍데기로 만든 부표로,</span> 플라스틱 양식용 부표를 대체하기 위해 디자인했습니다. <span class="highlight">수명이 다하면 가라앉아 인공 어초가 되어,</span> 쓰레기가 되는 대신 해양 생물 다양성을 돕습니다. 독성이 없는 Oy는 어업과 바다 생태계 모두에 이로운 순환을 만듭니다.',

  // ---------- Frog stopper ----------
  'frog.desc': '개구리가 물이 새는 것을 막아 준다는 한국 전래동화에서 출발한 디자인입니다. 이 이야기를 다시 해석해 키커랜드의 유쾌한 캐릭터와 전통 서사를 하나로 엮고, 평범한 욕실 물건을 이야기가 있는 오브제로 바꾸었습니다.',
  'frog.prototype': '3D 프린팅 몰드로 캐스팅한 실리콘 프로토타입.',

  // ---------- The Bell ----------
  'bell.desc': '한국의 이웃 관계는 점점 옅어지고 있습니다. 아파트에서 빌라까지, 닫힌 현관문은 닫힌 마음처럼 느껴지곤 합니다. 현관 앞의 작은 창 하나가 사람들을 다시 잇는다면 어떨까요? 초인종이 문이 아니라 마음을 여는 방법이 될 수 있을까요?',
  'bell.caption': '예전에는 집을 대표하는 사람의 초상을 걸었습니다.<br>현관에는 우리를 지키고 가려 주는 것들을 겁니다.<br>하지만 요즘 집 안에는 우리가 좋아하는 것을 보여 주는 물건을 걸곤 합니다.',

  // ---------- Flow ----------
  'flow.credit': '디자인: 박경호, Wonyeong Lee, Yeeun Han, Sangjun Lee',
  'flow.desc': 'Flow는 대전시 공공디자인 공모전에 제안한 트램 정류장 디자인입니다. 트램 정류장을 시민과 도시의 자연 풍경을 잇는 새로운 흐름으로 다시 상상했습니다. 모듈형 디자인으로 세 가지 정류장 유형을 만들고, 이를 선택적으로 조합해 다양한 도시 환경에 맞출 수 있습니다.',

  // ---------- Public Banner Design Guide ----------
  'banner.name': '공공 현수막 디자인 가이드',
  'banner.title': '공공 현수막 디자인 가이드 (2023)',
  'banner.credit': '디자인: Minji Kang, 박경호, Jongha Kim, Kwonho Kim',
  'banner.desc': '한양대학교와 안산시의 산학협력 프로젝트로 안산시 공공 현수막 디자인 가이드라인을 개발했습니다. 기존 현수막 약 120개를 분석해 유형별로 분류하고, 생성형 AI로 디자인 에셋을 만들었습니다. 이를 바탕으로 안산시 공공 현수막 템플릿을 개발해 배포했고, 전체 과정과 결과를 아카이브 북으로 정리했습니다.',

  // ---------- The Fold ----------
  'fold.desc': '<span class="highlight">가방 속 서류처럼 가볍게.</span> The Fold는 넣어 둘 때는 납작하게 펴져 노트북 가방에 종이 한 장처럼 들어가는 버티컬 마우스입니다. 일할 때는 가운데를 따라 접혀, 손이 편안하게 악수하는 자세를 유지하는 세로형이 됩니다.',
  'fold.problem': '문제',
  'fold.problem.sub': '코로나19',
  'fold.problem.text': '2023년, 디지털 기기 사용이 늘면서 PC 사용으로 인한 손목터널증후군 관련 질환이 급증했습니다. 특히 코로나19 이후 재택근무와 온라인 수업이 늘면서 많은 사람이 오랜 시간 컴퓨터 앞에 앉게 되었고, 손목과 손의 부상과 통증도 늘었습니다.',
  'fold.size': '큰 부피',
  'fold.size.text': '버티컬 마우스의 부피는 노트북 사용자에게 문제가 됩니다. 파우치나 가방에 넣으면 튀어나오고 파손되기 쉽습니다.',
  'fold.weight': '무게',
  'fold.weight.text': '손목을 위해 설계된 버티컬 마우스는 일반 마우스보다 무거운 편이라 휴대성이 떨어지고, 오래 쓰면 피로가 쌓입니다.',
  'fold.opportunity': '디자인 기회',
  'fold.key.light': '가벼움',
  'fold.key.grip': '그립감',
  'fold.key.portable': '휴대성',
  'fold.key.soft': '부드러움',
  'fold.need.1': '쉽게 넣어 둘 수 있을 것.',
  'fold.need.2': '쥐기 편할 것.',
  'fold.need.3': '기존 버티컬 마우스보다 가벼울 것.',
  'fold.need.4': '촉감이 너무 딱딱하지 않을 것.',
  'fold.solution': '해결',
  'fold.solution.text': 'The Fold: 가방에 넣을 때는 납작하게 펴지고, 쓸 때는 버티컬 마우스로 접히는 마우스.',
  'fold.process': '과정',
  'fold.process.sub': '마우스 기능, 패키지, 프로토타입',
  'fold.step.1': '접히는 마우스',
  'fold.step.2': '제품 설명서',
  'fold.step.3': '패키징',
  'fold.step.4': '프로토타이핑',
  'fold.label.fold': '접힘 기능',
  'fold.label.vibration': '촉각 클릭을 제어하는 진동 모듈',
  'fold.label.power': '클릭용 진동 모듈과 전원 제어부',
  'fold.vertical': '세로 구조',
  'fold.vertical.text': '구조 자체가 57°로 서 있어, 손에 가장 편안한 악수 자세로 자연스럽게 사용할 수 있습니다.',
  'fold.angle': '각도 조절',
  'fold.angle.text': '가운데에서 접혀 23°부터 57°까지 각도를 조절할 수 있습니다.',
  'fold.materials': '0.5mm 아크릴, TPU 소재, 광학 센서, 리튬 배터리',
  'fold.clicks': '마우스 진동 인터랙션',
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
    const social = document.querySelector('.sidebar .social');
    if (!social) return;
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
    social.after(box);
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
