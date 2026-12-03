import { checked, faculties, labels, mainGuide, programs, secondaryGuide, universities } from './catalog.js';
import { copy, pair } from './i18n.js';
import { icon } from './icons.js';
import { searchPrograms, searchUniversity } from './model.js';

const catalogText = {
  summary: pair('Gürcüstanda diplom verən proqramları universitet, fakültə və tədris dilinə görə araşdır. Milli qəbul göstəriciləri 2026-cı ilin tamamlanmış dövrünə aiddir.',
    'მოძებნე საქართველოს სადიპლომო პროგრამები უნივერსიტეტის, ფაკულტეტისა და სწავლების ენის მიხედვით. ეროვნული მიღების მონაცემები 2026 წლის დასრულებულ ციკლს ეხება.'),
  faculty: pair('Fakültə və ya məktəb', 'ფაკულტეტი ან სკოლა'),
  facultyCount: pair('fakültə və məktəb', 'ფაკულტეტი და სკოლა'),
  universityCount: pair('universitet', 'უნივერსიტეტი'),
  programTab: pair('Proqramlar', 'პროგრამები'),
  resultsMode: pair('Kataloq görünüşü', 'კატალოგის ხედი'),
  search: pair('Universitet, fakültə, proqram və ya NAEC kodu', 'უნივერსიტეტი, ფაკულტეტი, პროგრამა ან NAEC-ის კოდი'),
  explore: pair('Universitetə bax', 'უნივერსიტეტის ნახვა'),
  browse: pair('Proqramları göstər', 'პროგრამების ჩვენება'),
  allUniversities: pair('Bütün universitetlər', 'ყველა უნივერსიტეტი'),
  withinUniversity: pair('Universitetin proqramları', 'უნივერსიტეტის პროგრამები'),
  institutionCity: pair('Universitetin yerləşdiyi şəhər', 'უნივერსიტეტის ქალაქი'),
  noFaculty: pair('Fakültə uyğunluğu təsdiqlənməyib', 'ფაკულტეტთან კავშირი არ არის დადასტურებული'),
  noAdmissions: pair('2026-cı ilin əsas milli qəbul bələdçisində bu proqram üçün qeyd təsdiqlənməyib. Universitetin qəbul elanını yoxla.',
    '2026 წლის ძირითადი ეროვნული მიღების ცნობარში ამ პროგრამის ჩანაწერი არ დადასტურდა. გადაამოწმე უნივერსიტეტის მიღების განცხადება.'),
  noUniversityAdmissions: pair('Bu universitet üçün 2026-cı ilin əsas milli bələdçisində diplom proqramına qəbul təsdiqlənməyib.',
    'ამ უნივერსიტეტისთვის 2026 წლის ძირითად ეროვნულ ცნობარში სადიპლომო პროგრამაზე მიღება არ დადასტურდა.'),
  national: pair('2026 · Əsas milli qəbul', '2026 · ძირითადი ეროვნული მიღება'),
  officialOnly: pair('Universitetin proqram kataloqu', 'უნივერსიტეტის პროგრამების კატალოგი'),
  authorized: pair('Yetkiləndirilmiş universitet', 'ავტორიზებული უნივერსიტეტი'),
  eqe: pair('EQE-nin rəsmi sicili və ya qərarı', 'EQE-ის ოფიციალური რეესტრი ან გადაწყვეტილება'),
  universitySite: pair('Universitetin rəsmi saytı', 'უნივერსიტეტის ოფიციალური საიტი'),
  facultySource: pair('Akademik bölmənin rəsmi mənbəyi', 'აკადემიური ერთეულის ოფიციალური წყარო'),
  entry: pair('Qəbul', 'მიღება'),
  graduate: pair('Məzuniyyət', 'დამთავრება'),
  entryPath: pair('Vahid milli imtahanlardan sonra NAEC portalında proqramı koduna görə seç. Göstərilən ballar 2026-cı ilin əsas qəbulundakı minimum hədlərdir.',
    'ერთიანი ეროვნული გამოცდების შემდეგ პროგრამა NAEC-ის პორტალზე კოდით აირჩიე. ნაჩვენებია 2026 წლის ძირითადი მიღების მინიმალური ზღვრები.'),
  naecCode: pair('NAEC kodu', 'NAEC-ის კოდი'),
  routeLink: pair('NAEC qeydiyyat portalı', 'NAEC-ის სარეგისტრაციო პორტალი'),
  subjects: pair('Məcburi fənlər və sınaqlar', 'სავალდებულო საგნები და ტურები'),
  option: pair('Aşağıdakı fənlərdən biri', 'ერთ-ერთი შემდეგი საგანი'),
  threshold: pair('Minimum hədd', 'მინიმალური ზღვარი'),
  over: pair('yuxarı', 'მეტი'),
  seats: pair('Qəbul yerləri', 'მისაღები ადგილები'),
  yearlyFee: pair('İllik təhsil haqqı', 'წლიური სწავლის საფასური'),
  state: pair('2026 bələdçisində dövlət maliyyəsi göstərilir', '2026 წლის ცნობარში მითითებულია სახელმწიფო დაფინანსება'),
  patriarchate: pair('2026 bələdçisində Patriarxlığın maliyyəsi göstərilir', '2026 წლის ცნობარში მითითებულია საპატრიარქოს დაფინანსება'),
  mainSource: pair('NAEC · 2026 avqust əsas bələdçisi', 'NAEC · 2026 წლის აგვისტოს ძირითადი ცნობარი'),
  secondSource: pair('NAEC · 2026 oktyabr əlavə yerləşdirmə', 'NAEC · 2026 წლის ოქტომბრის მეორადი ჩარიცხვა'),
  secondNote: pair('Oktyabrda boş yerlər üçün ayrıca qəbul mərhələsi olub. Aşağıdakı istinad həmin mərhələyə aiddir.',
    'ოქტომბერში დარჩენილ ადგილებზე მიღების ცალკე ეტაპი გაიმართა. ქვემოთ მოცემული წყარო ამ ეტაპს ეხება.'),
  degreeName: pair('Verilən dərəcə', 'მისანიჭებელი ხარისხი'),
  exactDegree: pair('Mənbədəki kvalifikasiya', 'კვალიფიკაცია წყაროში'),
  volume: pair('Həcm və müddət', 'მოცულობა და ხანგრძლივობა'),
  yearUnit: pair('il', 'წელი'),
  completion: pair('Tez, təcrübə və digər bitirmə şərtləri', 'ნაშრომი, პრაქტიკა და დასრულების სხვა პირობები'),
  cohortUnknown: pair('Kurikulumun hansı qəbul ilinə aid olduğu təsdiqlənməyib.', 'კურიკულუმის მიღების წელი არ არის დადასტურებული.'),
  sectionNotes: pair('Bu səhifədə qəbul və ya maliyyələşmə üzrə əlavə qeydlər var. Müraciətdən əvvəl müvafiq səhifəni yoxla.',
    'ამ გვერდზე მიღების ან დაფინანსების დამატებითი შენიშვნებია. განაცხადამდე შესაბამისი გვერდი გადაამოწმე.'),
  unknown: pair('Təsdiqlənməyib', 'არ არის დადასტურებული'),
  page: pair('səh.', 'გვ.'),
  next: pair('Növbəti səhifə', 'შემდეგი გვერდი'),
  prev: pair('Əvvəlki səhifə', 'წინა გვერდი')
};

const sorts = (items, language) => items.sort((a, b) => a[1].title[language].localeCompare(b[1].title[language], language));
const path = id => '#/universities' + (id ? '/' + id : '');
const nFmt = (n, lang) => new Intl.NumberFormat(lang).format(n);

export function universityViews({ lang, query, filters, mode, page, context }) {
  const { heading, esc, date, empty } = context;
  const t = key => (catalogText[key] || copy[key])[lang];
  const val = item => esc(item[lang]);
  const label = id => labels[id] ? val(labels[id]) : t('unknown');
  const link = (id, key, cls = 'text-link') => `<a class="${cls}" href="${path(id)}">${t(key)}</a>`;
  const source = (url, title) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${title}</a>`;
  const scope = (pageNumber) => ` · ${t('page')} ${pageNumber}`;
  const time = `<time datetime="${checked}">${date(checked)}</time>`;
  const bread = (id, text) => `<a class="text-link" href="${path(id)}">${text}</a>`;
  const sourceLine = (url, title) => `<p class="catalog-source">${source(url, title)} · ${t('latest')} ${time}</p>`;
  const meta = program => [program.city ? label(program.city) : '', label(program.language), label(program.degree)].filter(Boolean).join(' · ');
  const status = program => t(program.page ? 'national' : 'officialOnly');

  function programRow(program) {
    return `<li><a class="text-link" href="${path(program.id)}">${val(program.title)}</a>
      <small>${meta(program)}${program.code ? ' · ' + esc(program.code) : ''}</small></li>`;
  }

  function programCard(program) {
    const institution = universities[program.university];
    return `<article class="tile program">
      <div class="card-top"><span class="tag">${status(program)}</span>${program.code ? `<span class="catalog-code">${esc(program.code)}</span>` : ''}</div>
      <h2>${val(program.title)}</h2><p>${bread(program.university,val(institution.title))}
      ${program.faculty ? `<br>${val(faculties[program.faculty].title)}` : ''}</p>
      <div class="tile-bottom"><span>${meta(program)}</span>${link(program.id,'details')}</div>
    </article>`;
  }

  function universityCard([id, institution]) {
    const institutionPrograms = programs.filter(program => program.university === id);
    const hasNational = institutionPrograms.some(program => program.page);
    return `<article class="tile program">
      <div class="card-top"><span class="symbol violet">${icon('campus')}</span>
      <span class="tag">${institution.cities.map(label).join(' · ') || t('authorized')}</span></div>
      <h2>${val(institution.title)}</h2>
      ${hasNational ? '' : `<p>${t('noUniversityAdmissions')}</p>`}
      <div class="tile-bottom"><span>${institutionPrograms.length} ${t('programCount')}</span>${link(id,'explore')}</div>
    </article>`;
  }

  function list() {
    const uniOptions = sorts(Object.entries(universities),lang);
    const relevant = filters.university ? programs.filter(p => p.university === filters.university) : programs;
    const unitOptions = sorts(Object.entries(faculties).filter(([,unit]) => !filters.university || unit.university === filters.university),lang);
    const options = [
      ['university',t('university'),uniOptions.map(([id,item]) => [id,val(item.title)])],
      ['faculty',t('faculty'),unitOptions.map(([id,item]) => [id,val(item.title) + (filters.university ? '' : ' · ' + val(universities[item.university].title))])],
      ...['city','degree','language'].map(key => [key,t(key === 'language' ? 'instruction' : key),
        [...new Set(relevant.map(program => program[key]).filter(Boolean))].map(id => [id,label(id)]).sort((a,b) => a[1].localeCompare(b[1],lang))])
    ];
    return `${heading(t('universities'),t('summary'))}
      <div class="catalog-overview">
        <span><strong>${uniOptions.length}</strong> ${t('universityCount')}</span>
        <span><strong>${Object.keys(faculties).length}</strong> ${t('facultyCount')}</span>
        <span><strong>${programs.length}</strong> ${t('programCount')}</span>
      </div>
      <div class="catalog-controls">
        <label class="searchbox catalog-search"><span class="visually-hidden">${t('search')}</span>${icon('search',20)}
          <input type="search" data-query="universities" value="${esc(query)}" placeholder="${t('search')}" autocomplete="off">
        </label>
        <fieldset class="filter-box"><legend>${t('filters')}</legend><div class="filter-grid">
          ${options.map(([key,title,items]) => `<label><span>${title}</span><select data-filter="${key}"><option value="">${t('all')}</option>
            ${items.map(([id,name]) => `<option value="${esc(id)}" ${filters[key] === id ? 'selected' : ''}>${name}</option>`).join('')}
          </select></label>`).join('')}
        </div><button type="button" class="quiet-button" data-action="reset-filters">${t('reset')}</button></fieldset>
      </div>
      <div class="chips catalog-mode" role="group" aria-label="${t('resultsMode')}">
        ${[['institutions','universities'],['programs','programTab']].map(([key,title]) => `<button type="button" data-catalog-mode="${key}" aria-pressed="${mode === key}">${t(title)}</button>`).join('')}
      </div>
      <div id="results">${results()}</div>`;
  }

  function results() {
    const matches = searchPrograms(programs,query,filters,lang);
    const matchedInstitutions = new Set(matches.map(program => program.university));
    const includeIndependent = !filters.faculty && !filters.degree && !filters.language;
    const institutions = sorts(Object.entries(universities).filter(([id, item]) =>
      matchedInstitutions.has(id) || (includeIndependent && (!filters.university || id === filters.university) &&
        (!filters.city || item.cities.includes(filters.city)) && searchUniversity(item,query,lang))),lang);
    const items = mode === 'institutions' ? institutions : matches;
    if (!items.length) return empty('tryFilters');
    const unit = mode === 'institutions' ? 'universityCount' : 'programCount';
    const perPage = 12;
    const pages = Math.ceil(items.length / perPage);
    const current = Math.min(page,pages - 1);
    const renderCard = mode === 'institutions' ? universityCard : programCard;
    return `<p class="result-count">${items.length} ${t(unit)}</p>
      <div class="listing">${items.slice(current * perPage,(current + 1) * perPage).map(renderCard).join('')}</div>
      ${pages > 1 ? `<div class="actions catalog-pagination">
        <button type="button" class="button" data-catalog-page="${current-1}" ${current === 0 ? 'disabled' : ''}>${t('prev')}</button>
        <span>${current+1} / ${pages}</span>
        <button type="button" class="button" data-catalog-page="${current+1}" ${current+1 >= pages ? 'disabled' : ''}>${t('next')}</button>
      </div>` : ''}`;
  }

  function institution(id) {
    const uni = universities[id];
    const offered = programs.filter(program => program.university === id);
    const units = sorts(Object.entries(faculties).filter(([,unit]) => unit.university === id),lang);
    const independent = offered.filter(program => !program.faculty);
    const programList = list => `<ul class="catalog-program-list">${list.map(programRow).join('')}</ul>`;
    const universitySummary = offered.some(program => program.page)
      ? (lang === 'az' ? `${uni.title.az} üzrə 2026-cı ilin qəbul yollarına, ixtisaslara və tədris dillərinə bax.`
        : `${uni.title.ka} — ნახე 2026 წლის მიღების გზები, სპეციალობები და სწავლების ენები.`)
      : t('noUniversityAdmissions');
    return `<article class="reading catalog-reading">
      ${link('', 'allUniversities', 'back-link')}
      ${heading(val(uni.title),esc(universitySummary))}
      <div class="reading-body">
        <span class="tag">${t('authorized')}</span>
        <p class="official"><strong>${t('official')}</strong><br><span lang="ka">${esc(uni.official)}</span></p>
        ${uni.cities.length ? `<p>${t('institutionCity')} · ${uni.cities.map(label).join(' · ')}</p>` : ''}
        ${sourceLine(uni.source,t('eqe'))}
        ${uni.website ? `<p class="catalog-source">${source(uni.website,t('universitySite'))}</p>` : ''}
      </div>
      ${units.length ? `<section class="catalog-groups" aria-label="${t('faculty')}">${units.map(([fid,unit]) => {
          const list = offered.filter(program => program.faculty === fid);
          return `<details class="reading-body" ${list.length ? 'open' : ''}><summary>${val(unit.title)} <span class="tag">${list.length} ${t('programCount')}</span></summary>
            <p>${lang === 'az' ? esc(unit.title.az + ' üzrə rəsmi akademik bölmə və bu kataloqda onunla əlaqələndirilmiş proqramlar.') :
              esc(unit.title.ka + ' — ოფიციალური აკადემიური ერთეული და კატალოგში მასთან დაკავშირებული პროგრამები.')}</p>
            ${sourceLine(unit.url,t('facultySource'))}${list.length ? programList(list) : ''}</details>`;
        }).join('')}</section>` : ''}
      ${independent.length ? `<section class="reading-body catalog-groups"><h2>${t('withinUniversity')}</h2>
        <p>${t('noFaculty')}</p>${programList(independent)}</section>` : ''}
      </article>`;
  }

  function examList(items, key) {
    if (!items.length) return '';
    return `<h3>${t(key)}</h3><ul class="exam-list">${items.map(([name,minimum,optional,languages]) => `
      <li><span>${label(name)}${languages?.length ? ' (' + languages.map(label).join(', ') + ')' : ''}</span>
      <strong>${minimum ? '%' + esc(minimum) + ' ' + t('over') : t('unknown')}</strong></li>`).join('')}</ul>`;
  }

  function programDetail(program, bookmarkControls) {
    const uni = universities[program.university];
    const unit = faculties[program.faculty];
    const fee = typeof program.fee === 'number' ? nFmt(program.fee,lang) + ' GEL' : t(program.fee || 'unknown');
    const subtitle = lang === 'az'
      ? `${program.title.az} üzrə ${labels[program.language].az.toLocaleLowerCase('az')}ndə təhsil. Qəbul və kvalifikasiya məlumatları aşağıda verilib.`
      : `${program.title.ka} — დეტალები მიღებისა და მისანიჭებელი კვალიფიკაციის შესახებ.`;
    return `<article class="reading catalog-reading">
      <nav class="catalog-breadcrumb" aria-label="${t('universities')}">${link('', 'allUniversities')} <span aria-hidden="true">›</span> ${bread(program.university,val(uni.title))}</nav>
      ${heading(val(program.title),esc(subtitle))}
      <div class="reading-body catalog-facts">
        <p class="official"><strong>${t('official')}</strong><br><span lang="ka">${esc(program.title.ka)}</span></p>
        <dl class="facts">
          ${[['university',bread(program.university,val(uni.title))],['faculty',unit ? val(unit.title) : t('noFaculty')],
            ['instruction',label(program.language)],['city',label(program.city)],['degree',label(program.degree)],
            ['latest',time]].map(([key,value]) => `<div><dt>${t(key)}</dt><dd>${value}</dd></div>`).join('')}
        </dl>
        ${unit ? sourceLine(unit.url,t('facultySource')) : ''}
        ${bookmarkControls}
      </div>
      <section class="reading-body catalog-groups" id="program-admission"><h2>${t('entry')}</h2>
        ${program.page ? `<span class="tag">${t('national')}</span>
          <p>${t('entryPath')} <strong>${t('naecCode')} ${esc(program.code)}</strong> · ${source('https://online.naec.ge/',t('routeLink'))}</p>
          <dl class="facts"><div><dt>${t('yearlyFee')}</dt><dd>${fee}</dd></div>
          <div><dt>${t('seats')}</dt><dd>${Number.isInteger(program.seats) ? nFmt(program.seats,lang) : t('unknown')}</dd></div></dl>
          ${examList(program.exams.filter(exam => !exam[2]),'subjects')}
          ${examList(program.exams.filter(exam => exam[2]),'option')}
          ${program.extraNotes ? `<p class="notice">${t('sectionNotes')}</p>` : ''}
          ${sourceLine(mainGuide + '#page=' + program.page,t('mainSource') + scope(program.page))}
          ${program.secondaryPage ? `<p>${t('secondNote')}</p>${sourceLine(secondaryGuide + '#page=' + program.secondaryPage,t('secondSource') + scope(program.secondaryPage))}` : ''}
        ` : `<p class="notice">${t('noAdmissions')}</p>`}
      </section>
      <section class="reading-body catalog-groups" id="program-graduation"><h2>${t('graduate')}</h2>
        <dl class="facts"><div><dt>${t('degreeName')}</dt><dd>${label(program.degree)}</dd></div>
        <div><dt>${t('exactDegree')}</dt><dd lang="ka">${esc(program.qualification)}</dd></div>
        <div><dt>${t('volume')}</dt><dd>${program.ects ? program.ects + ' ECTS' : t('unknown')}${program.years ? ' · ' + program.years + ' ' + t('yearUnit') : ''}</dd></div></dl>
        <h3>${t('completion')}</h3><p>${program.completion ? val(program.completion) : t('unknown')}</p>
        ${program.page ? sourceLine(mainGuide + '#page=' + program.page,t('mainSource') + scope(program.page)) : ''}
        ${program.creditSource ? `<p>${t('cohortUnknown')}</p>${sourceLine(program.creditSource,t('officialOnly'))}` : ''}
      </section>
    </article>`;
  }
  return { list, results, institution, programDetail };
}

