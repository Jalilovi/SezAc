import { pair } from './i18n.js';

export const checked = '2026-12-03';
export const universities = {
  cu: { title: pair('Qafqaz Universiteti', 'კავკასიის უნივერსიტეტი'), official: 'Caucasus University', city: 'tbilisi' },
  gtu: { title: pair('Gürcüstan Texniki Universiteti', 'საქართველოს ტექნიკური უნივერსიტეტი'), official: 'Georgian Technical University', city: 'tbilisi' },
  bsu: { title: pair('Batumi Şota Rustaveli Dövlət Universiteti', 'ბათუმის შოთა რუსთაველის სახელმწიფო უნივერსიტეტი'), official: 'Batumi Shota Rustaveli State University', city: 'batumi' }
};
export const labels = {
  tbilisi: pair('Tbilisi', 'თბილისი'),
  batumi: pair('Batumi', 'ბათუმი'),
  bachelor: pair('Bakalavriat', 'ბაკალავრიატი'),
  master: pair('Magistratura', 'მაგისტრატურა'),
  computing: pair('İnformatika və texnologiya', 'ინფორმატიკა და ტექნოლოგიები'),
  business: pair('Biznes və iqtisadiyyat', 'ბიზნესი და ეკონომიკა'),
  math: pair('Riyaziyyat', 'მათემატიკა'),
  architecture: pair('Memarlıq', 'არქიტექტურა'),
  en: pair('İngilis dili', 'ინგლისური'),
  ka: pair('Gürcü dili', 'ქართული')
};

const cuSource = 'https://www.cu.edu.ge/en/cu-international-students/programs-english/ba-international-students';
const cuAdmission = 'https://www.cu.edu.ge/en/cu-international-students/international-how-to-apply';
const cuRequirements = pair(
  'Beynəlxalq qəbul yolu: onlayn qeydiyyat, orta təhsil sənədinin və pasportun notarial surətləri, dil sertifikatı (IELTS 6,0 və ya TOEFL 78), video müsahibə. Tam siyahı rəsmi qəbul səhifəsindədir.',
  'საერთაშორისო მიღების გზა: ონლაინ რეგისტრაცია, საშუალო განათლების დოკუმენტისა და პასპორტის დამოწმებული ასლები, ენის სერტიფიკატი (IELTS 6,0 ან TOEFL 78) და ვიდეოგასაუბრება. სრული სია მიღების ოფიციალურ გვერდზეა.'
);
const cuDeadline = pair(
  'Beynəlxalq qəbul səhifəsində payız semestri üçün 20 avqust, yaz semestri üçün 20 oktyabr göstərilir. Mənbə konkret qəbul ilini qeyd etmir.',
  'საერთაშორისო მიღების გვერდზე შემოდგომის სემესტრისთვის მითითებულია 20 აგვისტო, გაზაფხულის სემესტრისთვის — 20 ოქტომბერი. წყარო კონკრეტულ წელს არ ასახელებს.'
);
const gtuSource = 'https://gtu.ge/en/apply/bachelor/ims/geo.php/';
const gtuFees = 'https://gtu.ge/en/apply/faq.php';
const gtuRequirements = pair(
  'Universitetin proqram səhifəsində üçüncü məcburi imtahan fənni kimi fizika və ya riyaziyyat göstərilir.',
  'უნივერსიტეტის პროგრამის გვერდზე მესამე სავალდებულო საგნად მითითებულია ფიზიკა ან მათემატიკა.'
);

const cuProgram = {
  university: 'cu', degree: 'bachelor', language: 'en', ects: 180,
  source: cuSource, admission: cuAdmission, requirements: cuRequirements, deadline: cuDeadline,
  feeNote: pair('Beynəlxalq tələbələr üçün illik məbləğ', 'წლიური საფასური საერთაშორისო სტუდენტებისთვის')
};
const gtuProgram = {
  university: 'gtu', degree: 'bachelor', field: 'computing', language: 'ka', ects: 240,
  source: gtuSource, feeSource: gtuFees, requirements: gtuRequirements, fee: '2 250 GEL',
  feeNote: pair('Vahid milli imtahanlarla qəbul üçün illik məbləğ', 'წლიური საფასური ერთიანი ეროვნული გამოცდებით ჩარიცხულთათვის')
};

export const programs = [
  { ...cuProgram, id: 'cu-computer-science', field: 'computing', fee: '5 500 USD',
    title: pair('Kompüter elmləri', 'კომპიუტერული მეცნიერება'), official: 'Computer Science' },
  { ...cuProgram, id: 'cu-business', field: 'business', fee: '5 500 USD',
    title: pair('Biznesin idarə edilməsi', 'ბიზნესის ადმინისტრირება'), official: 'Business Administration' },
  { ...cuProgram, id: 'cu-economics', field: 'business', fee: '5 000 USD',
    title: pair('İqtisadiyyat', 'ეკონომიკა'), official: 'Economics' },
  { ...gtuProgram, id: 'gtu-informatics',
    title: pair('İnformatika', 'ინფორმატიკა'), official: 'Informatics' },
  { ...gtuProgram, id: 'gtu-computer-engineering',
    title: pair('Kompüter mühəndisliyi', 'კომპიუტერული ინჟინერია'), official: 'Computer Engineering' },
  { university: 'gtu', id: 'gtu-math', degree: 'bachelor', field: 'math', language: 'ka', ects: 240,
    requirements: gtuRequirements, source: gtuSource,
    title: pair('Riyaziyyat', 'მათემატიკა'), official: 'Mathematics' },
  { university: 'gtu', id: 'gtu-architecture', degree: 'master', field: 'architecture', language: 'ka', ects: 120,
    fee: '2 250 GEL', feeNote: pair('Rəsmi proqram səhifəsində göstərilən məbləğ', 'პროგრამის ოფიციალურ გვერდზე მითითებული საფასური'),
    source: 'https://gtu.ge/en/apply/masters/arch/geo.php',
    title: pair('Memarlıq', 'არქიტექტურა'), official: 'Architecture' },
  { university: 'bsu', id: 'bsu-finance', degree: 'bachelor', field: 'business', language: 'ka', ects: 180,
    source: 'https://bsu.edu.ge/text_files/en_file_3242_1.pdf',
    requirements: pair(
      'Vahid milli imtahanlar, universitetlərarası keçid və ya qanunvericiliklə nəzərdə tutulan hallarda imtahansız qəbul.',
      'ერთიანი ეროვნული გამოცდები, მობილობა ან კანონმდებლობით დადგენილ შემთხვევებში გამოცდების გარეშე ჩარიცხვა.'
    ),
    title: pair('Maliyyə', 'ფინანსები'), official: 'Finance' }
];

// Each row contains the two headwords followed by a parallel example sentence.
export const words = [
  ['məktəb', 'სკოლა', 'Məktəbimiz kəndin mərkəzindədir.', 'ჩვენი სკოლა სოფლის ცენტრშია.'],
  ['şagird', 'მოსწავლე', 'Şagird mətni ucadan oxudu.', 'მოსწავლემ ტექსტი ხმამაღლა წაიკითხა.'],
  ['müəllim', 'მასწავლებელი', 'Müəllim tənliyi lövhədə həll etdi.', 'მასწავლებელმა განტოლება დაფაზე ამოხსნა.'],
  ['dərs', 'გაკვეთილი', 'Bu dərsdə faizləri öyrənirik.', 'ამ გაკვეთილზე პროცენტებს ვსწავლობთ.'],
  ['dərslik', 'სახელმძღვანელო', 'Dərsliyin 15-ci səhifəsini aç.', 'სახელმძღვანელოს მე-15 გვერდი გადაშალე.'],
  ['dəftər', 'რვეული', 'Həlli dəftərinə yaz.', 'ამოხსნა რვეულში ჩაწერე.'],
  ['kitabxana', 'ბიბლიოთეკა', 'Dərsdən sonra kitabxanaya gedəcəyəm.', 'გაკვეთილის შემდეგ ბიბლიოთეკაში წავალ.'],
  ['sinif', 'კლასი', 'Sinifdə iyirmi şagird var.', 'კლასში ოცი მოსწავლეა.'],
  ['tapşırıq', 'დავალება', 'Tapşırığı sabah təqdim edəcəyik.', 'დავალებას ხვალ წარვადგენთ.'],
  ['ev tapşırığı', 'საშინაო დავალება', 'Ev tapşırığı üçün iki misal həll et.', 'საშინაო დავალებისთვის ორი მაგალითი ამოხსენი.'],
  ['imtahan', 'გამოცდა', 'İmtahan saat onda başlayır.', 'გამოცდა ათ საათზე იწყება.'],
  ['test', 'ტესტი', 'Bu testdə üç sual var.', 'ამ ტესტში სამი კითხვაა.'],
  ['sual', 'კითხვა', 'Birinci sualı diqqətlə oxu.', 'პირველი კითხვა ყურადღებით წაიკითხე.'],
  ['cavab', 'პასუხი', 'Cavabı seçməzdən əvvəl hesabla.', 'პასუხის არჩევამდე გამოთვალე.'],
  ['izah', 'განმარტება', 'Cavabın izahını yenidən oxu.', 'პასუხის განმარტება ხელახლა წაიკითხე.'],
  ['bal', 'ქულა', 'Hər doğru cavaba bir bal verilir.', 'თითოეული სწორი პასუხისთვის ერთი ქულა გეძლევა.'],
  ['tənlik', 'განტოლება', 'Tənlikdə naməlum x-i tap.', 'განტოლებაში იპოვე უცნობი x.'],
  ['faiz', 'პროცენტი', 'Endirim on faizdir.', 'ფასდაკლება ათი პროცენტია.'],
  ['kəsr', 'წილადი', 'Bu kəsri sadələşdir.', 'ეს წილადი გაამარტივე.'],
  ['sürət', 'სიჩქარე', 'Velosipedçinin orta sürətini hesabla.', 'გამოთვალე ველოსიპედისტის საშუალო სიჩქარე.'],
  ['həcm', 'მოცულობა', 'Qabın həcmi bir litrdir.', 'ჭურჭლის მოცულობა ერთი ლიტრია.'],
  ['sıxlıq', 'სიმკვრივე', 'Maddənin sıxlığını tapdıq.', 'ნივთიერების სიმკვრივე ვიპოვეთ.'],
  ['buxarlanma', 'აორთქლება', 'İstidə suyun buxarlanması sürətlənir.', 'სიცხეში წყლის აორთქლება ჩქარდება.'],
  ['universitet', 'უნივერსიტეტი', 'O, Batumidə universitet axtarır.', 'ის ბათუმში უნივერსიტეტს ეძებს.'],
  ['təqaüd', 'სტიპენდია', 'Tələbə təqaüd aldı.', 'სტუდენტმა სტიპენდია მიიღო.'],
  ['təhsil haqqı', 'სწავლის საფასური', 'Təhsil haqqını rəsmi səhifədən yoxla.', 'სწავლის საფასური ოფიციალურ გვერდზე გადაამოწმე.'],
  ['son müraciət tarixi', 'განაცხადის ბოლო ვადა', 'Son müraciət tarixini təqvimdə qeyd et.', 'განაცხადის ბოლო ვადა კალენდარში მონიშნე.'],
  ['qəbul', 'მიღება', 'Universitet qəbul şərtlərini açıqladı.', 'უნივერსიტეტმა მიღების პირობები გამოაქვეყნა.']
];
