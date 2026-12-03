import { pair } from './i18n.js';
import { subjectWords } from './dictionary-entries.js';
import { extraFaculties, extraUniversityPrograms, verifiedSchoolByCode } from './university-additions.js';
import directory from './university-data/directory.js';
import allPrograms from './university-data/programs.js';

export const { checked, universities, cities, mainGuide, secondaryGuide } = directory;
export const faculties = { ...directory.faculties, ...extraFaculties };
export const programs = [...allPrograms.map(program => {
  const verified = verifiedSchoolByCode.get(program.code);
  return verified ? { ...program, ...verified } : program;
}), ...extraUniversityPrograms];
export const labels = {
  ...cities,
  bachelor: pair('Bakalavriat', 'ბაკალავრიატი'),
  master: pair('Magistratura', 'მაგისტრატურა'),
  integrated: pair('Birpilləli və inteqrasiya olunmuş proqramlar', 'ერთსაფეხურიანი და ინტეგრირებული პროგრამები'),
  'other-degree': pair('Digər diplom proqramı', 'სხვა სადიპლომო პროგრამა'),
  en: pair('İngilis dili', 'ინგლისური'),
  ka: pair('Gürcü dili', 'ქართული'),
  ru: pair('Rus dili', 'რუსული'),
  de: pair('Alman dili', 'გერმანული'),
  fr: pair('Fransız dili', 'ფრანგული'),
  'georgian-lit': pair('Gürcü dili və ədəbiyyatı', 'ქართული ენა და ლიტერატურა'),
  foreign: pair('Xarici dil', 'უცხოური ენა'),
  math: pair('Riyaziyyat', 'მათემატიკა'),
  history: pair('Tarix', 'ისტორია'),
  physics: pair('Fizika', 'ფიზიკა'),
  biology: pair('Biologiya', 'ბიოლოგია'),
  chemistry: pair('Kimya', 'ქიმია'),
  literature: pair('Ədəbiyyat', 'ლიტერატურა'),
  geography: pair('Coğrafiya', 'გეოგრაფია'),
  civics: pair('Vətəndaş təhsili', 'სამოქალაქო განათლება'),
  art: pair('İncəsənət', 'ხელოვნება'),
  creative: pair('Yaradıcılıq müsabiqəsi', 'შემოქმედებითი ტური'),
  sports: pair('İdman sınağı', 'სპორტული ტური')
};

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
  ['qəbul', 'მიღება', 'Universitet qəbul şərtlərini açıqladı.', 'უნივერსიტეტმა მიღების პირობები გამოაქვეყნა.'],
  ...subjectWords
];
