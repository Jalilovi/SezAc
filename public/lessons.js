import { pair } from './i18n.js';
import { stemLessons } from './curriculum-stem.js';
import { humanitiesLessons } from './curriculum-humanities.js';

const question = (prompt, options, answer, explanation) => ({ prompt, options, answer, explanation });
const shared = (...values) => values.map(value => pair(value, value));

export const lessons = [
  {
    id: 'linear-equations', subject: 'math', icon: 'equation', color: 'green', minutes: 8,
    title: pair('Xətti tənliklər', 'წრფივი განტოლებები'),
    summary: pair('Naməlumu tapmaq üçün bərabərliyin hər iki tərəfini eyni qayda ilə dəyiş.', 'იპოვე უცნობი სიდიდე განტოლების ორივე მხარის ერთნაირად გარდაქმნით.'),
    notes: [
      pair('Tənlikdə iki ifadə bərabərlik işarəsi ilə birləşir. Naməlumun elə qiymətini tapırıq ki, hər iki tərəfdə eyni ədəd alınsın.', 'განტოლებაში ორი გამოსახულება ტოლობის ნიშნით არის შეერთებული. უცნობისთვის ისეთ მნიშვნელობას ვეძებთ, რომ ორივე მხარეს ერთი და იგივე რიცხვი მივიღოთ.'),
      pair('Tənliyin hər iki tərəfinə eyni ədədi əlavə etmək, hər iki tərəfdən onu çıxmaq və ya hər iki tərəfi sıfırdan fərqli eyni ədədə vurmaq və bölmək həlli dəyişmir.', 'ორივე მხარეს ერთი და იმავე რიცხვის მიმატება ან გამოკლება, ასევე ორივე მხარის ერთსა და იმავე არანულოვან რიცხვზე გამრავლება ან გაყოფა ამონახსნს არ ცვლის.')
    ],
    example: pair('3x + 5 = 20. Hər iki tərəfdən 5 çıx: 3x = 15. Hər iki tərəfi 3-ə böl: x = 5. Yoxlama: 3 × 5 + 5 = 20.', '3x + 5 = 20. ორივე მხარეს გამოაკელი 5: 3x = 15. ორივე მხარე გაყავი 3-ზე: x = 5. შემოწმება: 3 × 5 + 5 = 20.'),
    tip: pair('Tapdığın qiyməti ilkin tənlikdə naməlumun yerinə yaz və bərabərliyi yoxla.', 'ნაპოვნი მნიშვნელობა საწყის განტოლებაში უცნობის ნაცვლად ჩასვი და ტოლობა შეამოწმე.'),
    questions: [
      question(pair('2x + 7 = 19. x neçədir?', '2x + 7 = 19. რის ტოლია x?'), shared('5', '6', '12', '13'), 1, pair('Hər iki tərəfdən 7 çıxanda 2x = 12 alınır. 12-ni 2-yə böl: x = 6.', 'ორივე მხარეს გამოაკელი 7 და მიიღებ 2x = 12-ს. გაყავი 12 ორზე: x = 6.')),
      question(pair('5x − 4 = 16 tənliyində −4 həddini aradan qaldırmaq üçün nə etməlisən?', 'რა უნდა გააკეთო 5x − 4 = 16 განტოლებაში −4 წევრის მოსაშორებლად?'), [
        pair('Hər iki tərəfdən 4 çıx', 'ორივე მხარეს გამოაკელი 4'), pair('Yalnız sağ tərəfə 4 əlavə et', 'მხოლოდ მარჯვენა მხარეს მიუმატე 4'),
        pair('Hər iki tərəfə 4 əlavə et', 'ორივე მხარეს მიუმატე 4'), pair('Hər iki tərəfi 4-ə böl', 'ორივე მხარე გაყავი 4-ზე')
      ], 2, pair('−4 + 4 = 0, buna görə 4-ü hər iki tərəfə əlavə edəndə 5x = 20 alınır.', '−4 + 4 = 0, ამიტომ ორივე მხარეს 4-ის მიმატებით მიიღებ 5x = 20-ს.')),
      question(pair('4(x − 2) = 12. x neçədir?', '4(x − 2) = 12. რის ტოლია x?'), shared('3', '4', '5', '6'), 2, pair('Əvvəl 4-ə böl: x − 2 = 3. Sonra hər iki tərəfə 2 əlavə et.', 'ჯერ გაყავი 4-ზე: x − 2 = 3. შემდეგ ორივე მხარეს მიუმატე 2.'))
    ]
  },
  {
    id: 'percentages', subject: 'math', icon: 'percent', color: 'gold', minutes: 7,
    title: pair('Faizlər', 'პროცენტები'),
    summary: pair('Hissənin payını, endirimi və qiymət dəyişməsini hesabla.', 'გამოთვალე ნაწილის წილი, ფასდაკლება და ფასის ცვლილება.'),
    notes: [
      pair('Faiz yüzdə bir hissəni bildirir. 25% = 25/100 = 0,25. Ədədin müəyyən faizini tapmaq üçün ədədi həmin onluq kəsrə vur.', 'პროცენტი მეასედ ნაწილს ნიშნავს. 25% = 25/100 = 0,25. რიცხვის გარკვეული პროცენტის საპოვნელად გაამრავლე ის შესაბამის ათწილადზე.'),
      pair('Hissənin bütövün neçə faizi olduğunu tapmaq üçün hissəni bütövə böl və 100-ə vur. Artımı və ya azalmanı hesablayanda ilkin qiyməti əsas götür.', 'იმის გასაგებად, თუ მთელის რამდენი პროცენტია ნაწილი, ნაწილი გაყავი მთელზე და გაამრავლე 100-ზე. ზრდის ან კლების გამოთვლისას საწყისი მნიშვნელობა აიღე საფუძვლად.')
    ],
    example: pair('80 lariyə satılan çantaya 15% endirim tətbiq olunur. Endirim 80 × 0,15 = 12 laridir. Yeni qiymət 80 − 12 = 68 laridir.', '80 ლარის ღირებულების ჩანთაზე 15%-იანი ფასდაკლებაა. ფასდაკლება 80 × 0,15 = 12 ლარია. ახალი ფასი 80 − 12 = 68 ლარია.'),
    tip: pair('Ardıcıl iki 10% endirim 20% endirim etmir. İkinci endirim artıq azalmış qiymətdən hesablanır.', 'ზედიზედ ორი 10%-იანი ფასდაკლება 20%-ს არ უდრის. მეორე ფასდაკლება უკვე შემცირებული ფასიდან გამოითვლება.'),
    questions: [
      question(pair('150-nin 20%-i neçədir?', 'რამდენია 150-ის 20%?'), shared('20', '30', '35', '120'), 1, pair('20% = 0,2; 150 × 0,2 = 30.', '20% = 0,2; 150 × 0,2 = 30.')),
      question(pair('30 şagirddən 12-si layihəsini bitirib. Bu, sinfin neçə faizidir?', '30 მოსწავლიდან 12-მა პროექტი დაასრულა. კლასის რამდენი პროცენტია ეს?'), shared('25%', '36%', '40%', '60%'), 2, pair('12-ni 30-a böl və 100-ə vur: 12 ÷ 30 × 100 = 40%.', 'გაყავი 12 30-ზე და გაამრავლე 100-ზე: 12 ÷ 30 × 100 = 40%.')),
      question(pair('50 larilik kitab 10% bahalaşdı. Yeni qiymət neçə laridir?', '50-ლარიანი წიგნი 10%-ით გაძვირდა. რამდენი ლარია ახალი ფასი?'), shared('45', '50', '55', '60'), 2, pair('50 × 0,1 = 5 lari artım. 50 + 5 = 55 lari.', 'მატება 50 × 0,1 = 5 ლარია. 50 + 5 = 55 ლარი.'))
    ]
  },
  {
    id: 'right-triangles', subject: 'math', icon: 'triangle', color: 'violet', minutes: 9,
    title: pair('Pifaqor teoremi', 'პითაგორას თეორემა'),
    summary: pair('Düzbucaqlı üçbucağın tərəfləri arasındakı əlaqədən istifadə et.', 'გამოიყენე მართკუთხა სამკუთხედის გვერდებს შორის კავშირი.'),
    notes: [
      pair('Düzbucaqlı üçbucaqda düz bucağı əmələ gətirən tərəflər katetlərdir. Düz bucağın qarşısındakı ən uzun tərəf hipotenuzdur.', 'მართკუთხა სამკუთხედში მართი კუთხის შემქმნელი გვერდები კათეტებია. მართი კუთხის მოპირდაპირე, ყველაზე გრძელი გვერდი ჰიპოტენუზაა.'),
      pair('Katetlər a və b, hipotenuz c olduqda a² + b² = c². Katetlər məlumdursa, onların kvadratları cəminin müsbət kvadrat kökü hipotenuzun uzunluğudur.', 'თუ კათეტებია a და b, ხოლო ჰიპოტენუზაა c, მაშინ a² + b² = c². როცა კათეტები ცნობილია, მათი კვადრატების ჯამის დადებითი კვადრატული ფესვი ჰიპოტენუზის სიგრძეა.')
    ],
    example: pair('Katetlər 6 sm və 8 sm-dir. c² = 36 + 64 = 100, deməli c = 10 sm.', 'კათეტებია 6 სმ და 8 სმ. c² = 36 + 64 = 100, ამიტომ c = 10 სმ.'),
    tip: pair('Kateti tapmaq üçün hipotenuzun kvadratından məlum katetin kvadratını çıx və kvadrat kök al.', 'კათეტის საპოვნელად ჰიპოტენუზის კვადრატს გამოაკელი ცნობილი კათეტის კვადრატი და ამოიღე კვადრატული ფესვი.'),
    questions: [
      question(pair('Katetlər 5 və 12-dir. Hipotenuz neçədir?', 'კათეტებია 5 და 12. რის ტოლია ჰიპოტენუზა?'), shared('13', '15', '17', '169'), 0, pair('5² + 12² = 169 və √169 = 13.', '5² + 12² = 169 და √169 = 13.')),
      question(pair('Hipotenuz 10, bir katet 6-dır. Digər katet neçədir?', 'ჰიპოტენუზაა 10, ერთი კათეტი კი 6. რის ტოლია მეორე კათეტი?'), shared('4', '7', '8', '16'), 2, pair('10² − 6² = 64. Axtarılan katet √64 = 8-dir.', '10² − 6² = 64. საძიებელი კათეტია √64 = 8.')),
      question(pair('Hansı tərəflər düzbucaqlı üçbucaq yaradır?', 'რომელი სიგრძეები ქმნის მართკუთხა სამკუთხედს?'), shared('2, 3, 4', '3, 4, 5', '4, 5, 6', '5, 6, 7'), 1, pair('3² + 4² = 9 + 16 = 25 = 5².', '3² + 4² = 9 + 16 = 25 = 5².'))
    ]
  },
  {
    id: 'speed', subject: 'physics', icon: 'speed', color: 'blue', minutes: 8,
    title: pair('Yol, zaman və sürət', 'მანძილი, დრო და სიჩქარე'),
    summary: pair('Orta sürəti hesabla və ölçü vahidlərini çevirməyi öyrən.', 'გამოთვალე საშუალო სიჩქარე და ისწავლე ერთეულების გადაყვანა.'),
    notes: [
      pair('Orta sürət gedilən bütün yolun sərf olunan bütün zamana nisbətidir: v = s/t. Dayanacaqlar səfər vaxtına daxildirsə, onları da nəzərə al.', 'საშუალო სიჩქარე გავლილი მთლიანი მანძილისა და დახარჯული სრული დროის შეფარდებაა: v = s/t. თუ გაჩერებები მგზავრობის დროის ნაწილია, ისინიც გაითვალისწინე.'),
      pair('Yolu tapmaq üçün s = v × t, zamanı tapmaq üçün t = s/v. 1 km = 1000 m və 1 saat = 3600 saniyə, buna görə km/saatı m/s-yə çevirmək üçün 3,6-ya böl.', 'მანძილის საპოვნელად გამოიყენე s = v × t, ხოლო დროისთვის — t = s/v. 1 კმ = 1000 მ და 1 საათი = 3600 წამი, ამიტომ კმ/სთ მ/წმ-ში გადასაყვანად გაყავი 3,6-ზე.')
    ],
    example: pair('Velosipedçi 24 km yolu 1,5 saata gedir. Orta sürəti 24 ÷ 1,5 = 16 km/saatdır.', 'ველოსიპედისტმა 24 კმ 1,5 საათში გაიარა. საშუალო სიჩქარეა 24 ÷ 1,5 = 16 კმ/სთ.'),
    tip: pair('0,5 saat 30 dəqiqədir. Hesablamadan əvvəl yol və zaman vahidlərini uyğunlaşdır.', '0,5 საათი 30 წუთია. გამოთვლამდე მანძილისა და დროის ერთეულები ერთმანეთს შეუსაბამე.'),
    questions: [
      question(pair('Avtobus 90 km yolu 2 saata gedir. Orta sürət neçə km/saatdır?', 'ავტობუსმა 90 კმ 2 საათში გაიარა. რამდენი კმ/სთ-ია საშუალო სიჩქარე?'), shared('30', '40', '45', '180'), 2, pair('90 km ÷ 2 saat = 45 km/saat.', '90 კმ ÷ 2 სთ = 45 კმ/სთ.')),
      question(pair('72 km/saat neçə m/s-dir?', 'რამდენი მ/წმ-ია 72 კმ/სთ?'), shared('10', '20', '30', '36'), 1, pair('72-ni 3,6-ya böl: 72 ÷ 3,6 = 20 m/s.', 'გაყავი 72 რიცხვზე 3,6: 72 ÷ 3,6 = 20 მ/წმ.')),
      question(pair('Qaçışçı orta hesabla 4 m/s sürətlə 60 saniyədə neçə metr gedir?', 'რამდენ მეტრს გაივლის მორბენალი 60 წამში, თუ მისი საშუალო სიჩქარეა 4 მ/წმ?'), shared('15', '64', '120', '240'), 3, pair('s = v × t = 4 × 60 = 240 m.', 's = v × t = 4 × 60 = 240 მ.'))
    ]
  },
  {
    id: 'density', subject: 'physics', icon: 'layers', color: 'green', minutes: 7,
    title: pair('Maddənin sıxlığı', 'ნივთიერების სიმკვრივე'),
    summary: pair('Kütlə və həcm əsasında sıxlığı müqayisə et.', 'შეადარე სიმკვრივე მასისა და მოცულობის მიხედვით.'),
    notes: [
      pair('Sıxlıq vahid həcmə düşən kütlədir: ρ = m/V. Həcmləri eyni olan iki cisimdən kütləsi böyük olanın orta sıxlığı da böyükdür.', 'სიმკვრივე მოცულობის ერთეულზე მოსული მასაა: ρ = m/V. ერთნაირი მოცულობის ორი სხეულიდან უფრო დიდი მასის მქონეს საშუალო სიმკვრივეც უფრო დიდი აქვს.'),
      pair('Sıxlığın SI vahidi kq/m³-dür. Kiçik nümunələr üçün q/sm³ daha rahatdır. 1 q/sm³ = 1000 kq/m³.', 'სიმკვრივის SI ერთეულია კგ/მ³. პატარა ნიმუშებისთვის გ/სმ³ უფრო მოხერხებულია. 1 გ/სმ³ = 1000 კგ/მ³.')
    ],
    example: pair('60 q kütləli cismin həcmi 20 sm³-dür. Sıxlıq 60 ÷ 20 = 3 q/sm³-dür.', '60 გ მასის სხეულის მოცულობა 20 სმ³-ია. სიმკვრივეა 60 ÷ 20 = 3 გ/სმ³.'),
    tip: pair('Kütləni hesablamaq üçün sıxlığı həcmə vur: m = ρV.', 'მასის გამოსათვლელად სიმკვრივე გაამრავლე მოცულობაზე: m = ρV.'),
    questions: [
      question(pair('80 q kütlə və 40 sm³ həcm üçün sıxlığın q/sm³ ilə qiyməti nədir?', 'რა არის 80 გ მასისა და 40 სმ³ მოცულობის სხეულის სიმკვრივის რიცხვითი მნიშვნელობა გ/სმ³-ში?'), shared('0,5', '2', '40', '120'), 1, pair('ρ = 80 ÷ 40 = 2 q/sm³.', 'ρ = 80 ÷ 40 = 2 გ/სმ³.')),
      question(pair('Ədədi qiyməti kq/m³ ilə tap: 2,5 q/sm³.', 'გამოსახე 2,5 გ/სმ³ კგ/მ³-ში.'), shared('25', '250', '1000', '2500'), 3, pair('1 q/sm³ = 1000 kq/m³, ona görə 2,5 × 1000 = 2500.', '1 გ/სმ³ = 1000 კგ/მ³, ამიტომ 2,5 × 1000 = 2500.')),
      question(pair('Sıxlıq 3 q/sm³, həcm 4 sm³-dür. Kütlə neçə qramdır?', 'სიმკვრივეა 3 გ/სმ³, მოცულობა კი 4 სმ³. რამდენი გრამია მასა?'), shared('0,75', '7', '12', '16'), 2, pair('m = ρV = 3 × 4 = 12 q.', 'm = ρV = 3 × 4 = 12 გ.'))
    ]
  },
  {
    id: 'water-cycle', subject: 'science', icon: 'droplet', color: 'blue', minutes: 6,
    title: pair('Suyun dövranı', 'წყლის წრებრუნვა'),
    summary: pair('Suyun səth, atmosfer və torpaq arasında necə hərəkət etdiyini öyrən.', 'გაიგე, როგორ გადაადგილდება წყალი ზედაპირს, ატმოსფეროსა და ნიადაგს შორის.'),
    notes: [
      pair('Günəşin enerjisi göllərdə, çaylarda və torpaqda olan suyun buxarlanmasına kömək edir. Bitkilər də yarpaqlarından su buxarı buraxır.', 'მზის ენერგია ხელს უწყობს წყლის აორთქლებას ტბებიდან, მდინარეებიდან და ნიადაგიდან. მცენარეებიც გამოყოფენ წყლის ორთქლს ფოთლებიდან.'),
      pair('Rütubətli hava soyuduqda su buxarının bir hissəsi damcılara çevrilir. Bu, kondensasiyadır. Bulud damcıları və ya buz kristalları kifayət qədər böyüdükdə yağıntı düşür. Su torpağa sıza, axıb çaylara qarışa və yenidən buxarlana bilər.', 'ტენიანი ჰაერის გაცივებისას წყლის ორთქლის ნაწილი წვეთებად იქცევა. ამას კონდენსაცია ეწოდება. როცა ღრუბელში წვეთები ან ყინულის კრისტალები საკმარისად იზრდება, ნალექი მოდის. წყალი შეიძლება ნიადაგში ჩაიჟონოს, მდინარეში ჩაედინოს ან ისევ აორთქლდეს.')
    ],
    example: pair('Soyuq stəkanın çölündə damcılar görünür. Havadakı su buxarı soyuq səthdə kondensasiya edib.', 'ცივი ჭიქის გარეთა ზედაპირზე წვეთები ჩნდება. ჰაერში არსებული წყლის ორთქლი ცივ ზედაპირზე კონდენსირდა.'),
    tip: pair('Buxarlanma mayedən qaza, kondensasiya qazdan mayeyə keçiddir.', 'აორთქლება თხევადი მდგომარეობიდან აირადში გადასვლაა, კონდენსაცია კი — აირადიდან თხევადში.'),
    questions: [
      question(pair('Günəşdə gölməçənin suyu azalır. Hansı proses baş verir?', 'მზეზე გუბეში წყალი იკლებს. რომელი პროცესი მიმდინარეობს?'), [
        pair('Donma', 'გაყინვა'), pair('Buxarlanma', 'აორთქლება'), pair('Kondensasiya', 'კონდენსაცია'), pair('Ərimə', 'დნობა')
      ], 1, pair('Maye suyun bir hissəsi su buxarına çevrilir.', 'თხევადი წყლის ნაწილი წყლის ორთქლად იქცევა.')),
      question(pair('Su buxarı maye damcılarına çevriləndə bu proses necə adlanır?', 'რა ეწოდება პროცესს, როცა წყლის ორთქლი თხევად წვეთებად იქცევა?'), [
        pair('Kondensasiya', 'კონდენსაცია'), pair('Sızma', 'ჩაჟონვა'), pair('Donma', 'გაყინვა'), pair('Buxarlanma', 'აორთქლება')
      ], 0, pair('Kondensasiyada su qaz halından maye halına keçir.', 'კონდენსაციისას წყალი აირადი მდგომარეობიდან თხევადში გადადის.')),
      question(pair('Hansı nümunə yağıntıdır?', 'რომელი მაგალითია ნალექი?'), [
        pair('Torpağa sızan su', 'ნიადაგში ჩაჟონილი წყალი'), pair('Stəkanın çölündəki damcılar', 'ჭიქის გარეთა ზედაპირზე გაჩენილი წვეთები'), pair('Buluddan düşən qar', 'ღრუბლიდან მოსული თოვლი'), pair('Dənizdən qalxan buxar', 'ზღვიდან ასული ორთქლი')
      ], 2, pair('Qar buluddan yerə düşən bərk yağıntıdır.', 'თოვლი მყარი ნალექია, რომელიც ღრუბლიდან მიწაზე ეცემა.'))
    ]
  },
  ...stemLessons,
  ...humanitiesLessons
];

const examSubjects = [...new Set(lessons.map(lesson => lesson.subject))];

export const reviews = examSubjects.flatMap(subject => {
  const group = lessons.filter(lesson => lesson.subject === subject);
  if (group.length < 2) return [];
  return [{
    id: 'review-' + subject, subject, icon: 'test', color: group[0].color,
    topics: group.map(lesson => lesson.title),
    questions: group.flatMap(lesson => lesson.questions)
  }];
});
