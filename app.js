(() => {
  'use strict';
  const data = window.WORKSHOP;
  const copy = {
    en: {
      skip:'Skip to content', brandSub:'HAIKOU · JANUARY 2027', navAbout:'About', navSpeakers:'Speakers', navProgramme:'Programme', navVisit:'Your visit',
      heroSubject:'Geometry &\nNumber Theory', heroWorkshop:'Workshop', meetSpeakers:'Meet the speakers',
      stripTheme:'Geometry, arithmetic and connections', subjectToChange:'Programme subject to change', aboutTitle:'About the workshop',
      aboutCopy:'The workshop brings together researchers in geometry and number theory to discuss recent work and exchange ideas.', speakersEyebrow:'PEOPLE & IDEAS', speakersTitle:'Speakers', speakersNote:'Confirmed speakers, listed\nalphabetically by surname.',
      listUpdated:'Speaker list updated', furtherNames:'. Further speakers will be added as they confirm.',
      programmeEyebrow:'TALKS · 12–14 JANUARY 2027', programmeTitle:'The programme', calendar:'Add workshop dates to your calendar', programmeSoon:'Talks and timetable to follow',
      programmeCopy:'The detailed schedule, talk titles and abstracts will be published here once the programme is finalised.', downloadProgramme:'Download programme',
      visitEyebrow:'WELCOME TO HAIKOU', visitTitle:'Your visit', visitIntro:'We look forward to welcoming you to Hainan University.', universityWebsite:'Hainan University website',
      venueLabel:'Venue', venueUniversity:'Hainan University', venueCity:'Haikou, Hainan, China', travelLabel:'Travel & accommodation', travelCopy:'Local travel and accommodation information will be added when arrangements are confirmed.', contactLabel:'Contact',
      institutionsEyebrow:'INSTITUTIONS', hostsLabel:'Jointly organised by', associationLabel:'In association with', supportLabel:'With support from', footerTitle:'Geometry & Number Theory Workshop', footerLocation:'11–15 January 2027 · Haikou', backTop:'Back to top'
    },
    zh: {
      skip:'跳至正文',brandSub:'海口 · 2027 年 1 月',navAbout:'会议简介',navSpeakers:'报告人',navProgramme:'会议日程',navVisit:'参会指南',
      heroSubject:'几何与数论',heroWorkshop:'研讨会',meetSpeakers:'查看报告人',
      stripTheme:'几何、算术及其联系',subjectToChange:'会议日程以最终公布为准',aboutTitle:'研讨会简介',
      aboutCopy:'研讨会汇集几何与数论领域的研究者，共同探讨近期研究进展，交流学术想法。',speakersEyebrow:'报告人与学术交流',speakersTitle:'报告人',speakersNote:'以下报告人均已确认参会，\n按英文姓氏字母顺序排列。',
      listUpdated:'报告人名单更新：',furtherNames:'。名单将随报告人确认情况更新。',programmeEyebrow:'学术报告 · 2027 年 1 月 12–14 日',programmeTitle:'会议日程',calendar:'将研讨会日期加入日历',programmeSoon:'报告安排即将公布',
      programmeCopy:'详细日程、报告题目及摘要将在安排确定后于此处公布。',downloadProgramme:'下载会议日程',
      visitEyebrow:'相聚海口',visitTitle:'参会指南',visitIntro:'期待与各位在海南大学相聚。',universityWebsite:'海南大学网站',venueLabel:'会议地点',venueUniversity:'海南大学',venueCity:'中国海南省海口市',travelLabel:'交通与住宿',travelCopy:'具体交通及住宿信息将在安排确定后公布。',contactLabel:'会议咨询',
      institutionsEyebrow:'组织与支持单位',hostsLabel:'联合主办',associationLabel:'协办',supportLabel:'支持单位',footerTitle:'几何与数论研讨会',footerLocation:'2027 年 1 月 11–15 日 · 海口',backTop:'返回顶部'
    }
  };
  let language = 'en';
  try { if (localStorage.getItem('workshop-language') === 'zh') language = 'zh'; } catch {}
  function personNode(person) {
    const li = document.createElement('li'); li.className = 'speaker';
    const heading = document.createElement('h3');
    if (person.zh) {
      const chinese = document.createElement('span');
      chinese.className = 'person-chinese';
      chinese.lang = 'zh-Hans';
      chinese.textContent = person.zh;
      heading.append(chinese, ' ');
    }
    const english = document.createElement('span');
    english.lang = 'en-GB';
    english.textContent = person.name;
    heading.append(english);
    const institution = document.createElement('p'); institution.textContent = language === 'zh' ? person.institutionZh : person.institution;
    li.append(heading);
    if (institution.textContent) li.append(institution);
    return li;
  }
  function safeLink(value) {
    if (!value) return null;
    try { const url = new URL(value, window.location.href); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; } catch { return null; }
  }
  function render() {
    document.documentElement.lang = language === 'en' ? 'en-GB' : 'zh-Hans';
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      const titlePart = ['heroSubject', 'heroWorkshop'].indexOf(key);
      const value = titlePart >= 0 ? data.titleLines[language][titlePart] : key === 'footerTitle' ? data.title[language] : copy[language][key];
      if (value === undefined) return;
      const lines = value.split('\n');
      element.replaceChildren();
      lines.forEach((line, i) => { if (i) element.append(document.createElement('br')); element.append(document.createTextNode(line)); });
    });
    document.querySelectorAll('[data-field]').forEach(element => { const field = data[element.dataset.field]; if (field) element.textContent = field[language]; });
    document.title = `${data.title[language]} · ${language === 'en' ? 'Haikou 2027' : '海口 2027'}`;
    document.querySelector('#speaker-list').replaceChildren(...data.speakers.map(personNode));
    const toggle = document.querySelector('#language-toggle');
    toggle.textContent = language === 'en' ? '中文' : 'EN'; toggle.lang = language === 'en' ? 'zh-Hans' : 'en-GB';
    toggle.setAttribute('aria-label', language === 'en' ? '切换到中文' : 'Switch to English');
    document.querySelector('.main-nav').setAttribute('aria-label', language === 'en' ? 'Main navigation' : '主要导航');
    document.querySelector('.brand').setAttribute('aria-label', language === 'en' ? 'Workshop home' : '会议首页');
    const download = document.querySelector('#programme-download'); const programmeLink = safeLink(data.programmeUrl);
    download.hidden = !programmeLink; if (programmeLink) download.href = programmeLink;
  }
  document.querySelector('#language-toggle').addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; try { localStorage.setItem('workshop-language', language); } catch {} render(); });
  render();
})();
