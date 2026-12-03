import { chapters } from './curriculum-core.js';

export const stemLessons = [
...chapters('math', `
fractions
Kəsrlər ~ წილადები
Müxtəlif məxrəcli kəsrləri topla. ~ შეკრიბე განსხვავებული მნიშვნელების მქონე წილადები.
Məxrəc bütövün neçə bərabər hissəyə bölündüyünü, surət isə neçə hissənin götürüldüyünü göstərir. ~ მნიშვნელი გვიჩვენებს, რამდენ ტოლ ნაწილად არის დაყოფილი მთელი, მრიცხველი კი — რამდენ ნაწილს ვიღებთ.
Toplamaq üçün kəsrləri ortaq məxrəcə gətir və surətləri topla. ~ შეკრებისას წილადები საერთო მნიშვნელზე დაიყვანე და მრიცხველები შეკრიბე.
1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2.
Məxrəcləri birbaşa toplama. ~ მნიშვნელები პირდაპირ არ შეკრიბო.
1/4 + 1/2 = ? | 3/4 | 2/6 | 1/8 | 1/2 = 2/4, deməli 1/4 + 2/4 = 3/4. ~ 1/2 = 2/4, ამიტომ 1/4 + 2/4 = 3/4.
6/9 kəsrinin sadə forması hansıdır? ~ რა არის 6/9-ის გამარტივებული ფორმა? | 2/3 | 3/2 | 1/3 | Surəti və məxrəci 3-ə böl. ~ მრიცხველი და მნიშვნელი გაყავი 3-ზე.
Hansı kəsr 3/5-ə bərabərdir? ~ რომელი წილადია 3/5-ის ტოლი? | 9/15 | 6/15 | 4/6 | Surət və məxrəc 3-ə vurulub. ~ მრიცხველი და მნიშვნელი გამრავლებულია 3-ზე.

ratios
Nisbət və tənasüb ~ შეფარდება და პროპორცია
Eyni nisbəti saxlamaqla miqdarı dəyiş. ~ შეცვალე რაოდენობა იმავე შეფარდების შენარჩუნებით.
a:b nisbəti a-nın b-yə bölünməsini ifadə edir. İki nisbətin bərabərliyinə tənasüb deyilir. ~ a:b შეფარდება ნიშნავს a-ს გაყოფას b-ზე. ორი შეფარდების ტოლობას პროპორცია ეწოდება.
Bir miqdar eyni nisbətlə artırsa, digərini də həmin əmsala vur. ~ როცა ერთი სიდიდე გარკვეული კოეფიციენტით იზრდება, მეორე სიდიდეც იმავე კოეფიციენტზე გაამრავლე.
2 stəkan una 3 stəkan su düşürsə, 6 stəkan una 9 stəkan su düşür. ~ თუ 2 ჭიქა ფქვილზე 3 ჭიქა წყალია საჭირო, 6 ჭიქა ფქვილზე 9 ჭიქა წყალი დაგჭირდება.
Müqayisə etdiyin vahidlərin ardıcıllığını saxla. ~ შეინარჩუნე შესადარებელი სიდიდეების თანმიმდევრობა.
12:18 nisbətini sadələşdir. ~ გაამარტივე 12:18 შეფარდება. | 2:3 | 3:2 | 6:7 | Hər iki ədədi 6-ya böl. ~ ორივე რიცხვი 6-ზე გაყავი.
3 dəftər 9 lariyədirsə, 5 dəftər neçə laridir? ~ თუ 3 რვეული 9 ლარი ღირს, რა ღირს 5 რვეული? | 15 | 12 | 18 | Hər dəftər 3 laridir. ~ ერთი რვეული 3 ლარი ღირს.
x/8 = 3/4. x neçədir? ~ x/8 = 3/4. რას უდრის x? | 6 | 3 | 12 | 3/4 = 6/8.

systems
Xətti tənliklər sistemi ~ წრფივი განტოლებების სისტემა
İki naməlumu toplama üsulu ilə tap. ~ ორი უცნობი შეკრების მეთოდით იპოვე.
Sistemin həlli hər iki tənliyi eyni anda ödəyən ədədlər cütüdür. ~ სისტემის ამონახსნია რიცხვთა წყვილი, რომელიც ორივე განტოლებას ერთდროულად აკმაყოფილებს.
Bir naməlumun əmsalları qarşılıqlıdırsa, tənlikləri tərəf-tərəfə toplayaraq onu yox et. ~ თუ უცნობის კოეფიციენტები მოპირდაპირეა, განტოლებები წევრ-წევრად შეკრიბე.
x + y = 7 və x − y = 1. Toplayanda 2x = 8, yəni x = 4 və y = 3. ~ x + y = 7 და x − y = 1. შეკრებით მიიღება 2x = 8, ანუ x = 4 და y = 3.
Cavabı hər iki ilkin tənlikdə yoxla. ~ პასუხი ორივე საწყის განტოლებაში შეამოწმე.
x + y = 10 və x − y = 4. x neçədir? ~ x + y = 10 და x − y = 4. რა არის x? | 7 | 3 | 14 | Toplayanda 2x = 14 alınır. ~ შეკრებით მიიღება 2x = 14.
x = 2 və x + y = 9. y neçədir? ~ x = 2 და x + y = 9. რა არის y? | 7 | 11 | 18 | 2 + y = 9, y = 7.
x + y = 5 və x − y = 1. Hansı (x,y) doğrudur? ~ x + y = 5 და x − y = 1. რომელი (x,y) არის ამონახსნი? | (3,2) | (2,3) | (4,1) | 3 + 2 = 5; 3 − 2 = 1.

quadratics
Kvadrat tənliklər ~ კვადრატული განტოლებები
Vuruqlara ayırmaqla kökləri tap. ~ იპოვე ფესვები მამრავლებად დაშლით.
Kvadrat tənliyin ən böyük qüvvəti 2-dir. İfadəni vuruqlara ayırdıqdan sonra hər vuruğu sıfıra bərabər edə bilərsən. ~ კვადრატულ განტოლებაში უცნობის უმაღლესი ხარისხია 2. მამრავლებად დაშლის შემდეგ თითოეული მამრავლი ნულს გაუტოლე.
Əgər A·B = 0-dırsa, A = 0 və ya B = 0 olmalıdır. ~ თუ A·B = 0, მაშინ A = 0 ან B = 0.
x² − 5x + 6 = (x − 2)(x − 3). Köklər 2 və 3-dür. ~ x² − 5x + 6 = (x − 2)(x − 3). ფესვებია 2 და 3.
İki kökü də ilkin ifadədə yoxla. ~ ორივე ფესვი საწყის გამოსახულებაში შეამოწმე.
x² − 9 = 0 tənliyinin kökləri hansılardır? ~ რა ფესვები აქვს x² − 9 = 0-ს? | −3, 3 | 0, 9 | −9, 9 | x² = 9 üçün həm 3, həm −3 uyğundur. ~ x² = 9-ს აკმაყოფილებს 3-იც და −3-იც.
(x − 1)(x + 5) = 0 üçün köklər hansıdır? ~ რა ფესვები აქვს (x − 1)(x + 5) = 0-ს? | 1, −5 | −1, 5 | 1, 5 | Hər vuruğu sıfıra bərabər et. ~ თითოეული მამრავლი ნულს გაუტოლე.
Neçə müxtəlif həqiqi kök var: (x − 4)² = 0? ~ რამდენი განსხვავებული ნამდვილი ფესვი აქვს (x − 4)² = 0-ს? | 1 | 0 | 2 | Hər iki eyni vuruq x = 4 verir. ~ ორივე ერთნაირი მამრავლი იძლევა x = 4-ს.

probability
Sadə ehtimal ~ მარტივი ალბათობა
Eyni imkanlı nəticələrdə əlverişli halları say. ~ თანაბრად შესაძლო შედეგებში დაითვალე ხელსაყრელი შემთხვევები.
Ehtimal 0 ilə 1 arasındadır. Bütün nəticələr eyni dərəcədə mümkündürsə, əlverişli nəticələrin sayını ümumi nəticələrin sayına böl. ~ ალბათობა 0-სა და 1-ს შორისაა. თანაბრად შესაძლო შედეგების დროს ხელსაყრელ შედეგთა რიცხვი ყველა შედეგის რიცხვზე გაყავი.
Hadisənin baş verməməsi ehtimalı 1 − P-dir. ~ მოვლენის არმოხდენის ალბათობაა 1 − P.
Adi zərdə cüt ədəd gəlməsinin ehtimalı 3/6 = 1/2-dir. ~ კამათელზე ლუწი რიცხვის მოსვლის ალბათობაა 3/6 = 1/2.
Bu sayma üsulunda nəticələrin eyni ehtimallı olmasını yoxla. ~ დათვლამდე გადაამოწმე, რომ შედეგები თანაბრად ალბათურია.
Adi zərdə 6 gəlməsinin ehtimalı nədir? ~ რა არის კამათელზე 6-ის მოსვლის ალბათობა? | 1/6 | 1/2 | 5/6 | Altı üzdən yalnız biri 6-dır. ~ ექვსი წახნაგიდან მხოლოდ ერთზე წერია 6.
P = 0,3 olarsa, əks hadisənin ehtimalı nədir? ~ თუ P = 0,3, რა არის საწინააღმდეგო მოვლენის ალბათობა? | 0,7 | 0,3 | 1,3 | 1 − 0,3 = 0,7.
3 qırmızı, 2 mavi topdan təsadüfi birini seçirsən. P(mavi) nədir? ~ 3 წითელი და 2 ლურჯი ბურთიდან შემთხვევით ერთს ირჩევ. რა არის P(ლურჯი)? | 2/5 | 3/5 | 2/3 | Beş topdan ikisi mavidir. ~ ხუთიდან ორი ბურთია ლურჯი.
`),
...chapters('math', `
sets
Çoxluqlar və kəsişmə ~ სიმრავლეები და თანაკვეთა
Bir neçə çoxluqdakı elementləri düzgün say. ~ სწორად დაითვალე რამდენიმე სიმრავლის ელემენტები.
Birləşmə ən azı bir çoxluqda olan elementləri bir yerə yığır. Kəsişmə yalnız hər ikisində olan elementləri saxlayır. ~ გაერთიანება აერთიანებს იმ ელემენტებს, რომლებიც ერთ სიმრავლეში მაინც არის. თანაკვეთა მხოლოდ ორივეში არსებულ ელემენტებს ტოვებს.
Birləşmənin ölçüsü üçün |A∪B| = |A| + |B| − |A∩B|. Beləcə ortaq elementlər iki dəfə sayılmır. ~ გაერთიანების ელემენტთა რიცხვია |A∪B| = |A| + |B| − |A∩B|. საერთო ელემენტები ორჯერ არ ითვლება.
A = {1,2}, B = {2,3}. Kəsişmə {2}, birləşmə {1,2,3}-dür. ~ A = {1,2}, B = {2,3}. თანაკვეთაა {2}, გაერთიანება კი {1,2,3}.
Üst-üstə düşən hissəni Venn diaqramında rənglə. ~ ვენის დიაგრამაზე საერთო ნაწილი გააფერადე.
{1,2,3} və {3,4} çoxluqlarının kəsişməsi? ~ რა არის {1,2,3} და {3,4} სიმრავლეების თანაკვეთა? | {3} | {4} | {1,2,3,4} | Yalnız 3 hər ikisinə daxildir. ~ მხოლოდ 3 ეკუთვნის ორივეს.
A-da 8, B-də 5, kəsişmədə 2 element var. Birləşmədə neçə element var? ~ A-ში 8, B-ში 5, თანაკვეთაში კი 2 ელემენტია. რამდენი ელემენტია გაერთიანებაში? | 11 | 13 | 15 | 8 + 5 − 2 = 11.
A və B ortaq element daşımırsa, kəsişmə nədir? ~ თუ A-სა და B-ს საერთო ელემენტი არ აქვს, რა არის თანაკვეთა? | Boş çoxluq ~ ცარიელი სიმრავლე | A-nın özü ~ თავად A | B-nin özü ~ თავად B | Kəsişməyə ortaq element daxil olur. ~ თანაკვეთაში მხოლოდ საერთო ელემენტი შედის.

inequalities
Xətti bərabərsizliklər ~ წრფივი უტოლობები
Mənfi ədədə böləndə işarənin istiqamətini dəyiş. ~ უარყოფით რიცხვზე გაყოფისას შეცვალე უტოლობის ნიშანი.
Hər iki tərəfə eyni ədədi əlavə etmək sıralamanı dəyişmir. Müsbət ədədə vurmaq və bölmək də istiqaməti saxlayır. ~ ორივე მხარეს ერთი და იმავე რიცხვის მიმატება რიგს არ ცვლის. დადებით რიცხვზე გამრავლება და გაყოფაც ნიშანს ინარჩუნებს.
Mənfi ədədə vuranda və ya böləndə işarəni çevir: < işarəsi > olur. ~ უარყოფით რიცხვზე გამრავლებისა და გაყოფისას ნიშანი შეაბრუნე: < იცვლება >-ით.
−2x < 8 bərabərsizliyində −2-yə böləndə x > −4 alınır. ~ −2x < 8 უტოლობაში −2-ზე გაყოფით მიიღება x > −4.
Sərhəd qiymətini və ondan bir qədər böyük və ya kiçik ədədi yoxla. ~ შეამოწმე სასაზღვრო და მასთან ახლოს მდებარე მნიშვნელობები.
x + 3 > 9 həlli? ~ x + 3 > 9-ის ამონახსნი? | x > 6 | x > 12 | x < 6 | Hər iki tərəfdən 3 çıx. ~ ორივე მხარეს გამოაკელი 3.
−3x ≥ 12 həlli? ~ −3x ≥ 12-ის ამონახსნი? | x ≤ −4 | x ≥ −4 | x ≥ 4 | −3-ə böləndə ≥ işarəsi ≤ olur. ~ −3-ზე გაყოფისას ≥ იცვლება ≤-ით.
x < 4 şərtini hansı ədəd ödəyir? ~ რომელი რიცხვი აკმაყოფილებს x < 4-ს? | 3 | 4 | 5 | İşarə sərtdir, 4 daxil deyil. ~ უტოლობა მკაცრია, ამიტომ 4 არ შედის.

functions
Funksiya və qrafik ~ ფუნქცია და გრაფიკი
Funksiyanın qiymətini və xətti qrafikin meylini hesabla. ~ გამოთვალე ფუნქციის მნიშვნელობა და წრფივი გრაფიკის დახრილობა.
Funksiya icazəli hər x qiymətinə yalnız bir nəticə təyin edir. f(2) 2 üçün çıxışı bildirir. ~ ფუნქცია თითოეულ დასაშვებ x-ს მხოლოდ ერთ შედეგს უსადაგებს. f(2) არის შედეგი x = 2-ისთვის.
y = mx + b xəttində m meyl, b isə y oxu ilə kəsişmə qiymətidir. ~ y = mx + b წრფეზე m დახრილობაა, b კი y ღერძთან გადაკვეთის მნიშვნელობა.
f(x) = 2x − 3 üçün f(4) = 5, y kəsişməsi −3-dür. ~ f(x) = 2x − 3-ისთვის f(4) = 5, y ღერძთან გადაკვეთის მნიშვნელობაა −3.
x və y koordinatlarını yazarkən onların yerini dəyişmə. ~ x და y კოორდინატების ჩაწერისას მათი რიგი არ შეცვალო.
f(x) = 3x + 2 üçün f(2) nədir? ~ f(x) = 3x + 2. რას უდრის f(2)? | 8 | 6 | 7 | 3 × 2 + 2 = 8.
y = −2x + 5 xəttinin meyli nədir? ~ რა დახრილობა აქვს y = −2x + 5 წრფეს? | −2 | 5 | 2 | Meyl x-in əmsalıdır. ~ დახრილობა x-ის კოეფიციენტია.
y = 4x − 1 xətti y oxunu harada kəsir? ~ სად კვეთს y = 4x − 1 წრფე y ღერძს? | (0,−1) | (−1,0) | (0,4) | y oxunda x = 0. ~ y ღერძზე x = 0.

statistics
Ədədi orta və median ~ საშუალო არითმეტიკული და მედიანა
Məlumatı iki fərqli mərkəz ölçüsü ilə təsvir et. ~ აღწერე მონაცემები ცენტრის ორი განსხვავებული საზომით.
Ədədi orta üçün qiymətləri topla və sayına böl. Median sıralanmış siyahının ortasıdır. ~ საშუალო არითმეტიკულისთვის მონაცემები შეკრიბე და რაოდენობაზე გაყავი. მედიანა დალაგებული სიის შუაშია.
Qiymətlərin sayı cütdürsə, median ortadakı iki qiymətin ədədi ortasıdır. ~ თუ რაოდენობა ლუწია, მედიანა შუაში მყოფი ორი მნიშვნელობის საშუალოა.
2, 4 və 12 üçün orta 6, median isə 4-dür. ~ 2-ის, 4-ისა და 12-ის საშუალოა 6, მედიანა კი 4.
Medianı tapmazdan əvvəl qiymətləri sırala. ~ მედიანის პოვნამდე მონაცემები დაალაგე.
2, 3, 7 üçün ədədi orta nədir? ~ რა არის 2-ის, 3-ისა და 7-ის საშუალო? | 4 | 3 | 12 | (2 + 3 + 7) ÷ 3 = 4.
4, 1, 8, 3 üçün median nədir? ~ რა არის 4-ის, 1-ის, 8-ისა და 3-ის მედიანა? | 3,5 | 4 | 8 | Sıra 1,3,4,8; ortadakı 3 və 4-dür. ~ რიგია 1,3,4,8; შუაშია 3 და 4.
Kənar bir çox böyük qiymət adətən hansına daha çox təsir edir? ~ ძალიან დიდი გამორჩეული მნიშვნელობა ჩვეულებრივ რაზე უფრო მოქმედებს? | Ədədi ortaya ~ საშუალო არითმეტიკულზე | Hər zaman mediana ~ ყოველთვის მედიანაზე | Heç birinə ~ არც ერთზე | Orta bütün qiymətlərin cəmindən asılıdır. ~ საშუალო ყველა მნიშვნელობის ჯამზეა დამოკიდებული.

vectors
Müstəvidə vektorlar ~ ვექტორები სიბრტყეზე
Vektorun komponentlərini topla və uzunluğunu tap. ~ შეკრიბე ვექტორების კომპონენტები და იპოვე სიგრძე.
Vektorun istiqaməti və uzunluğu olur. (x,y) komponentləri üfüqi və şaquli dəyişməni göstərir. ~ ვექტორს მიმართულება და სიგრძე აქვს. (x,y) კომპონენტები ჰორიზონტალურ და ვერტიკალურ ცვლილებებს გვიჩვენებს.
Toplama komponentlər üzrə aparılır. (x,y)-nin uzunluğu √(x² + y²)-dir. ~ შეკრება კომპონენტების მიხედვით სრულდება. (x,y)-ის სიგრძეა √(x² + y²).
(3,4) vektorunun uzunluğu √(9 + 16) = 5-dir. ~ (3,4) ვექტორის სიგრძეა √(9 + 16) = 5.
Mənfi komponent istiqaməti göstərir. Uzunluq mənfi ola bilməz. ~ უარყოფითი კომპონენტი მიმართულებას აღნიშნავს. სიგრძე უარყოფითი ვერ იქნება.
(2,3) + (4,−1) nədir? ~ რას უდრის (2,3) + (4,−1)? | (6,2) | (6,4) | (8,−3) | Komponentləri ayrıca topla. ~ კომპონენტები ცალ-ცალკე შეკრიბე.
(0,−4) vektorunun uzunluğu nədir? ~ რა არის (0,−4) ვექტორის სიგრძე? | 4 | −4 | 0 | √(0² + (−4)²) = 4.
3·(2,−1) nədir? ~ რას უდრის 3·(2,−1)? | (6,−3) | (5,2) | (6,1) | Hər komponenti 3-ə vur. ~ თითოეული კომპონენტი 3-ზე გაამრავლე.
`),
...chapters('physics', `
newton
Nyutonun ikinci qanunu ~ ნიუტონის მეორე კანონი
Xalis qüvvəni, kütləni və təcili əlaqələndir. ~ დააკავშირე ტოლქმედი ძალა, მასა და აჩქარება.
Nyutonun ikinci qanunu F = ma şəklindədir. Burada F cismə təsir edən qüvvələrin vektor cəmidir. ~ ნიუტონის მეორე კანონია F = ma. აქ F სხეულზე მოქმედი ძალების ვექტორული ჯამია.
Eyni qüvvə daha böyük kütləyə daha kiçik təcil verir. ~ ერთი და იგივე ძალა უფრო დიდ მასას ნაკლებ აჩქარებას აძლევს.
3 kq cismə 12 N xalis qüvvə təsir edir. a = 12/3 = 4 m/s². ~ 3 კგ მასის სხეულზე მოქმედებს 12 ნ ტოლქმედი ძალა. a = 12/3 = 4 მ/წმ².
Əks istiqamətli qüvvələrin işarələrini fərqli götür. ~ საპირისპირო მიმართულების ძალებს სხვადასხვა ნიშანი მიანიჭე.
5 kq cismin təcili 2 m/s²-dir. Xalis qüvvə neçə N-dur? ~ 5 კგ მასის სხეულის აჩქარებაა 2 მ/წმ². რამდენია ტოლქმედი ძალა ნიუტონებში? | 10 | 2,5 | 7 | F = ma = 5 × 2.
Sağa 8 N, sola 3 N təsir edir. Nəticə? ~ მარჯვნივ მოქმედებს 8 ნ, მარცხნივ 3 ნ. შედეგი? | Sağa 5 N ~ 5 ნ მარჯვნივ | Sola 5 N ~ 5 ნ მარცხნივ | Sağa 11 N ~ 11 ნ მარჯვნივ | Əks istiqamətlərdə 8 − 3 hesablanır. ~ საპირისპირო მიმართულებებისას გამოვაკლოთ: 8 − 3.
Qüvvə dəyişmədən kütlə ikiqat artır. Təcil necə dəyişir? ~ იგივე ძალისას მასა ორმაგდება. როგორ იცვლება აჩქარება? | Yarıya enir ~ ორჯერ მცირდება | İkiqat artır ~ ორმაგდება | Dəyişmir ~ არ იცვლება | a = F/m olduğuna görə təcil kütlə ilə tərs mütənasibdir. ~ a = F/m, ამიტომ აჩქარება მასის უკუპროპორციულია.

ohm
Om qanunu ~ ომის კანონი
Sadə dövrədə cərəyanı hesabla. ~ გამოთვალე დენის ძალა მარტივ წრედში.
Sabit temperaturda omik keçirici üçün U = IR. Gərginlik voltla, cərəyan amperlə, müqavimət isə omla ölçülür. ~ მუდმივ ტემპერატურაზე ომური გამტარისთვის U = IR. ძაბვა იზომება ვოლტებში, დენი — ამპერებში, წინაღობა — ომებში.
Ardıcıl qoşulmada eyni cərəyan keçir və müqavimətlər toplanır. ~ მიმდევრობით შეერთებულ ელემენტებში ერთი და იგივე დენი გადის, ხოლო წინაღობები იკრიბება.
6 V gərginlik və 3 Ω müqavimət üçün I = 6/3 = 2 A. ~ 6 ვ ძაბვისა და 3 Ω წინაღობისთვის I = 6/3 = 2 ა.
Tapmaq istədiyin dəyişənə görə düsturu çevir. ~ ფორმულა საძიებელი სიდიდის მიმართ ამოხსენი.
U = 12 V, R = 4 Ω. I = ? ~ U = 12 ვ, R = 4 Ω. I = ? | 3 A | 8 A | 48 A | I = U/R = 12/4.
Ardıcıl 2 Ω və 5 Ω necə birləşir? ~ რამდენია მიმდევრობით შეერთებული 2 Ω და 5 Ω წინაღობათა ჯამი? | 7 Ω | 3 Ω | 10 Ω | Ardıcıl birləşmədə müqavimətlər toplanır. ~ მიმდევრობით შეერთებისას წინაღობები იკრიბება.
I = 2 A və R = 6 Ω üçün U neçə voltdur? ~ I = 2 ა და R = 6 Ω. რამდენი ვოლტია U? | 12 | 3 | 8 | U = IR = 2 × 6.

energy
İş və güc ~ მუშაობა და სიმძლავრე
İşi yerdəyişmə, gücü zamanla əlaqələndir. ~ დააკავშირე მუშაობა გადაადგილებასთან, სიმძლავრე კი დროსთან.
Sabit qüvvə hərəkətlə eyni istiqamətdədirsə, iş W = Fs olur. İş coul ilə ölçülür. ~ თუ მუდმივი ძალა გადაადგილების მიმართულებით მოქმედებს, მუშაობაა W = Fs. მუშაობა იზომება ჯოულებში.
Orta güc P = W/t-dir. Bir vatt saniyədə bir coula bərabərdir. ~ საშუალო სიმძლავრეა P = W/t. ერთი ვატი წამში ერთი ჯოულია.
10 N qüvvə cismi 3 m itələyir. W = 30 J. Bu 5 s çəkərsə, P = 6 W. ~ 10 ნ ძალა სხეულს 3 მ-ით გადააადგილებს. W = 30 ჯ. თუ ამას 5 წმ სჭირდება, P = 6 ვტ.
İşlə gücün vahidlərini qarışdırma. ~ არ აურიო მუშაობისა და სიმძლავრის ერთეულები.
20 N qüvvə 2 m boyunca hərəkət istiqamətindədir. İş neçə J-dur? ~ 20 ნ ძალა მოძრაობის მიმართულებით 2 მ-ზე მოქმედებს. რამდენი ჯოულია მუშაობა? | 40 | 10 | 22 | W = 20 × 2 = 40 J.
60 J iş 3 saniyədə görülür. Güc neçə W-dur? ~ 60 ჯ მუშაობა 3 წამში სრულდება. რამდენი ვატია სიმძლავრე? | 20 | 180 | 63 | P = 60/3 = 20 W.
Cisim yerini dəyişmirsə, bu qüvvənin mexaniki işi nədir? ~ თუ სხეული არ გადაადგილდება, რა მუშაობას ასრულებს ძალა? | 0 J | 1 J | Qüvvəyə bərabərdir ~ ძალის ტოლია | s = 0 olduqda W = 0. ~ როცა s = 0, W = 0.
`),
...chapters('chemistry', `
atoms
Atomun quruluşu ~ ატომის აგებულება
Atom nömrəsini proton, neytron və elektronlarla əlaqələndir. ~ დააკავშირე ატომური ნომერი პროტონებთან, ნეიტრონებთან და ელექტრონებთან.
Atom nömrəsi Z protonların sayıdır. Neytral atomda elektronların sayı protonların sayına bərabərdir. ~ ატომური ნომერი Z პროტონების რიცხვია. ნეიტრალურ ატომში ელექტრონებისა და პროტონების რაოდენობა ტოლია.
Kütlə ədədi A nüvədəki proton və neytronların cəmidir. Eyni elementin izotoplarının Z-si eyni, A-sı fərqli ola bilər. ~ მასური რიცხვი A ბირთვში პროტონებისა და ნეიტრონების ჯამია. ერთი ელემენტის იზოტოპებს ერთნაირი Z და განსხვავებული A შეიძლება ჰქონდეთ.
Karbon-12-nin Z-si 6-dır. Neytron sayı 12 − 6 = 6-dır. ~ ნახშირბად-12-ის Z არის 6. ნეიტრონების რიცხვია 12 − 6 = 6.
İon əmələ gələndə adi kimyəvi prosesdə elektron sayı dəyişir, proton sayı yox. ~ იონის წარმოქმნისას ქიმიურ პროცესში ელექტრონების რიცხვი იცვლება, პროტონების კი არა.
Z = 8 və A = 16-dır. Neytron sayı? ~ Z = 8, A = 16. რამდენია ნეიტრონი? | 8 | 16 | 24 | A − Z = 16 − 8.
Neytral Z = 11 atomunda neçə elektron var? ~ რამდენი ელექტრონი აქვს ნეიტრალურ ატომს, როცა Z = 11? | 11 | 22 | 10 | Neytral atomun yükü sıfırdır. ~ ნეიტრალური ატომის მუხტი ნულის ტოლია.
İzotoplarda hansı göstərici eyni qalır? ~ რა რჩება უცვლელი ერთი ელემენტის იზოტოპებში? | Proton sayı ~ პროტონების რიცხვი | Neytron sayı ~ ნეიტრონების რიცხვი | Kütlə ədədi ~ მასური რიცხვი | Elementi protonların sayı müəyyənləşdirir. ~ ელემენტს განსაზღვრავს პროტონების რაოდენობა.

balance-reactions
Tənliklərin tarazlaşdırılması ~ ქიმიური ტოლობების გათანაბრება
Kimyəvi düsturları qoruyub əmsalları dəyiş. ~ შეცვალე კოეფიციენტები ფორმულების შეუცვლელად.
Reaksiyada atomlar yenidən düzülür. Kimyəvi tənliyin hər iki tərəfində hər elementin atom sayı bərabər olmalıdır. ~ რეაქციაში ატომები გადაჯგუფდება. ტოლობის ორივე მხარეს თითოეული ელემენტის ატომების რიცხვი თანაბარი უნდა იყოს.
Əmsal bütün düsturu vurur. İndeksi dəyişmək maddənin özünü dəyişdirir. ~ კოეფიციენტი მთელ ფორმულას ამრავლებს. ინდექსის შეცვლა თავად ნივთიერებას ცვლის.
2H₂ + O₂ → 2H₂O. Hər iki tərəfdə 4 H və 2 O atomu var. ~ 2H₂ + O₂ → 2H₂O. ორივე მხარეს არის 4 H და 2 O ატომი.
Hər elementi ayrıca say. ~ თითოეული ელემენტის ატომები ცალ-ცალკე დაითვალე.
3CO₂-də neçə oksigen atomu göstərilir? ~ რამდენ ჟანგბადის ატომს გამოსახავს 3CO₂? | 6 | 2 | 3 | Hər CO₂-də 2 O atomu var. ~ თითო CO₂-ში 2 O ატომია.
N₂ + 3H₂ → ?NH₃. Boşluğa hansı əmsal yazılır? ~ N₂ + 3H₂ → ?NH₃. რომელი კოეფიციენტია საჭირო? | 2 | 3 | 6 | 2NH₃-də 2 N və 6 H var. ~ 2NH₃-ში არის 2 N და 6 H.
Tarazlaşdırma zamanı nəyi dəyişmək olar? ~ რისი შეცვლა შეიძლება გათანაბრებისას? | Əmsalları ~ კოეფიციენტების | Düsturdakı indeksləri ~ ფორმულაში ინდექსების | Elementlərin işarələrini ~ ელემენტების სიმბოლოების | Əmsal maddə hissəciklərinin sayını dəyişir. ~ კოეფიციენტი ნაწილაკების რაოდენობას ცვლის.

acidity
Turşular, əsaslar və pH ~ მჟავები, ფუძეები და pH
pH şkalasında asidik və qələvi məhlulları ayır. ~ pH-ის სკალაზე განასხვავე მჟავე და ტუტე ხსნარები.
25 °C-də pH 7 neytral, 7-dən aşağı turş, 7-dən yuxarı isə qələvi mühiti göstərir. ~ 25 °C-ზე pH 7 ნეიტრალურია, 7-ზე ნაკლები მჟავეა, 7-ზე მეტი კი ტუტე.
pH loqarifmik şkaladır. Bir vahid azalma hidrogen ionlarının aktivliyində onqat artım deməkdir. ~ pH ლოგარითმული სკალაა. ერთი ერთეულით შემცირება წყალბადის იონების აქტივობის ათმაგ ზრდას ნიშნავს.
pH 3 olan məhlulun hidrogen ionu aktivliyi pH 4 olan məhluldan 10 dəfə böyükdür. ~ pH 3-ის ხსნარში წყალბადის იონების აქტივობა pH 4-ის ხსნართან შედარებით 10-ჯერ მეტია.
Aşağı pH daha turş mühit deməkdir. ~ დაბალი pH უფრო მჟავე გარემოს ნიშნავს.
pH 9 necə mühitdir? ~ როგორი გარემოა pH 9? | Qələvi ~ ტუტე | Turş ~ მჟავე | Neytral ~ ნეიტრალური | pH 9 neytral 7-dən böyükdür. ~ pH 9 ნეიტრალურ 7-ზე მეტია.
pH 5-dən 4-ə düşəndə H⁺ aktivliyi necə dəyişir? ~ pH 5-დან 4-მდე შემცირებისას როგორ იცვლება H⁺ აქტივობა? | 10 dəfə artır ~ 10-ჯერ იზრდება | 10 dəfə azalır ~ 10-ჯერ მცირდება | 2 dəfə artır ~ 2-ჯერ იზრდება | Bu şkalanın hər vahidi onqat nisbətdir. ~ სკალის თითო ერთეული ათმაგ სხვაობას შეესაბამება.
25 °C-də neytral pH neçədir? ~ რამდენია ნეიტრალური pH 25 °C-ზე? | 7 | 0 | 14 | Bu temperaturda pH 7 neytraldır. ~ ამ ტემპერატურაზე pH 7 ნეიტრალურია.
`),
...chapters('biology', `
cells
Hüceyrənin hissələri ~ უჯრედის ნაწილები
Orqanoidləri funksiyalarına görə ayır. ~ განასხვავე ორგანოიდები ფუნქციის მიხედვით.
Hüceyrə membranı maddələrin giriş-çıxışına nəzarət edir. Eukariot hüceyrələrdə nüvə genetik materialın böyük hissəsini saxlayır. ~ უჯრედის მემბრანა ნივთიერებების შესვლასა და გამოსვლას აკონტროლებს. ეუკარიოტულ უჯრედებში გენეტიკური მასალის დიდი ნაწილი ბირთვშია.
Ribosomlar zülal sintez edir. Fotosintez edən bitki hüceyrələrində xloroplastlar işıq enerjisini istifadə edir. ~ რიბოსომები ცილებს ასინთეზებს. ფოტოსინთეზისას მცენარის უჯრედებში ქლოროპლასტები სინათლის ენერგიას იყენებს.
Əzələ hüceyrələrinin çoxlu mitoxondrisi ola bilər, çünki yığılmaq üçün enerji tələb olunur. ~ კუნთის უჯრედებში შეიძლება ბევრი მიტოქონდრია იყოს, რადგან შეკუმშვას ენერგია სჭირდება.
Quruluşu onun gördüyü işlə birlikdə öyrən. ~ აგებულება მის ფუნქციასთან ერთად შეისწავლე.
Zülal sintezi harada gedir? ~ სად მიმდინარეობს ცილის სინთეზი? | Ribosomda ~ რიბოსომაში | Membranda ~ მემბრანაში | Hüceyrə divarında ~ უჯრედის კედელში | Ribosom amin turşularını birləşdirir. ~ რიბოსომა ამინომჟავებს აერთიანებს.
Fotosintez edən bitki hüceyrəsində əsas orqanoid hansıdır? ~ რომელი ორგანოიდი ასრულებს ფოტოსინთეზს მცენარის უჯრედში? | Xloroplast ~ ქლოროპლასტი | Nüvə ~ ბირთვი | Ribosom ~ რიბოსომა | İşıq enerjisinin istifadəsi xloroplastda baş verir. ~ სინათლის ენერგიის გამოყენება ქლოროპლასტში ხდება.
Maddələrin hüceyrəyə giriş-çıxışını nə tənzimləyir? ~ რა არეგულირებს ნივთიერებების შესვლასა და გამოსვლას? | Hüceyrə membranı ~ უჯრედის მემბრანა | Nüvəcik ~ ბირთვაკი | Xromosom ~ ქრომოსომა | Membran seçici keçiriciliyə malikdir. ~ მემბრანას შერჩევითი გამტარობა აქვს.

inheritance
Sadə irsiyyət ~ მარტივი მემკვიდრეობა
Bir gen üçün allellərin kombinasiyalarını qur. ~ ერთი გენისთვის ააგე ალელთა კომბინაციები.
Allellər genin fərqli variantlarıdır. Bu sadə modeldə hər valideyn bir allel ötürür. ~ ალელები გენის განსხვავებული ვარიანტებია. ამ მარტივ მოდელში თითო მშობელი ერთ ალელს გადასცემს.
Tam dominantlıqda Aa və AA eyni dominant fenotipi göstərə bilər, aa isə resessiv əlaməti göstərir. ~ სრული დომინირებისას Aa და AA შეიძლება ერთსა და იმავე დომინანტურ ფენოტიპს ავლენდეს, aa კი რეცესიულ ნიშანს.
Aa × aa çarpazlaşmasında mümkün nəsil genotipləri Aa və aa-dır, hər biri 1/2 ehtimallıdır. ~ Aa × aa შეჯვარებისას შთამომავლის შესაძლო გენოტიპებია Aa და aa, თითოეულის ალბათობაა 1/2.
Dominant allel sözünün mənası onun daha geniş yayıldığı deyil. ~ დომინანტური ალელი აუცილებლად უფრო გავრცელებული არ არის.
Aa hansı genotipdir? ~ როგორი გენოტიპია Aa? | Heteroziqot ~ ჰეტეროზიგოტური | Homoziqot ~ ჰომოზიგოტური | Allelsiz ~ ალელების გარეშე | Aa iki fərqli allel daşıyır. ~ Aa ორი განსხვავებული ალელის მატარებელია.
Aa × Aa üçün aa ehtimalı nədir? ~ Aa × Aa შეჯვარებისას რა ალბათობით მიიღება aa? | 1/4 | 1/2 | 3/4 | AA, Aa, Aa və aa-dan yalnız biri aa-dır. ~ ოთხი კომბინაციიდან მხოლოდ ერთია aa.
AA valideyn balasına hansı alleli ötürə bilər? ~ რომელი ალელი შეიძლება გადასცეს AA მშობელმა შთამომავალს? | Yalnız A ~ მხოლოდ A | Yalnız a ~ მხოლოდ a | A və ya a ~ A ან a | Hər iki alleli A-dır. ~ მისი ორივე ალელი A-ა.

food-web
Qida zənciri və enerji ~ კვებითი ჯაჭვი და ენერგია
Enerjinin istehsalçıdan istehlakçıya ötürülməsini izlə. ~ მიჰყევი ენერგიის გადაცემას მწარმოებლიდან მომხმარებლამდე.
İstehsalçılar, məsələn yaşıl bitkilər, işıqdan istifadə edərək üzvi maddə yaradır. İstehlakçılar başqa orqanizmlərlə qidalanır. ~ მწარმოებლები, მაგალითად მწვანე მცენარეები, სინათლის გამოყენებით ქმნიან ორგანულ ნივთიერებებს. მომხმარებლები სხვა ორგანიზმებით იკვებებიან.
Qida zəncirinin oxu enerji və maddənin qidadan onu yeyən orqanizmə keçməsini göstərir. Enerjinin bir hissəsi istilik kimi yayılır. ~ კვებითი ჯაჭვის ისარი მიუთითებს, რომ ენერგია და ნივთიერება საკვებიდან მის მომხმარებელში გადადის. ენერგიის ნაწილი სითბოს სახით იფანტება.
Ot → çəyirtkə → quş. Çəyirtkə birinci dərəcəli istehlakçıdır. ~ ბალახი → კალია → ფრინველი. კალია პირველი რიგის მომხმარებელია.
Maddələr dövr edir, enerji isə qida zəncirindən keçir. ~ ნივთიერებები წრებრუნვაში მონაწილეობს, ენერგია კი კვებით ჯაჭვში გადადის.
Ot → dovşan → tülkü zəncirində istehsalçı hansıdır? ~ ბალახი → კურდღელი → მელა. რომელია მწარმოებელი? | Ot ~ ბალახი | Dovşan ~ კურდღელი | Tülkü ~ მელა | Ot üzvi maddəni fotosintezlə hazırlayır. ~ ბალახი ორგანულ ნივთიერებას ფოტოსინთეზით ქმნის.
Qida zəncirində ox nəyi göstərir? ~ რას გვიჩვენებს ისარი კვებით ჯაჭვში? | Enerjinin keçdiyi istiqaməti ~ ენერგიის გადაცემის მიმართულებას | Bədən ölçüsünü ~ სხეულის ზომას | Orqanizmin yaşını ~ ორგანიზმის ასაკს | Ox qidadan istehlakçıya yönəlir. ~ ისარი საკვებიდან მომხმარებლისკენ არის მიმართული.
Parçalayıcılar hansı işi görür? ~ რას აკეთებენ დამშლელები? | Ölü üzvi maddəni parçalayır ~ მკვდარ ორგანულ ნივთიერებას შლის | Günəş işığı yaradır ~ მზის სინათლეს ქმნის | Hər zaman heyvan ovlayır ~ ყოველთვის ცხოველებზე ნადირობს | Parçalanma maddələrin dövranına kömək edir. ~ დაშლა ხელს უწყობს ნივთიერებათა წრებრუნვას.
`),
...chapters('geography', `
map-scale
Xəritə miqyası ~ რუკის მასშტაბი
Xəritədəki uzunluğu Yer səthindəki məsafəyə çevir. ~ რუკაზე გაზომილი სიგრძე რეალურ მანძილად გადაიყვანე.
1:100 000 miqyası xəritədə 1 sm-in gerçəklikdə 100 000 sm olduğunu bildirir. ~ მასშტაბი 1:100 000 ნიშნავს, რომ რუკაზე 1 სმ სინამდვილეში 100 000 სმ-ია.
100 000 sm = 1 km. Miqyas xətkeşi də eyni çevirməni qrafik şəkildə göstərir. ~ 100 000 სმ = 1 კმ. ხაზოვანი მასშტაბი ამავე გარდაქმნას გრაფიკულად აჩვენებს.
1:200 000 xəritəsində 3 sm məsafə 6 km-dir. ~ 1:200 000 მასშტაბის რუკაზე 3 სმ 6 კმ-ს შეესაბამება.
Miqyasın hər iki tərəfi əvvəlcə eyni vahiddədir. ~ მასშტაბის ორივე მხარე თავდაპირველად ერთსა და იმავე ერთეულშია.
1:50 000 xəritəsində 2 sm neçə km-dir? ~ 1:50 000 მასშტაბის რუკაზე 2 სმ რამდენი კმ-ია? | 1 | 10 | 0,1 | 100 000 sm bir kilometrdir. ~ 100 000 სმ ერთი კილომეტრია.
1:100 000 xəritəsində 4 km neçə sm-dir? ~ 1:100 000 მასშტაბის რუკაზე 4 კმ რამდენი სმ-ია? | 4 | 40 | 0,4 | Bu miqyasda 1 sm bir kilometrdir. ~ ამ მასშტაბზე 1 სმ ერთი კილომეტრია.
Hansı miqyas daha çox yerli detal göstərməyə uyğundur? ~ რომელი მასშტაბია უკეთესი ადგილობრივი დეტალებისთვის? | 1:10 000 | 1:1 000 000 | 1:10 000 000 | Daha kiçik məxrəc xəritədə eyni obyekt üçün daha çox yer ayırır. ~ პატარა მნიშვნელისას იმავე ობიექტს რუკაზე მეტი ადგილი ეთმობა.

coordinates
Coğrafi koordinatlar ~ გეოგრაფიული კოორდინატები
Enlik və uzunluqla nöqtəni müəyyən et. ~ განსაზღვრე წერტილი განედითა და გრძედით.
Enlik ekvatordan şimala və ya cənuba bucaq məsafəsidir. Ekvatorda enlik 0°-dir. ~ განედი ეკვატორიდან ჩრდილოეთით ან სამხრეთით კუთხური მანძილია. ეკვატორის განედია 0°.
Uzunluq başlanğıc meridianından şərqə və ya qərbə ölçülür. Qrinviç meridianı 0° uzunluqdadır. ~ გრძედი საწყისი მერიდიანიდან აღმოსავლეთით ან დასავლეთით იზომება. გრინვიჩის მერიდიანის გრძედი 0°-ია.
40° şimal enliyi, 45° şərq uzunluğu şimal və şərq yarımkürələrindədir. ~ ჩრდილოეთის 40° განედი და აღმოსავლეთის 45° გრძედი ჩრდილოეთ და აღმოსავლეთ ნახევარსფეროებშია.
Əvvəl enliyi, sonra uzunluğu oxu. ~ ჯერ განედი წაიკითხე, შემდეგ გრძედი.
Ekvatorda enlik neçə dərəcədir? ~ რა განედი აქვს ეკვატორს? | 0° | 90° | 180° | Enliyin başlanğıc xətti ekvatordur. ~ განედი ეკვატორიდან აითვლება.
30° cənub enliyi, 20° qərb uzunluğu hansı yarımkürələrdədir? ~ სამხრეთის 30° განედი და დასავლეთის 20° გრძედი რომელ ნახევარსფეროებშია? | Cənub və qərb ~ სამხრეთ და დასავლეთ | Şimal və qərb ~ ჩრდილოეთ და დასავლეთ | Cənub və şərq ~ სამხრეთ და აღმოსავლეთ | İşarələr yarımkürələri birbaşa bildirir. ~ მიმართულებები პირდაპირ მიუთითებს ნახევარსფეროებზე.
Uzunluq hansı xəttdən ölçülür? ~ რომელი ხაზიდან აითვლება გრძედი? | Başlanğıc meridianı ~ საწყისი მერიდიანიდან | Ekvator ~ ეკვატორიდან | Şimal qütbü ~ ჩრდილოეთ პოლუსიდან | Başlanğıc meridianı 0° uzunluqdur. ~ საწყისი მერიდიანის გრძედია 0°.

climate
Hava və iqlim ~ ამინდი და კლიმატი
Qısamüddətli müşahidə ilə uzunmüddətli göstəricini fərqləndir. ~ განასხვავე მოკლევადიანი დაკვირვება გრძელვადიანი მაჩვენებლისგან.
Hava müəyyən yer və vaxtda atmosferin vəziyyətidir. İqlim uzun dövr üzrə səciyyəvi göstəricilər və dəyişkənlikdir. ~ ამინდი მოცემულ ადგილას და დროს ატმოსფეროს მდგომარეობაა. კლიმატი ხანგრძლივი პერიოდისთვის დამახასიათებელი მაჩვენებლები და ცვალებადობაა.
Hündürlük, coğrafi enlik və su hövzəsinə yaxınlıq iqlimə təsir göstərə bilər. ~ კლიმატზე შეიძლება გავლენა მოახდინოს სიმაღლემ, განედმა და წყლის აუზთან სიახლოვემ.
«Bu gün yağış yağır» hava məlumatıdır. «Otuz il ərzində qışlar adətən rütubətli olub» iqlim göstəricisidir. ~ „დღეს წვიმს“ ამინდის აღწერაა. „ოცდაათი წლის განმავლობაში ზამთარი ჩვეულებრივ ნოტიო იყო“ კლიმატის აღწერაა.
Bir günü bütün dövr üçün ölçü götürmə. ~ ერთი დღის მიხედვით მთელ პერიოდზე ნუ იმსჯელებ.
Bu səhər güclü külək əsdi. Bu nədir? ~ დღეს დილით ძლიერი ქარი ქროდა. რას აღწერს ეს? | Hava ~ ამინდს | İqlim norması ~ კლიმატურ ნორმას | Xəritə miqyası ~ რუკის მასშტაბს | Cümlə yalnız bir vaxtı təsvir edir. ~ წინადადება დროის ერთ მონაკვეთს აღწერს.
İqlimi öyrənmək üçün hansı müşahidə daha uyğundur? ~ რომელი დაკვირვებაა უკეთესი კლიმატის შესასწავლად? | Uzunillik yağıntı sırası ~ ნალექების მრავალწლიანი მონაცემები | Bu günün temperaturu ~ დღევანდელი ტემპერატურა | Bir saatlıq külək ~ ერთი საათის ქარი | İqlim uzunmüddətli göstəricilərlə öyrənilir. ~ კლიმატი გრძელვადიანი მონაცემებით შეისწავლება.
Dağda havanın temperaturuna təsir edən hansı amil dəyişib? ~ რომელი ფაქტორი იცვლება მთაში და შეიძლება ტემპერატურაზე იმოქმედოს? | Hündürlük ~ სიმაღლე | Meridianın adı ~ მერიდიანის სახელწოდება | Həftənin günü ~ კვირის დღე | Hündürlük temperatur rejiminə təsir edə bilər. ~ სიმაღლემ შეიძლება გავლენა მოახდინოს ტემპერატურის რეჟიმზე.
`)
];
