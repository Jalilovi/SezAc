import { pair } from './i18n.js';

const medicineSite = 'https://tsmu.edu/ts/content.php?aid=135&bid=92&cid=327&did=0&eid=0&id=7&lang=en';
const ibsuSchool = 'https://ibsu.edu.ge/en/about/government/administration/schools/';
const ibsuCatalog = 'https://ibsu.edu.ge/new/Catalog.html';
const gauCatalog = 'https://www.gau.edu.ge/en/about/catalogue';

const schools = [
  ['u_006-med', 'Tibb fakültəsi', 'მედიცინის ფაკულტეტი', medicineSite, ['0060101', '0060104']],
  ['u_006-int', 'Beynəlxalq tibb və stomatologiya fakültəsi', 'მედიცინისა და სტომატოლოგიის საერთაშორისო ფაკულტეტი', medicineSite, ['0060102', '0060103', '0060106', '0060107']],
  ['u_006-dent', 'Stomatologiya fakültəsi', 'სტომატოლოგიის ფაკულტეტი', medicineSite, ['0060105']],
  ['u_006-pharm', 'Əczaçılıq fakültəsi', 'ფარმაციის ფაკულტეტი', medicineSite, ['0060113']],
  ['u_006-rehab', 'Fiziki tibb və reabilitasiya fakültəsi', 'ფიზიკური მედიცინისა და რეაბილიტაციის ფაკულტეტი', medicineSite, ['0060115']],
  ['u_006-health', 'İctimai səhiyyə fakültəsi', 'საზოგადოებრივი ჯანდაცვის ფაკულტეტი', medicineSite, ['0060110']],
  ['u_064-business', 'Biznes Məktəbi', 'ბიზნესის სკოლა', ibsuSchool, [
    '0640104', '0640105', '0640106', '0640107', '0640108', '0640109', '0640110', '0640111',
    '0640112', '0640113', '0640116', '0640117'
  ]],
  ['u_064-law', 'Hüquq və Dövlət İdarəçiliyi Məktəbi', 'სამართლისა და სახელმწიფო მმართველობის სკოლა', ibsuSchool, ['0640125', '0640126']],
  ['u_064-human', 'Təhsil, Humanitar və Sosial Elmlər Məktəbi', 'განათლების, ჰუმანიტარულ და სოციალურ მეცნიერებათა სკოლა', ibsuSchool, []],
  ['u_064-computing', 'Kompüter Elmləri və Memarlıq Məktəbi', 'კომპიუტერული მეცნიერებისა და არქიტექტურის სკოლა', ibsuSchool, []],
  ['u_064-med', 'Tibb Məktəbi', 'მედიცინის სკოლა', ibsuSchool, []],
  ['u_120-business', 'Biznes Məktəbi', 'ბიზნესის სკოლა', gauCatalog, ['1200101', '1200102']],
  ['u_120-law', 'Hüquq, Sosial Elmlər və Diplomatiya Məktəbi', 'სამართლის, სოციალურ მეცნიერებათა და დიპლომატიის სკოლა', gauCatalog, ['1200103', '1200104']],
  ['u_120-human', 'Humanitar və Liberal Elmlər Məktəbi', 'ჰუმანიტარულ მეცნიერებათა და ლიბერალური განათლების სკოლა', gauCatalog, ['1200108', '1200109', '1200110', '1200111']],
  ['u_120-tech', 'İnformatika və Mühəndislik Məktəbi', 'ინფორმატიკისა და ინჟინერიის სკოლა', gauCatalog, ['1200105', '1200106', '1200107']],
  ['u_120-med', 'Tibb Məktəbi', 'მედიცინის სკოლა', gauCatalog, ['1200112']]
];

export const extraFaculties = Object.fromEntries(schools.map(([id, az, ka, url]) => [
  id, { university: id.slice(0, 5), title: pair(az, ka), url }
]));

export const verifiedSchoolByCode = new Map(schools.flatMap(([id, , , url, codes]) =>
  codes.map(code => [code, { faculty: id, facultySource: id.startsWith('u_064-') ? ibsuCatalog : url }])
));

export const extraUniversityPrograms = [
  ['gau-mba-ka', 'Biznesin idarə edilməsi (MBA, gürcü dilində)', 'ბიზნესის ადმინისტრირება (MBA, ქართულენოვანი)', 'ka', 120],
  ['gau-mba-en', 'Biznesin idarə edilməsi (MBA, ingilis dilində)', 'ბიზნესის ადმინისტრირება (MBA, ინგლისურენოვანი)', 'en', 120],
  ['gau-emba-ka', 'Biznesin idarə edilməsi (EMBA, gürcü dilində)', 'ბიზნესის ადმინისტრირება (EMBA, ქართულენოვანი)', 'ka', 60],
  ['gau-emba-en', 'Biznesin idarə edilməsi (EMBA, ingilis dilində)', 'ბიზნესის ადმინისტრირება (EMBA, ინგლისურენოვანი)', 'en', 60]
].map(([id, az, ka, language, ects]) => ({
  id, university: 'u_120', faculty: 'u_120-business', title: pair(az, ka),
  degree: 'master', city: 'tbilisi', language, qualification: 'ბიზნესის ადმინისტრირების მაგისტრი',
  official: 'Business Administration MA Program' + (id.includes('emba') ? ' (EMBA)' : '') + (language === 'ka' ? ' (Georgian)' : ' (English)'),
  ects, exams: [], creditSource: gauCatalog
}));
