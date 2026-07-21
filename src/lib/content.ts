export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
};

export type FillBlankQuestion = {
  sentence: string; // use ___ as the blank marker
  answer: string;
  hint?: string;
};

export type MatchPair = {
  left: string;
  right: string;
};

export type Activity =
  | { type: "quiz"; title: string; questions: QuizQuestion[] }
  | { type: "fillblank"; title: string; questions: FillBlankQuestion[] }
  | { type: "match"; title: string; pairs: MatchPair[] };

export type Unit = {
  number: number;
  title: string;
  topic: {
    intro: string;
    paragraphs: string[];
  } | null; // null = henüz içerik eklenmedi (yakında)
  activities: Activity[];
};

export type Teacher = {
  name: string;
  branch: string;
  description: string;
  skin: string;
  hair: string;
  outfit: string;
  accent: string;
};

export type Subject = {
  slug: "resim" | "matematik" | "beden" | "turkce" | "ingilizce";
  name: string;
  teacher: Teacher;
  units: Unit[];
};

export const TEACHERS: Record<Subject["slug"], Teacher> = {
  ingilizce: {
    name: "Elif Öğretmen",
    branch: "İngilizce",
    description:
      "Kısa sarı saçlı, yuvarlak gözlüklü, mavi-sarı çizgili gömlek giyen, beyaz tenli, ela gözlü, enerjik ve neşeli İngilizce öğretmeni.",
    skin: "#ffe0bd",
    hair: "#e8c56a",
    outfit: "#3d5a80",
    accent: "#ffd166",
  },
  resim: {
    name: "Dilara Öğretmen",
    branch: "Resim",
    description:
      "Uzun dalgalı kızıl saçlı, rengarenk bol bir elbise giyen, mavi gözlü, sevimli ve enerjik resim öğretmeni.",
    skin: "#ffe0bd",
    hair: "#c1440e",
    outfit: "#e63946",
    accent: "#ffb703",
  },
  matematik: {
    name: "Hakan Öğretmen",
    branch: "Matematik",
    description:
      "Kahverengi kıvırcık saçlı, mavi tişört ve açık mavi pantolon üzerine beyaz önlük giyen, elinde bilgisayar çantası ve cetvelleri olan düzenli matematik öğretmeni.",
    skin: "#c68642",
    hair: "#3b2417",
    outfit: "#457b9d",
    accent: "#ffffff",
  },
  beden: {
    name: "Cengiz Öğretmen",
    branch: "Beden Eğitimi",
    description:
      "55 yaşında, saçları beyazlamış ve önden dökülmüş, kısa boylu, beyaz tişört ve siyah eşofman giyen tonton beden eğitimi öğretmeni.",
    skin: "#8d5524",
    hair: "#e5e5e5",
    outfit: "#111111",
    accent: "#ffffff",
  },
  turkce: {
    name: "Ezgi Öğretmen",
    branch: "Türkçe",
    description:
      "Kıvırcık saçlı, ekose etek ve kahverengi sıfır kol tişört giyen, yeşil gözlü, biraz titiz Türkçe öğretmeni.",
    skin: "#ffe0bd",
    hair: "#2b1b0e",
    outfit: "#6a4c93",
    accent: "#d4a373",
  },
};

export const SUBJECTS: Subject[] = [
  {
    slug: "matematik",
    name: "Matematik",
    teacher: TEACHERS.matematik,
    units: [
      {
        number: 1,
        title: "🔢 Doğal Sayılar ve Basamak Değeri",
        topic: {
          intro:
            "Hakan Öğretmen: \"Merhaba! Bugün büyük sayıları okumayı ve basamak değerlerini öğreneceğiz. Hazırsan başlayalım.\"",
          paragraphs: [
            "Bir sayıdaki her rakamın bulunduğu yere göre bir değeri vardır. Buna basamak değeri denir. Örneğin 528 sayısında 5 rakamı yüzler basamağındadır ve değeri 500'dür.",
            "528 sayısını basamaklarına ayıralım: 5 → Yüzler basamağı (500), 2 → Onlar basamağı (20), 8 → Birler basamağı (8). Bu sayıyı 500 + 20 + 8 şeklinde de yazabiliriz, buna 'çözümleme' denir.",
            "Bir sayıyı büyükten küçüğe sıralarken önce basamak sayısına, basamak sayıları eşitse soldan sağa doğru rakamlara bakılır. Örneğin 4521, 452'den büyüktür çünkü 4 basamaklıdır.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🔢 Basamak Değeri Testi",
            questions: [
              {
                question: "528 sayısında 5 rakamının basamak değeri kaçtır?",
                options: ["5", "50", "500", "5000"],
                correctIndex: 2,
              },
              {
                question: "3742 sayısında binler basamağındaki rakam hangisidir?",
                options: ["3", "7", "4", "2"],
                correctIndex: 0,
              },
              {
                question: "Aşağıdakilerden hangisi en büyük sayıdır?",
                options: ["987", "1023", "999", "890"],
                correctIndex: 1,
              },
              {
                question: "600 + 40 + 3 sayısı hangisidir?",
                options: ["6043", "643", "460", "634"],
                correctIndex: 1,
              },
              {
                question: "2145 sayısında yüzler basamağındaki rakamın değeri kaçtır?",
                options: ["1", "100", "10", "1000"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🔢 Sayıları Tamamla",
            questions: [
              { sentence: "347 sayısında 3 rakamının basamak değeri ___ dır.", answer: "300" },
              { sentence: "500 + 30 + 6 sayısı ___ olarak yazılır.", answer: "536" },
              { sentence: "1250 sayısında binler basamağındaki rakam ___ dır.", answer: "1" },
              { sentence: "742 sayısında birler basamağındaki rakam ___ dır.", answer: "2" },
            ],
          },
          {
            type: "match",
            title: "🔢 Sayı Eşleştirme",
            pairs: [
              { left: "400 + 20 + 5", right: "425" },
              { left: "700 + 8", right: "708" },
              { left: "900 + 90 + 9", right: "999" },
              { left: "100 + 6", right: "106" },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "🍕 Kesirler",
        topic: {
          intro:
            "Hakan Öğretmen: \"Bugün bir bütünü parçalara bölmeyi, yani kesirleri öğreneceğiz. Elinde bir pizza olduğunu hayal et!\"",
          paragraphs: [
            "Bir bütün eşit parçalara bölündüğünde her parçaya kesir denir. Kesirde üstteki sayıya pay, alttaki sayıya payda denir. Payda, bütünün kaç eşit parçaya bölündüğünü gösterir.",
            "Örneğin bir pizza 4 eşit dilime bölünmüşse ve sen 1 dilim yediysen 1/4'ünü (dörtte bir) yemişsindir. Burada 1 pay, 4 paydadır.",
            "Paydası aynı olan kesirlerde payı büyük olan kesir daha büyüktür. Örneğin 3/5, 2/5'ten büyüktür çünkü aynı büyüklükteki parçalardan 3 tane, 2 taneden fazladır.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🍕 Kesirler Testi",
            questions: [
              {
                question: "Bir kesirde alttaki sayıya ne denir?",
                options: ["Pay", "Payda", "Bölüm", "Toplam"],
                correctIndex: 1,
              },
              {
                question: "Bir pasta 8 eşit parçaya bölünüp 3 parçası yenirse, yenen kısım hangi kesirle gösterilir?",
                options: ["3/8", "8/3", "5/8", "3/5"],
                correctIndex: 0,
              },
              {
                question: "Aşağıdakilerden hangisi daha büyüktür?",
                options: ["2/6", "4/6", "1/6", "3/6"],
                correctIndex: 1,
              },
              {
                question: "\"Yarım\" ifadesi hangi kesri gösterir?",
                options: ["1/3", "1/4", "1/2", "2/2"],
                correctIndex: 2,
              },
              {
                question: "1/4 kesrinde pay hangisidir?",
                options: ["4", "1", "3", "2"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🍕 Kesirleri Tamamla",
            questions: [
              { sentence: "Bir kesirde üstteki sayıya ___ denir.", answer: "pay" },
              { sentence: "\"Çeyrek\" ifadesi 1/___ kesrini gösterir.", answer: "4" },
              { sentence: "6 eşit parçaya bölünmüş bir bütünün 5 parçası 5/___ ile gösterilir.", answer: "6" },
              { sentence: "3/4 kesrinde payda ___ dır.", answer: "4" },
            ],
          },
          {
            type: "match",
            title: "🍕 Kesirleri Eşleştir",
            pairs: [
              { left: "1/2", right: "Yarım" },
              { left: "1/4", right: "Çeyrek" },
              { left: "1/3", right: "Üçte bir" },
              { left: "3/4", right: "Dörtte üç" },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "📐 Alan ve Çevre",
        topic: {
          intro:
            "Hakan Öğretmen: \"Son ünitemizde bir şeklin etrafını ve içini ölçmeyi öğreneceğiz: çevre ve alan!\"",
          paragraphs: [
            "Çevre, bir şeklin tüm kenarlarının uzunluklarının toplamıdır. Bir dikdörtgenin çevresini bulmak için: Çevre = (Uzun kenar + Kısa kenar) x 2.",
            "Alan, bir şeklin kapladığı yüzeyin ölçüsüdür. Bir dikdörtgenin alanını bulmak için: Alan = Uzun kenar x Kısa kenar.",
            "Bir karenin tüm kenarları eşit olduğu için karenin çevresi = kenar x 4, alanı ise = kenar x kenar şeklinde hesaplanır.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "📐 Alan ve Çevre Testi",
            questions: [
              {
                question: "Kenarları 5 cm olan bir karenin çevresi kaç cm'dir?",
                options: ["10", "15", "20", "25"],
                correctIndex: 2,
              },
              {
                question: "Kenarları 4 cm olan bir karenin alanı kaç cm²'dir?",
                options: ["8", "12", "16", "20"],
                correctIndex: 2,
              },
              {
                question: "Kenarları 6 cm ve 3 cm olan bir dikdörtgenin çevresi kaç cm'dir?",
                options: ["9", "18", "24", "36"],
                correctIndex: 1,
              },
              {
                question: "Kenarları 7 cm ve 2 cm olan bir dikdörtgenin alanı kaç cm²'dir?",
                options: ["9", "14", "18", "21"],
                correctIndex: 1,
              },
              {
                question: "Bir şeklin kapladığı yüzeyin ölçüsüne ne denir?",
                options: ["Çevre", "Kenar", "Alan", "Köşe"],
                correctIndex: 2,
              },
            ],
          },
          {
            type: "fillblank",
            title: "📐 Alan ve Çevreyi Tamamla",
            questions: [
              { sentence: "Bir şeklin tüm kenarlarının toplamına ___ denir.", answer: "çevre" },
              { sentence: "Kenarları 3 cm olan bir karenin çevresi ___ cm dir.", answer: "12" },
              { sentence: "Kenarları 5 cm olan bir karenin alanı ___ cm² dir.", answer: "25" },
              { sentence: "Dikdörtgenin alanı, uzun kenar ile kısa kenarın ___ ile bulunur.", answer: "çarpımı" },
            ],
          },
          {
            type: "match",
            title: "📐 Alan-Çevre Eşleştirme",
            pairs: [
              { left: "Kare çevresi", right: "Kenar x 4" },
              { left: "Kare alanı", right: "Kenar x Kenar" },
              { left: "Dikdörtgen alanı", right: "Uzun x Kısa Kenar" },
              { left: "Dikdörtgen çevresi", right: "(Uzun + Kısa) x 2" },
            ],
          },
        ],
      },
      {
        number: 4,
        title: "✖️ Çarpma ve Bölme",
        topic: {
          intro:
            "Hakan Öğretmen: \"Şimdi süper güçlü bir işlem öğreneceğiz: çarpma! Sonra da onun tersini, bölmeyi.\"",
          paragraphs: [
            "Çarpma işlemi, bir sayıyı belirli bir sayı kadar tekrar tekrar toplamanın kısa yoludur. Örneğin 4 x 3, 4'ü 3 kere toplamak demektir: 4 + 4 + 4 = 12.",
            "Bölme işlemi ise bir bütünü eşit parçalara ayırmaktır. Örneğin 12 elmayı 3 arkadaşa eşit paylaştırırsak her birine 12 ÷ 3 = 4 elma düşer.",
            "Çarpma ve bölme birbirinin tersidir: 4 x 3 = 12 ise, 12 ÷ 3 = 4 ve 12 ÷ 4 = 3 olur. Çarpım tablosunu bilmek bölme yapmayı da kolaylaştırır.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "✖️ Çarpma Bölme Testi",
            questions: [
              {
                question: "6 x 4 işleminin sonucu kaçtır?",
                options: ["20", "24", "28", "18"],
                correctIndex: 1,
              },
              {
                question: "20 elmayı 4 arkadaşa eşit paylaştırırsak her birine kaç elma düşer?",
                options: ["4", "5", "6", "8"],
                correctIndex: 1,
              },
              {
                question: "7 x 3 işleminin sonucu kaçtır?",
                options: ["18", "21", "24", "27"],
                correctIndex: 1,
              },
              {
                question: "36 ÷ 6 işleminin sonucu kaçtır?",
                options: ["5", "6", "7", "8"],
                correctIndex: 1,
              },
              {
                question: "Çarpma işlemi aslında hangi işlemin kısa yoludur?",
                options: ["Çıkarma", "Tekrarlı toplama", "Bölme", "Karşılaştırma"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "✖️ İşlemleri Tamamla",
            questions: [
              { sentence: "5 x 5 işleminin sonucu ___ dır.", answer: "25" },
              { sentence: "9 x 2 işleminin sonucu ___ dır.", answer: "18" },
              { sentence: "24 ÷ 8 işleminin sonucu ___ dır.", answer: "3" },
              { sentence: "Bir bütünü eşit parçalara ayırma işlemine ___ denir.", answer: "bölme" },
            ],
          },
          {
            type: "match",
            title: "✖️ İşlemleri Eşleştir",
            pairs: [
              { left: "3 x 3", right: "9" },
              { left: "8 x 2", right: "16" },
              { left: "15 ÷ 3", right: "5" },
              { left: "10 ÷ 2", right: "5" },
            ],
          },
        ],
      },
      {
        number: 5,
        title: "⏱️ Ölçme ve Zaman",
        topic: {
          intro:
            "Hakan Öğretmen: \"Son dersimizde saati okumayı ve şeyleri ölçmeyi öğreneceğiz. Zamanınızı iyi kullanın!\"",
          paragraphs: [
            "Bir saat 60 dakikadan, bir dakika ise 60 saniyeden oluşur. Saatin uzun ibresi dakikayı, kısa ibresi ise saati gösterir.",
            "Uzunluk ölçmek için metre (m) ve santimetre (cm) kullanırız. 1 metre 100 santimetreye eşittir.",
            "Ağırlık ölçmek için kilogram (kg) ve gram (g) kullanırız. 1 kilogram 1000 grama eşittir. Bir günlük 24 saatten oluşur.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "⏱️ Ölçme ve Zaman Testi",
            questions: [
              {
                question: "Bir saat kaç dakikadır?",
                options: ["50", "60", "100", "24"],
                correctIndex: 1,
              },
              {
                question: "1 metre kaç santimetredir?",
                options: ["10", "100", "1000", "50"],
                correctIndex: 1,
              },
              {
                question: "Saatte dakikayı gösteren ibre hangisidir?",
                options: ["Kısa ibre", "Uzun ibre", "Saniye ibresi", "Hiçbiri"],
                correctIndex: 1,
              },
              {
                question: "1 kilogram kaç gramdır?",
                options: ["100", "500", "1000", "10"],
                correctIndex: 2,
              },
              {
                question: "Bir gün kaç saattir?",
                options: ["12", "24", "60", "7"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "⏱️ Ölçmeyi Tamamla",
            questions: [
              { sentence: "1 dakika ___ saniyedir.", answer: "60" },
              { sentence: "Uzunluk ölçmek için kullanılan birimlerden biri ___ dir.", answer: "metre" },
              { sentence: "Ağırlık ölçmek için kullanılan birimlerden biri ___ dır.", answer: "kilogram" },
              { sentence: "Bir hafta ___ günden oluşur.", answer: "7" },
            ],
          },
          {
            type: "match",
            title: "⏱️ Eşleştir",
            pairs: [
              { left: "1 saat", right: "60 dakika" },
              { left: "1 metre", right: "100 santimetre" },
              { left: "1 kilogram", right: "1000 gram" },
              { left: "1 gün", right: "24 saat" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "turkce",
    name: "Türkçe",
    teacher: TEACHERS.turkce,
    units: [
      {
        number: 1,
        title: "🔤 Eş Anlamlı ve Zıt Anlamlı Kelimeler",
        topic: {
          intro:
            "Ezgi Öğretmen: \"Bugün kelimelerin anlam ilişkilerini öğreneceğiz. Dikkatli dinle, sonra sınav yapacağım!\"",
          paragraphs: [
            "Eş anlamlı (anlamdaş) kelimeler, yazılışı farklı olup anlamı aynı veya çok yakın olan kelimelerdir. Örneğin 'kalp' ve 'yürek' eş anlamlı kelimelerdir.",
            "Zıt anlamlı (karşıt) kelimeler ise birbirinin tam tersi anlama gelen kelimelerdir. Örneğin 'sıcak' kelimesinin zıt anlamlısı 'soğuk'tur.",
            "Bir cümlede bir kelimenin yerine eş anlamlısını koyduğumuzda cümlenin anlamı değişmez. Zıt anlamlısını koyduğumuzda ise cümlenin anlamı tam tersine döner.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🔤 Anlam İlişkileri Testi",
            questions: [
              {
                question: "\"Güzel\" kelimesinin eş anlamlısı hangisidir?",
                options: ["Çirkin", "Hoş", "Kötü", "Uzun"],
                correctIndex: 1,
              },
              {
                question: "\"Kolay\" kelimesinin zıt anlamlısı hangisidir?",
                options: ["Basit", "Rahat", "Zor", "Hafif"],
                correctIndex: 2,
              },
              {
                question: "Aşağıdakilerden hangisi eş anlamlı kelime çiftidir?",
                options: ["Büyük - Küçük", "Akıllı - Zeki", "Uzun - Kısa", "Hızlı - Yavaş"],
                correctIndex: 1,
              },
              {
                question: "\"Karanlık\" kelimesinin zıt anlamlısı hangisidir?",
                options: ["Aydınlık", "Loş", "Gece", "Kapalı"],
                correctIndex: 0,
              },
              {
                question: "\"Cesur\" kelimesinin eş anlamlısı hangisidir?",
                options: ["Korkak", "Yürekli", "Sakin", "Küçük"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🔤 Kelimeyi Tamamla",
            questions: [
              { sentence: "\"Mutlu\" kelimesinin zıt anlamlısı ___ dır.", answer: "üzgün" },
              { sentence: "\"Sevinç\" kelimesinin eş anlamlısı ___ dır.", answer: "neşe" },
              { sentence: "\"Temiz\" kelimesinin zıt anlamlısı ___ dır.", answer: "kirli" },
              { sentence: "\"Yardımsever\" kelimesinin eş anlamlısı ___ dır.", answer: "hayırsever" },
            ],
          },
          {
            type: "match",
            title: "🔤 Zıt Anlamlıları Eşleştir",
            pairs: [
              { left: "Sıcak", right: "Soğuk" },
              { left: "Büyük", right: "Küçük" },
              { left: "Hızlı", right: "Yavaş" },
              { left: "Açık", right: "Kapalı" },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "❗ Noktalama İşaretleri",
        topic: {
          intro:
            "Ezgi Öğretmen: \"Noktalama işaretleri olmadan cümleler karman çorman olur! Bugün onları düzgün kullanmayı öğreneceğiz.\"",
          paragraphs: [
            "Nokta (.) bir cümlenin bittiğini gösterir ve bildirme cümlelerinin sonuna konur. Soru işareti (?) ise soru cümlelerinin sonuna konur.",
            "Ünlem işareti (!) sevinç, korku, şaşkınlık gibi güçlü duyguları anlatan cümlelerin sonuna konur. Örneğin: \"Ne kadar güzel bir gün!\"",
            "Virgül (,) sıralı kelimeleri veya cümleleri birbirinden ayırmak için kullanılır. Örneğin: \"Elma, armut ve çilek aldım.\" İki nokta (:) ise bir açıklama veya örnek vermeden önce kullanılır.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "❗ Noktalama Testi",
            questions: [
              {
                question: "Soru cümlelerinin sonuna hangi işaret konur?",
                options: [".", "!", "?", ","],
                correctIndex: 2,
              },
              {
                question: "\"Ahmet, Ayşe ve Mehmet okula gitti.\" cümlesinde virgül ne için kullanılmıştır?",
                options: [
                  "Cümleyi bitirmek için",
                  "Sıralı kelimeleri ayırmak için",
                  "Soru sormak için",
                  "Şaşkınlık belirtmek için",
                ],
                correctIndex: 1,
              },
              {
                question: "\"Yaşasın, tatil başladı!\" cümlesinin sonunda hangi işaret olmalıdır?",
                options: [".", "?", "!", ";"],
                correctIndex: 2,
              },
              {
                question: "Bildirme cümlelerinin sonuna hangi işaret konur?",
                options: ["Nokta", "Soru işareti", "Ünlem", "Virgül"],
                correctIndex: 0,
              },
              {
                question: "Bir açıklama ya da örnek vermeden önce hangi işaret kullanılır?",
                options: ["Ünlem", "İki nokta", "Soru işareti", "Kesme işareti"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "❗ Noktalamayı Tamamla",
            questions: [
              { sentence: "Bir cümlenin bittiğini göstermek için sonuna ___ konur.", answer: "nokta" },
              { sentence: "Şaşkınlık ya da sevinç bildiren cümlelerin sonuna ___ işareti konur.", answer: "ünlem" },
              { sentence: "Sıralı kelimeleri ayırmak için ___ kullanılır.", answer: "virgül" },
              { sentence: "Bir şey sorulduğunda cümlenin sonuna ___ işareti konur.", answer: "soru" },
            ],
          },
          {
            type: "match",
            title: "❗ İşaretleri Eşleştir",
            pairs: [
              { left: "Nokta (.)", right: "Cümleyi bitirir" },
              { left: "Soru işareti (?)", right: "Soru sorar" },
              { left: "Ünlem (!)", right: "Duygu bildirir" },
              { left: "Virgül (,)", right: "Kelimeleri ayırır" },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "📚 Metin Türleri",
        topic: {
          intro:
            "Ezgi Öğretmen: \"Her metnin bir amacı vardır. Bugün farklı metin türlerini tanıyacağız.\"",
          paragraphs: [
            "Hikaye (öykü), başından geçen veya hayal edilen olayları anlatan kurgusal bir metin türüdür. Kahramanları, olay örgüsü ve bir mekanı vardır.",
            "Şiir, duygu ve düşüncelerin ritim, ölçü ve kafiye kullanılarak dizeler halinde anlatıldığı bir metin türüdür. Şiirler mısra (dize) ve kıtalardan oluşur.",
            "Bilgilendirici metin, okuyucuya bir konu hakkında doğru ve gerçek bilgi vermek amacıyla yazılır. Ansiklopedi maddeleri ve ders kitapları buna örnektir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "📚 Metin Türleri Testi",
            questions: [
              {
                question: "Kurgusal olayları anlatan, kahramanları olan metin türü hangisidir?",
                options: ["Şiir", "Hikaye", "Bilgilendirici metin", "Sözlük maddesi"],
                correctIndex: 1,
              },
              {
                question: "Dizeler ve kıtalardan oluşan, duygu ve düşünceleri anlatan metin türü hangisidir?",
                options: ["Hikaye", "Roman", "Şiir", "Mektup"],
                correctIndex: 2,
              },
              {
                question: "Bir hayvan hakkında gerçek bilgiler veren bir ansiklopedi maddesi hangi metin türüne girer?",
                options: ["Şiir", "Hikaye", "Bilgilendirici metin", "Masal"],
                correctIndex: 2,
              },
              {
                question: "Bir şiirdeki her satıra ne denir?",
                options: ["Paragraf", "Dize (mısra)", "Cümle", "Bölüm"],
                correctIndex: 1,
              },
              {
                question: "Hikayelerde olayların geçtiği yere ne denir?",
                options: ["Mekan", "Kafiye", "Dize", "Başlık"],
                correctIndex: 0,
              },
            ],
          },
          {
            type: "fillblank",
            title: "📚 Metin Türlerini Tamamla",
            questions: [
              { sentence: "Kurgusal olayları anlatan metin türüne ___ denir.", answer: "hikaye" },
              { sentence: "Duyguların dizeler halinde anlatıldığı metin türüne ___ denir.", answer: "şiir" },
              { sentence: "Gerçek bilgi vermek amacıyla yazılan metinlere ___ metin denir.", answer: "bilgilendirici" },
              { sentence: "Bir şiirin satırlarına ___ denir.", answer: "dize" },
            ],
          },
          {
            type: "match",
            title: "📚 Metin Türü Eşleştirme",
            pairs: [
              { left: "Hikaye", right: "Kahraman ve olay örgüsü" },
              { left: "Şiir", right: "Dize ve kafiye" },
              { left: "Bilgilendirici metin", right: "Gerçek bilgi" },
              { left: "Masal", right: "Olağanüstü olaylar" },
            ],
          },
        ],
      },
      {
        number: 4,
        title: "🏃 İsimler ve Fiiller",
        topic: {
          intro:
            "Ezgi Öğretmen: \"Cümlelerin gizli kahramanlarını tanıyalım: isimler ve fiiller!\"",
          paragraphs: [
            "İsimler; varlıkları, nesneleri, kavramları veya yerleri karşılayan kelimelerdir. Örneğin \"kedi\", \"okul\", \"mutluluk\" birer isimdir.",
            "Fiiller ise bir işi, oluşu veya hareketi anlatan kelimelerdir ve genellikle \"-mak / -mek\" ile biter. Örneğin \"koşmak\", \"gülmek\", \"yazmak\" birer fiildir.",
            "Bir cümlede genellikle en az bir isim (özne veya nesne) ve bir fiil (yüklem) bulunur. Örneğin \"Kedi koşuyor.\" cümlesinde \"kedi\" isim, \"koşuyor\" fiildir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🏃 İsim-Fiil Testi",
            questions: [
              {
                question: "Aşağıdakilerden hangisi bir fiildir?",
                options: ["Kalem", "Koşmak", "Okul", "Mutluluk"],
                correctIndex: 1,
              },
              {
                question: "Aşağıdakilerden hangisi bir isimdir?",
                options: ["Yazmak", "Gülmek", "Kitap", "Uyumak"],
                correctIndex: 2,
              },
              {
                question: "Fiiller genellikle hangi ekle biter?",
                options: ["-lik / -lık", "-mak / -mek", "-ci / -cı", "-siz / -sız"],
                correctIndex: 1,
              },
              {
                question: "\"Kuşlar gökyüzünde uçuyor.\" cümlesinde fiil hangisidir?",
                options: ["Kuşlar", "Gökyüzünde", "Uçuyor", "Hiçbiri"],
                correctIndex: 2,
              },
              {
                question: "Varlıkları ve nesneleri karşılayan kelimelere ne denir?",
                options: ["Fiil", "İsim", "Sıfat", "Zarf"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🏃 İsim-Fiili Tamamla",
            questions: [
              { sentence: "İşi, oluşu ya da hareketi anlatan kelimelere ___ denir.", answer: "fiil" },
              { sentence: "Varlık ve nesneleri karşılayan kelimelere ___ denir.", answer: "isim" },
              { sentence: "\"Yüzmek\" kelimesi bir ___ dir.", answer: "fiil" },
              { sentence: "\"Deniz\" kelimesi bir ___ dir.", answer: "isim" },
            ],
          },
          {
            type: "match",
            title: "🏃 Eşleştir",
            pairs: [
              { left: "Koşmak", right: "Fiil" },
              { left: "Masa", right: "İsim" },
              { left: "Gülmek", right: "Fiil" },
              { left: "Öğretmen", right: "İsim" },
            ],
          },
        ],
      },
      {
        number: 5,
        title: "😄 Deyimler ve Atasözleri",
        topic: {
          intro:
            "Ezgi Öğretmen: \"Bugün Türkçemizi süsleyen komik ve bilgece sözleri öğreneceğiz: deyimler ve atasözleri!\"",
          paragraphs: [
            "Deyimler, gerçek anlamının dışında, kalıplaşmış ve etkileyici bir anlam taşıyan söz gruplarıdır. Örneğin \"ağzı kulaklarına varmak\" gerçekten ağzın kulaklara ulaşması değil, çok sevinmek anlamına gelir.",
            "Atasözleri, atalarımızdan günümüze aktarılan, bir öğüt veya genel bir gerçeği anlatan kısa ve özlü sözlerdir. Örneğin \"Damlaya damlaya göl olur.\" küçük birikimlerin zamanla büyüyeceğini anlatır.",
            "Deyimler genellikle bir duyguyu veya durumu anlatırken kullanılır, atasözleri ise daha çok bir ders veya öğüt verir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "😄 Deyim-Atasözü Testi",
            questions: [
              {
                question: "\"Ağzı kulaklarına varmak\" deyimi ne anlama gelir?",
                options: ["Çok üzülmek", "Çok sevinmek", "Çok yorulmak", "Çok acıkmak"],
                correctIndex: 1,
              },
              {
                question: "\"Damlaya damlaya göl olur.\" atasözü ne anlatır?",
                options: [
                  "Suyun önemini",
                  "Küçük birikimlerin zamanla büyüyeceğini",
                  "Yağmurun yağacağını",
                  "Gölde yüzmeyi",
                ],
                correctIndex: 1,
              },
              {
                question: "Kalıplaşmış, gerçek anlamının dışında anlam taşıyan söz gruplarına ne denir?",
                options: ["Atasözü", "Deyim", "Şiir", "Cümle"],
                correctIndex: 1,
              },
              {
                question: "\"Göz kulak olmak\" deyimi ne anlama gelir?",
                options: ["Uyumak", "Dikkatle bakıp korumak", "Duymamak", "Görmemek"],
                correctIndex: 1,
              },
              {
                question: "Atalardan günümüze aktarılan, bir öğüt veren kısa sözlere ne denir?",
                options: ["Deyim", "Şarkı", "Atasözü", "Masal"],
                correctIndex: 2,
              },
            ],
          },
          {
            type: "fillblank",
            title: "😄 Cümleyi Tamamla",
            questions: [
              { sentence: "Kalıplaşmış, mecazi anlam taşıyan söz gruplarına ___ denir.", answer: "deyim" },
              { sentence: "Bir öğüt veya genel gerçek anlatan kısa sözlere ___ denir.", answer: "atasözü" },
              { sentence: "\"Ağzı kulaklarına varmak\" deyimi çok ___ anlamına gelir.", answer: "sevinmek" },
              { sentence: "\"Göz kulak olmak\" deyimi dikkatle bakıp ___ anlamına gelir.", answer: "korumak" },
            ],
          },
          {
            type: "match",
            title: "😄 Anlamlarını Eşleştir",
            pairs: [
              { left: "Ağzı kulaklarına varmak", right: "Çok sevinmek" },
              { left: "Göz kulak olmak", right: "Dikkatle korumak" },
              { left: "Damlaya damlaya göl olur", right: "Küçük birikimler büyür" },
              { left: "Bir elin nesi var, iki elin sesi var", right: "Birlikten kuvvet doğar" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "resim",
    name: "Resim",
    teacher: TEACHERS.resim,
    units: [
      {
        number: 1,
        title: "🎨 Ana Renkler ve Ara Renkler",
        topic: {
          intro:
            "Dilara Öğretmen: \"Haydi bugün renklerin dünyasına dalalım! Fırçalarınızı hayal edin, başlıyoruz.\"",
          paragraphs: [
            "Ana renkler, başka renkler karıştırılarak elde edilemeyen üç temel renktir: kırmızı, sarı ve mavi.",
            "Ara renkler (ikincil renkler), iki ana rengin eşit oranda karıştırılmasıyla elde edilir: Kırmızı + Sarı = Turuncu, Sarı + Mavi = Yeşil, Mavi + Kırmızı = Mor.",
            "Sıcak renkler (kırmızı, turuncu, sarı) canlılık ve enerji hissi verirken; soğuk renkler (mavi, yeşil, mor) sakinlik ve huzur hissi verir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🎨 Renkler Testi",
            questions: [
              {
                question: "Aşağıdakilerden hangisi bir ana renktir?",
                options: ["Turuncu", "Yeşil", "Sarı", "Mor"],
                correctIndex: 2,
              },
              {
                question: "Kırmızı ve sarı karıştırılınca hangi renk elde edilir?",
                options: ["Yeşil", "Turuncu", "Mor", "Kahverengi"],
                correctIndex: 1,
              },
              {
                question: "Aşağıdakilerden hangisi soğuk bir renktir?",
                options: ["Kırmızı", "Sarı", "Mavi", "Turuncu"],
                correctIndex: 2,
              },
              {
                question: "Mavi ve sarı karıştırılınca hangi renk elde edilir?",
                options: ["Mor", "Yeşil", "Turuncu", "Pembe"],
                correctIndex: 1,
              },
              {
                question: "Aşağıdakilerden hangisi bir ara renktir?",
                options: ["Mavi", "Mor", "Sarı", "Kırmızı"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🎨 Renkleri Tamamla",
            questions: [
              { sentence: "Kırmızı, sarı ve mavi renklere ___ renkler denir.", answer: "ana" },
              { sentence: "Mavi ve kırmızı karışırsa ___ rengi elde edilir.", answer: "mor" },
              { sentence: "Sarı, turuncu ve kırmızı ___ renkler grubundadır.", answer: "sıcak" },
              { sentence: "Mavi, yeşil ve mor ___ renkler grubundadır.", answer: "soğuk" },
            ],
          },
          {
            type: "match",
            title: "🎨 Renk Karışımlarını Eşleştir",
            pairs: [
              { left: "Kırmızı + Sarı", right: "Turuncu" },
              { left: "Sarı + Mavi", right: "Yeşil" },
              { left: "Mavi + Kırmızı", right: "Mor" },
              { left: "Ana Renkler", right: "Kırmızı, Sarı, Mavi" },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "✏️ Çizgi ve Doku",
        topic: {
          intro:
            "Dilara Öğretmen: \"Bugün çizgilerin gizli dilini keşfedeceğiz. Her çizgi bize farklı bir duygu anlatır!\"",
          paragraphs: [
            "Çizgiler resmin en temel yapı taşıdır. Düz çizgiler düzen ve sağlamlık, kıvrımlı (dalgalı) çizgiler yumuşaklık ve hareket, zikzak çizgiler ise enerji ve gerginlik hissi verir.",
            "Yatay çizgiler sakinlik ve huzur, dikey çizgiler güç ve büyüklük hissi uyandırır. Ressamlar bu farkları eserlerinde duygu anlatmak için kullanır.",
            "Doku, bir yüzeyin göze veya ele nasıl hissettirdiğidir. Pürüzlü, pürüzsüz, tüylü, sert gibi dokular çizgi ve gölgelendirme teknikleriyle kağıt üzerinde de gösterilebilir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "✏️ Çizgi ve Doku Testi",
            questions: [
              {
                question: "Hangi çizgi türü enerji ve hareket hissi verir?",
                options: ["Düz çizgi", "Zikzak çizgi", "Yatay çizgi", "Nokta"],
                correctIndex: 1,
              },
              {
                question: "Sakinlik ve huzur hissi veren çizgi türü hangisidir?",
                options: ["Dikey çizgi", "Zikzak çizgi", "Yatay çizgi", "Spiral çizgi"],
                correctIndex: 2,
              },
              {
                question: "Bir yüzeyin göze veya ele nasıl hissettirdiğine ne denir?",
                options: ["Renk", "Doku", "Perspektif", "Kompozisyon"],
                correctIndex: 1,
              },
              {
                question: "Güç ve büyüklük hissi veren çizgi türü hangisidir?",
                options: ["Dikey çizgi", "Kıvrımlı çizgi", "Noktalı çizgi", "Yatay çizgi"],
                correctIndex: 0,
              },
              {
                question: "Yumuşaklık ve hareket hissi veren çizgi türü hangisidir?",
                options: ["Zikzak çizgi", "Kıvrımlı (dalgalı) çizgi", "Dikey çizgi", "Düz çizgi"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "✏️ Çizgileri Tamamla",
            questions: [
              { sentence: "Enerji ve gerginlik hissi veren çizgi türüne ___ çizgi denir.", answer: "zikzak" },
              { sentence: "Bir yüzeyin göze veya ele hissettirdiği özelliğe ___ denir.", answer: "doku" },
              { sentence: "Sakinlik hissi veren çizgi türü ___ çizgidir.", answer: "yatay" },
              { sentence: "Güç ve büyüklük hissi veren çizgi türü ___ çizgidir.", answer: "dikey" },
            ],
          },
          {
            type: "match",
            title: "✏️ Çizgileri Eşleştir",
            pairs: [
              { left: "Yatay Çizgi", right: "Sakinlik" },
              { left: "Dikey Çizgi", right: "Güç" },
              { left: "Zikzak Çizgi", right: "Enerji" },
              { left: "Kıvrımlı Çizgi", right: "Yumuşaklık" },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "🏞️ Perspektif ve Derinlik",
        topic: {
          intro:
            "Dilara Öğretmen: \"Son ünitemizde kağıda derinlik katmayı, yani perspektifi öğreneceğiz!\"",
          paragraphs: [
            "Perspektif, iki boyutlu bir kağıt üzerinde derinlik ve uzaklık hissi yaratma sanatıdır. Bir resme perspektif kattığımızda, bazı nesneler yakın bazıları uzak görünür.",
            "Bize yakın olan nesneler daha büyük ve daha net çizilir; bize uzak olan nesneler daha küçük ve daha soluk (silik) çizilir.",
            "Ufuk çizgisi, gökyüzü ile yerin birleştiği gibi görünen çizgidir. Bir manzara resminde nesneler ufuk çizgisine yaklaştıkça küçülür.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🏞️ Perspektif Testi",
            questions: [
              {
                question: "Perspektif nedir?",
                options: [
                  "Renkleri karıştırma sanatı",
                  "Kağıtta derinlik ve uzaklık hissi yaratma sanatı",
                  "Çizgi çeşitleri",
                  "Fırça temizleme yöntemi",
                ],
                correctIndex: 1,
              },
              {
                question: "Bize yakın olan nesneler resimde nasıl çizilir?",
                options: ["Küçük ve soluk", "Büyük ve net", "Görünmez", "Sadece gri renkte"],
                correctIndex: 1,
              },
              {
                question: "Bize uzak olan nesneler resimde nasıl çizilir?",
                options: ["Büyük ve net", "Küçük ve soluk", "Çok renkli", "Kalın çizgili"],
                correctIndex: 1,
              },
              {
                question: "Gökyüzü ile yerin birleştiği gibi görünen çizgiye ne denir?",
                options: ["Ana çizgi", "Ufuk çizgisi", "Kenar çizgisi", "Orta çizgi"],
                correctIndex: 1,
              },
              {
                question: "Bir manzara resminde nesneler ufuk çizgisine yaklaştıkça ne olur?",
                options: ["Büyürler", "Küçülürler", "Renk değiştirmezler", "Kaybolmazlar"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🏞️ Perspektifi Tamamla",
            questions: [
              { sentence: "Kağıtta derinlik hissi yaratma sanatına ___ denir.", answer: "perspektif" },
              { sentence: "Bize yakın nesneler ___ ve net çizilir.", answer: "büyük" },
              { sentence: "Bize uzak nesneler küçük ve ___ çizilir.", answer: "soluk" },
              { sentence: "Gökyüzü ile yerin birleştiği çizgiye ___ çizgisi denir.", answer: "ufuk" },
            ],
          },
          {
            type: "match",
            title: "🏞️ Perspektifi Eşleştir",
            pairs: [
              { left: "Yakın Nesne", right: "Büyük ve Net" },
              { left: "Uzak Nesne", right: "Küçük ve Soluk" },
              { left: "Ufuk Çizgisi", right: "Gökyüzü ve Yerin Birleşimi" },
              { left: "Perspektif", right: "Derinlik Hissi" },
            ],
          },
        ],
      },
      {
        number: 4,
        title: "🦋 Kompozisyon ve Simetri",
        topic: {
          intro:
            "Dilara Öğretmen: \"Bugün bir resmi dengeli ve güzel yapan sihri öğreneceğiz: kompozisyon ve simetri!\"",
          paragraphs: [
            "Kompozisyon, bir resimdeki şekil, renk ve boşlukların dengeli bir şekilde yerleştirilmesidir. İyi bir kompozisyon, gözün resme rahatça gezinmesini sağlar.",
            "Simetri, bir şeklin bir çizgiye (simetri eksenine) göre iki tarafının birbirinin aynısı olmasıdır. Kelebek kanatları, yapraklar ve yüzümüz simetriye güzel birer örnektir.",
            "Asimetrik kompozisyonlarda ise iki taraf birbirinin aynısı değildir ama yine de dengeli görünebilir; örneğin büyük bir şeklin karşısına birkaç küçük şekil konularak denge kurulabilir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🦋 Kompozisyon Testi",
            questions: [
              {
                question: "Bir resimdeki öğelerin dengeli yerleştirilmesine ne denir?",
                options: ["Perspektif", "Kompozisyon", "Doku", "Gölge"],
                correctIndex: 1,
              },
              {
                question: "Bir şeklin iki tarafının birbirinin aynısı olmasına ne denir?",
                options: ["Simetri", "Kontrast", "Perspektif", "Kompozisyon"],
                correctIndex: 0,
              },
              {
                question: "Aşağıdakilerden hangisi simetriye iyi bir örnektir?",
                options: ["Dağınık taşlar", "Kelebek kanatları", "Rastgele çizgiler", "Karışık renkler"],
                correctIndex: 1,
              },
              {
                question: "Simetri ekseni nedir?",
                options: [
                  "Resmin çerçevesi",
                  "Şeklin ikiye bölündüğü hayali çizgi",
                  "Bir renk türü",
                  "Bir fırça çeşidi",
                ],
                correctIndex: 1,
              },
              {
                question: "İki tarafı aynı olmayan ama yine de dengeli görünen kompozisyona ne denir?",
                options: ["Simetrik kompozisyon", "Asimetrik kompozisyon", "Doku kompozisyonu", "Renk kompozisyonu"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🦋 Kompozisyonu Tamamla",
            questions: [
              { sentence: "Şekil, renk ve boşlukların dengeli yerleşimine ___ denir.", answer: "kompozisyon" },
              { sentence: "Bir şeklin iki tarafının aynı olmasına ___ denir.", answer: "simetri" },
              { sentence: "Şeklin ikiye bölündüğü hayali çizgiye simetri ___ denir.", answer: "ekseni" },
              { sentence: "İki tarafı farklı ama dengeli olan kompozisyona ___ kompozisyon denir.", answer: "asimetrik" },
            ],
          },
          {
            type: "match",
            title: "🦋 Eşleştir",
            pairs: [
              { left: "Simetri", right: "İki Tarafın Aynı Olması" },
              { left: "Kompozisyon", right: "Dengeli Yerleşim" },
              { left: "Kelebek", right: "Simetri Örneği" },
              { left: "Asimetri", right: "Farklı Ama Dengeli" },
            ],
          },
        ],
      },
      {
        number: 5,
        title: "✂️ Kolaj ve Farklı Malzemeler",
        topic: {
          intro:
            "Dilara Öğretmen: \"Son dersimizde fırçayı bırakıp eğlenceli bir teknik deneyeceğiz: kolaj yapımı!\"",
          paragraphs: [
            "Kolaj, kağıt, kumaş, dergi kesikleri gibi farklı malzemelerin bir araya getirilip yapıştırılmasıyla oluşturulan bir sanat tekniğidir.",
            "Guaj boya suyla incelttiğinde açık, az suyla kullanıldığında koyu ve mat bir görünüm verir; pastel boyalar ise elle veya kağıtla harmanlanarak yumuşak geçişler oluşturur.",
            "Farklı malzemeleri (pul, ip, kumaş parçası, kuru yaprak gibi) bir araya getirmek, bir resme doku ve derinlik katarak onu daha ilgi çekici yapar.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "✂️ Kolaj Testi",
            questions: [
              {
                question: "Farklı malzemelerin bir araya getirilip yapıştırılmasıyla oluşan tekniğe ne denir?",
                options: ["Kolaj", "Perspektif", "Simetri", "Gölgeleme"],
                correctIndex: 0,
              },
              {
                question: "Guaj boya az suyla kullanıldığında nasıl bir görünüm verir?",
                options: ["Çok açık", "Koyu ve mat", "Şeffaf", "Parlak"],
                correctIndex: 1,
              },
              {
                question: "Pastel boyalar nasıl yumuşak geçişler oluşturur?",
                options: ["Sulandırarak", "Elle veya kağıtla harmanlayarak", "Dondurarak", "Yakarak"],
                correctIndex: 1,
              },
              {
                question: "Kolaj yaparken hangi malzemeler kullanılabilir?",
                options: ["Sadece boya", "Kağıt, kumaş, dergi kesikleri", "Sadece kalem", "Sadece cetvel"],
                correctIndex: 1,
              },
              {
                question: "Farklı malzemeleri bir araya getirmek resme ne katar?",
                options: ["Sadece ağırlık", "Doku ve derinlik", "Hiçbir şey", "Sadece koku"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "✂️ Kolajı Tamamla",
            questions: [
              { sentence: "Farklı malzemelerin yapıştırılmasıyla oluşan tekniğe ___ denir.", answer: "kolaj" },
              { sentence: "Guaj boya suyla inceltilince ___ bir görünüm verir.", answer: "açık" },
              { sentence: "Pastel boyalar elle ___ ile yumuşak geçişler oluşturur.", answer: "harmanlanarak" },
              { sentence: "Farklı malzemeler resme doku ve ___ katar.", answer: "derinlik" },
            ],
          },
          {
            type: "match",
            title: "✂️ Eşleştir",
            pairs: [
              { left: "Kolaj", right: "Malzemeleri Yapıştırma" },
              { left: "Guaj Boya", right: "Suyla İncelme" },
              { left: "Pastel Boya", right: "Elle Harmanlama" },
              { left: "Farklı Malzeme", right: "Doku ve Derinlik" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "beden",
    name: "Beden Eğitimi",
    teacher: TEACHERS.beden,
    units: [
      {
        number: 1,
        title: "💪 Sağlıklı Yaşam ve Temel Spor Kuralları",
        topic: {
          intro:
            "Cengiz Öğretmen: \"Hadi bakalım gençler, bugün sağlıklı yaşamayı ve spor kurallarını konuşalım!\"",
          paragraphs: [
            "Sağlıklı bir yaşam için düzenli egzersiz, dengeli beslenme ve yeterli uyku çok önemlidir. Her gün en az 30-60 dakika hareket etmek vücudumuzu güçlü tutar.",
            "Spor yaparken ısınma hareketleri sakatlanmaları önler. Isınmadan yapılan ani ve zorlu hareketler kaslara zarar verebilir.",
            "Fair play (dürüst oyun), sporun en önemli kurallarından biridir: rakibe saygı göstermek, kurallara uymak ve kazanırken de kaybederken de centilmen olmak demektir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "💪 Spor Bilgisi Testi",
            questions: [
              {
                question: "Spor yapmadan önce ne yapılmalıdır?",
                options: ["Uyumak", "Isınma hareketleri", "Ağır yemek yemek", "Hemen koşmaya başlamak"],
                correctIndex: 1,
              },
              {
                question: "\"Fair play\" ne demektir?",
                options: ["Hızlı koşmak", "Dürüst ve saygılı oyun", "En çok gol atmak", "Yorulmadan oynamak"],
                correctIndex: 1,
              },
              {
                question: "Sağlıklı yaşam için günde ne kadar hareket önerilir?",
                options: ["5 dakika", "30-60 dakika", "3 saat", "Hiç gerek yok"],
                correctIndex: 1,
              },
              {
                question: "Basketbolda bir takımda kaç oyuncu sahada bulunur?",
                options: ["7", "11", "5", "6"],
                correctIndex: 2,
              },
              {
                question: "Voleybolda topa bir takım en fazla kaç kez vurabilir?",
                options: ["2", "3", "4", "5"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "💪 Spor Bilgisini Tamamla",
            questions: [
              { sentence: "Spora başlamadan önce yapılan harekete ___ denir.", answer: "ısınma" },
              { sentence: "Dürüst ve saygılı oyun kurallarına ___ denir.", answer: "fair play" },
              { sentence: "Futbolda bir takımda sahada ___ oyuncu bulunur.", answer: "11" },
              { sentence: "Sağlıklı yaşam için dengeli ___ önemlidir.", answer: "beslenme" },
            ],
          },
          {
            type: "match",
            title: "💪 Sporları Eşleştir",
            pairs: [
              { left: "Basketbol", right: "5 oyuncu" },
              { left: "Futbol", right: "11 oyuncu" },
              { left: "Voleybol", right: "6 oyuncu" },
              { left: "Isınma", right: "Sakatlanmayı önler" },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "🏀 Takım Oyunları",
        topic: {
          intro:
            "Cengiz Öğretmen: \"Bugün en sevdiğim konu: takım oyunları! Birlikte oynamanın kurallarını öğrenelim.\"",
          paragraphs: [
            "Takım oyunlarında iş birliği çok önemlidir. Bir takımın başarılı olması için oyuncuların birbirine pas vermesi, birbirini desteklemesi ve ortak bir hedefe odaklanması gerekir.",
            "Futbol 11'er kişilik iki takım arasında oynanır ve amaç topu rakip kaleye sokmaktır. Eller dışında vücudun her yeri kullanılabilir (kaleci hariç).",
            "Basketbol 5'er kişilik takımlarla oynanır, amaç topu rakip potaya sokmaktır. Voleybolda ise 6'şar kişilik takımlar file üzerinden topu yere düşürmeden birbirine ve rakip alana atar.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🏀 Takım Oyunları Testi",
            questions: [
              {
                question: "Futbolda kaleci dışında oyuncular topa hangi uzuvlarıyla oynayamaz?",
                options: ["Ayak", "Baş", "El", "Göğüs"],
                correctIndex: 2,
              },
              {
                question: "Basketbolda amaç nedir?",
                options: [
                  "Topu file üzerinden atmak",
                  "Topu rakip potaya sokmak",
                  "Topu rakip kaleye sokmak",
                  "Topu yere düşürmemek",
                ],
                correctIndex: 1,
              },
              {
                question: "Takım oyunlarında başarı için en önemli şey nedir?",
                options: ["Yalnız oynamak", "İş birliği yapmak", "Topu hiç paslamamak", "Hızlı yorulmak"],
                correctIndex: 1,
              },
              {
                question: "Voleybolda bir takımda sahada kaç oyuncu bulunur?",
                options: ["5", "6", "7", "11"],
                correctIndex: 1,
              },
              {
                question: "Futbolda bir takımda sahada kaç oyuncu bulunur?",
                options: ["9", "10", "11", "12"],
                correctIndex: 2,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🏀 Takım Oyunlarını Tamamla",
            questions: [
              { sentence: "Bir takımın başarılı olması için oyuncular arasında ___ olmalıdır.", answer: "iş birliği" },
              { sentence: "Basketbolda topu rakip ___ sokmak amaçlanır.", answer: "pota" },
              { sentence: "Futbolda topu rakip ___ sokmak amaçlanır.", answer: "kale" },
              { sentence: "Voleybolda top file üzerinden ve yere ___ atılır.", answer: "düşürmeden" },
            ],
          },
          {
            type: "match",
            title: "🏀 Sporları Eşleştir",
            pairs: [
              { left: "Futbol", right: "Kaleye gol atmak" },
              { left: "Basketbol", right: "Potaya top atmak" },
              { left: "Voleybol", right: "Topu file üzerinden atmak" },
              { left: "Takım Ruhu", right: "Birlikte çalışmak" },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "🍏 Beslenme ve Enerji",
        topic: {
          intro:
            "Cengiz Öğretmen: \"Güçlü bir sporcu olmak için sadece hareket etmek yetmez, doğru beslenmek de gerekir!\"",
          paragraphs: [
            "Vücudumuzun enerji kaynağı besinlerdir. Karbonhidratlar (ekmek, pirinç, makarna) bize hızlı enerji verir; proteinler (et, yumurta, süt, baklagiller) kaslarımızın gelişmesine yardımcı olur.",
            "Vitaminler ve mineraller (sebze ve meyvelerde bulunur) vücudumuzun düzgün çalışmasını sağlar ve hastalıklardan korunmamıza yardımcı olur.",
            "Spor yapmadan önce hafif ve enerji verici besinler (muz gibi), spor sonrasında ise protein ve su almak vücudun toparlanmasına yardımcı olur. Bol su içmek her zaman önemlidir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🍏 Beslenme Testi",
            questions: [
              {
                question: "Vücudumuza hızlı enerji veren besin grubu hangisidir?",
                options: ["Proteinler", "Karbonhidratlar", "Vitaminler", "Yağlar"],
                correctIndex: 1,
              },
              {
                question: "Kaslarımızın gelişmesine yardımcı olan besin grubu hangisidir?",
                options: ["Karbonhidratlar", "Vitaminler", "Proteinler", "Şekerler"],
                correctIndex: 2,
              },
              {
                question: "Vitaminler ve mineraller en çok hangi besinlerde bulunur?",
                options: ["Şekerlemeler", "Sebze ve meyveler", "Gazlı içecekler", "Cips"],
                correctIndex: 1,
              },
              {
                question: "Spor yaparken vücudumuz için en önemli içecek nedir?",
                options: ["Gazlı içecek", "Su", "Şekerli meyve suyu", "Enerji içeceği"],
                correctIndex: 1,
              },
              {
                question: "Aşağıdakilerden hangisi karbonhidrat kaynağıdır?",
                options: ["Yumurta", "Ekmek", "Süt", "Balık"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🍏 Beslenmeyi Tamamla",
            questions: [
              { sentence: "Ekmek ve pirinç gibi besinler bize hızlı ___ verir.", answer: "enerji" },
              { sentence: "Et, yumurta ve süt gibi besinler kaslarımıza yardımcı olan ___ içerir.", answer: "protein" },
              { sentence: "Sebze ve meyveler bol miktarda ___ ve mineral içerir.", answer: "vitamin" },
              { sentence: "Spor yaparken vücudumuzun susuz kalmaması için bol ___ içmeliyiz.", answer: "su" },
            ],
          },
          {
            type: "match",
            title: "🍏 Beslenmeyi Eşleştir",
            pairs: [
              { left: "Karbonhidrat", right: "Hızlı Enerji" },
              { left: "Protein", right: "Kas Gelişimi" },
              { left: "Vitamin", right: "Bağışıklık" },
              { left: "Su", right: "Vücut Dengesi" },
            ],
          },
        ],
      },
      {
        number: 4,
        title: "🏃 Atletizm ve Temel Hareketler",
        topic: {
          intro:
            "Cengiz Öğretmen: \"Bugün olimpiyatlardaki gibi koşacağız, atlayacağız, fırlatacağız! Atletizm zamanı!\"",
          paragraphs: [
            "Atletizm; koşma, atlama ve fırlatma gibi temel hareketleri içeren en eski spor dalıdır. Sürat koşusu kısa mesafede hızlı koşmaktır, dayanıklılık koşusu ise uzun mesafede sabit hızda koşmayı gerektirir.",
            "Uzun atlama sporunda amaç, bir koşu sonrası olabildiğince ileri zıplamaktır. İyi bir sıçrama için hızlı koşmak ve doğru zamanda ayakla itme yapmak gerekir.",
            "Fırlatma dallarında (gülle, cirit gibi) amaç bir nesneyi olabildiğince uzağa fırlatmaktır; bunun için kol ve gövde gücünü doğru sırayla kullanmak gerekir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🏃 Atletizm Testi",
            questions: [
              {
                question: "Kısa mesafede hızlı koşmaya ne denir?",
                options: ["Dayanıklılık koşusu", "Sürat koşusu", "Yürüyüş", "Bayrak yarışı"],
                correctIndex: 1,
              },
              {
                question: "Uzun atlamada iyi bir sıçrama için ne gereklidir?",
                options: ["Yavaş yürümek", "Hızlı koşup doğru zamanda itmek", "Gözleri kapatmak", "Durarak zıplamak"],
                correctIndex: 1,
              },
              {
                question: "Uzun mesafede sabit hızda koşmaya ne denir?",
                options: ["Sürat koşusu", "Dayanıklılık koşusu", "Sekme", "Atlama"],
                correctIndex: 1,
              },
              {
                question: "Bir nesneyi olabildiğince uzağa göndermeyi amaçlayan spor dalına ne denir?",
                options: ["Fırlatma", "Yüzme", "Koşu", "Atlama"],
                correctIndex: 0,
              },
              {
                question: "Atletizm hangi temel hareketleri içerir?",
                options: ["Sadece yüzme", "Koşma, atlama, fırlatma", "Sadece dans", "Sadece top oyunları"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🏃 Atletizmi Tamamla",
            questions: [
              { sentence: "Kısa mesafede hızlı koşmaya ___ koşusu denir.", answer: "sürat" },
              { sentence: "Uzun mesafede sabit hızda koşmaya ___ koşusu denir.", answer: "dayanıklılık" },
              { sentence: "Bir nesneyi uzağa göndermeye ___ denir.", answer: "fırlatma" },
              { sentence: "Koşu sonrası ileri zıplamaya uzun ___ denir.", answer: "atlama" },
            ],
          },
          {
            type: "match",
            title: "🏃 Atletizmi Eşleştir",
            pairs: [
              { left: "Sürat Koşusu", right: "Kısa Mesafe, Hızlı" },
              { left: "Dayanıklılık Koşusu", right: "Uzun Mesafe, Sabit Hız" },
              { left: "Uzun Atlama", right: "İleri Sıçrama" },
              { left: "Fırlatma", right: "Nesneyi Uzağa Göndermek" },
            ],
          },
        ],
      },
      {
        number: 5,
        title: "🎉 Oyunlar ve Eğlenceli Etkinlikler",
        topic: {
          intro:
            "Cengiz Öğretmen: \"Son dersimizde ciddiyeti bırakıyoruz, sadece eğleneceğiz! Hazır mısınız?\"",
          paragraphs: [
            "İp atlama, denge ve koordinasyonu geliştiren eğlenceli bir etkinliktir. Düzenli ip atlamak kalp ve akciğerleri güçlendirir.",
            "Sek sek (seksek), tek ayak üzerinde zıplayarak numaralı kareler arasında ilerlemeyi içeren geleneksel bir oyundur; denge ve bacak kaslarını geliştirir.",
            "Halk oyunları, müzik eşliğinde grup halinde yapılan geleneksel danslardır. Hem fiziksel olarak hem de birlikte hareket ederek arkadaşlık kurmaya yardımcı olur.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🎉 Eğlenceli Etkinlikler Testi",
            questions: [
              {
                question: "İp atlama düzenli yapıldığında en çok hangi organları güçlendirir?",
                options: ["Sadece kollar", "Kalp ve akciğerler", "Sadece parmaklar", "Hiçbiri"],
                correctIndex: 1,
              },
              {
                question: "Sek sek oyununda nasıl ilerlenir?",
                options: ["İki ayakla koşarak", "Tek ayak üzerinde zıplayarak", "Sürünerek", "Yüzerek"],
                correctIndex: 1,
              },
              {
                question: "Halk oyunları neyle birlikte yapılır?",
                options: ["Sessizlikte", "Müzik eşliğinde", "Karanlıkta", "Tek başına her zaman"],
                correctIndex: 1,
              },
              {
                question: "Sek sek oyunu en çok neyi geliştirir?",
                options: ["Denge ve bacak kasları", "Görme keskinliği", "Hafıza", "El yazısı"],
                correctIndex: 0,
              },
              {
                question: "Halk oyunları oynamanın sosyal faydası nedir?",
                options: ["Yalnız kalmak", "Birlikte hareket ederek arkadaşlık kurmak", "Rekabeti artırmak", "Hiçbir faydası yok"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🎉 Oyunları Tamamla",
            questions: [
              { sentence: "Denge ve koordinasyon geliştiren eğlenceli etkinliğe ip ___ denir.", answer: "atlama" },
              { sentence: "Tek ayak üzerinde zıplayarak oynanan oyuna ___ denir.", answer: "seksek" },
              { sentence: "Müzik eşliğinde grup halinde yapılan danslara ___ oyunları denir.", answer: "halk" },
              { sentence: "İp atlama en çok kalp ve ___ güçlendirir.", answer: "akciğerleri" },
            ],
          },
          {
            type: "match",
            title: "🎉 Etkinlikleri Eşleştir",
            pairs: [
              { left: "İp Atlama", right: "Kalp ve Akciğer Sağlığı" },
              { left: "Seksek", right: "Denge ve Bacak Kasları" },
              { left: "Halk Oyunları", right: "Müzik ve Arkadaşlık" },
              { left: "Fair Play", right: "Dürüst Oyun" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "ingilizce",
    name: "İngilizce",
    teacher: TEACHERS.ingilizce,
    units: [
      {
        number: 1,
        title: "👋 Greetings & Introducing Yourself",
        topic: {
          intro:
            "Elif Öğretmen: \"Hello everyone! Bugün İngilizce'de selamlaşmayı ve kendimizi tanıtmayı öğreneceğiz. Let's start!\"",
          paragraphs: [
            "İngilizce'de birine merhaba demek için \"Hello\" veya \"Hi\" kullanılır. Vedalaşırken ise \"Goodbye\" ya da kısaca \"Bye\" deriz.",
            "Kendini tanıtırken \"My name is...\" (Benim adım...) kalıbını kullanırız. Birine \"Nasılsın?\" diye sormak için \"How are you?\" deriz; cevap olarak \"I'm fine, thank you!\" (İyiyim, teşekkürler!) diyebiliriz.",
            "Birisiyle tanıştığında \"Nice to meet you!\" (Tanıştığıma memnun oldum!) demek çok kibar bir ifadedir.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "👋 Greetings Testi",
            questions: [
              {
                question: "\"Merhaba\" kelimesinin İngilizcesi hangisidir?",
                options: ["Bye", "Hello", "Please", "Sorry"],
                correctIndex: 1,
              },
              {
                question: "\"Benim adım...\" demek için hangi kalıp kullanılır?",
                options: ["How are you?", "My name is...", "Goodbye", "Thank you"],
                correctIndex: 1,
              },
              {
                question: "\"Nasılsın?\" sorusunun İngilizcesi hangisidir?",
                options: ["What is this?", "How are you?", "Where are you?", "Who are you?"],
                correctIndex: 1,
              },
              {
                question: "\"Tanıştığıma memnun oldum\" ifadesi hangisidir?",
                options: ["Nice to meet you", "See you later", "I am sorry", "Good night"],
                correctIndex: 0,
              },
              {
                question: "\"Görüşürüz / Hoşça kal\" ifadesi hangisidir?",
                options: ["Hello", "Please", "Goodbye", "Yes"],
                correctIndex: 2,
              },
            ],
          },
          {
            type: "fillblank",
            title: "👋 Cümleyi Tamamla",
            questions: [
              { sentence: "Merhaba demek için ___ dersin.", answer: "hello" },
              { sentence: "\"Benim adım Ali\" demek için \"My name ___ Ali\" dersin.", answer: "is" },
              { sentence: "\"İyiyim\" demek için \"I am ___\" dersin.", answer: "fine" },
              { sentence: "Vedalaşırken kısaca ___ dersin.", answer: "bye" },
            ],
          },
          {
            type: "match",
            title: "👋 Kelimeleri Eşleştir",
            pairs: [
              { left: "Hello", right: "Merhaba" },
              { left: "Goodbye", right: "Hoşça Kal" },
              { left: "My name is...", right: "Benim Adım..." },
              { left: "Nice to meet you", right: "Tanıştığıma Memnun Oldum" },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "👨‍👩‍👧 Family & Numbers",
        topic: {
          intro:
            "Elif Öğretmen: \"Today we will learn about family members and numbers! Bugün aile üyelerini ve sayıları öğreniyoruz.\"",
          paragraphs: [
            "Aile üyelerinin İngilizcesi: mother (anne), father (baba), sister (kız kardeş), brother (erkek kardeş), grandmother (büyükanne), grandfather (büyükbaba).",
            "1'den 10'a kadar sayılar: one, two, three, four, five, six, seven, eight, nine, ten. Bu sayıları ezberlemek günlük konuşmada çok işine yarar.",
            "11'den 20'ye kadar sayılar: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "👨‍👩‍👧 Family & Numbers Testi",
            questions: [
              {
                question: "\"Anne\" kelimesinin İngilizcesi hangisidir?",
                options: ["Father", "Sister", "Mother", "Brother"],
                correctIndex: 2,
              },
              {
                question: "\"Erkek kardeş\" kelimesinin İngilizcesi hangisidir?",
                options: ["Brother", "Sister", "Mother", "Father"],
                correctIndex: 0,
              },
              {
                question: "\"Five\" sayısı hangi rakamdır?",
                options: ["3", "4", "5", "6"],
                correctIndex: 2,
              },
              {
                question: "\"Ten\" sayısı hangi rakamdır?",
                options: ["9", "10", "11", "8"],
                correctIndex: 1,
              },
              {
                question: "\"Büyükanne\" kelimesinin İngilizcesi hangisidir?",
                options: ["Grandfather", "Grandmother", "Mother", "Aunt"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "👨‍👩‍👧 Cümleyi Tamamla",
            questions: [
              { sentence: "\"Baba\" kelimesinin İngilizcesi ___ dir.", answer: "father" },
              { sentence: "\"Kız kardeş\" kelimesinin İngilizcesi ___ dir.", answer: "sister" },
              { sentence: "1, 2, 3 sayıları İngilizce one, two, ___ şeklinde devam eder.", answer: "three" },
              { sentence: "8 sayısının İngilizcesi ___ dir.", answer: "eight" },
            ],
          },
          {
            type: "match",
            title: "👨‍👩‍👧 Eşleştir",
            pairs: [
              { left: "Mother", right: "Anne" },
              { left: "Brother", right: "Erkek Kardeş" },
              { left: "Seven", right: "7" },
              { left: "Twelve", right: "12" },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "🌈 Colors & Animals",
        topic: {
          intro:
            "Elif Öğretmen: \"Let's learn colors and animals today! Bugün renkleri ve hayvanları öğreniyoruz, çok eğlenceli olacak!\"",
          paragraphs: [
            "Renklerin İngilizcesi: red (kırmızı), blue (mavi), yellow (sarı), green (yeşil), black (siyah), white (beyaz), orange (turuncu), purple (mor).",
            "Hayvanların İngilizcesi: cat (kedi), dog (köpek), bird (kuş), fish (balık), lion (aslan), elephant (fil), rabbit (tavşan).",
            "Renk ve hayvanı birleştirerek basit cümleler kurabiliriz: \"It is a red cat.\" (O kırmızı bir kedi.) gibi.",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🌈 Colors & Animals Testi",
            questions: [
              {
                question: "\"Kırmızı\" kelimesinin İngilizcesi hangisidir?",
                options: ["Blue", "Red", "Green", "Yellow"],
                correctIndex: 1,
              },
              {
                question: "\"Köpek\" kelimesinin İngilizcesi hangisidir?",
                options: ["Cat", "Bird", "Dog", "Fish"],
                correctIndex: 2,
              },
              {
                question: "\"Aslan\" kelimesinin İngilizcesi hangisidir?",
                options: ["Lion", "Rabbit", "Elephant", "Fish"],
                correctIndex: 0,
              },
              {
                question: "\"Yeşil\" kelimesinin İngilizcesi hangisidir?",
                options: ["Purple", "Orange", "Green", "Black"],
                correctIndex: 2,
              },
              {
                question: "\"It is a ___ cat.\" cümlesinde boşluğa bir renk gelir. Hangisi renktir?",
                options: ["Dog", "Red", "Bird", "Rabbit"],
                correctIndex: 1,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🌈 Cümleyi Tamamla",
            questions: [
              { sentence: "\"Sarı\" kelimesinin İngilizcesi ___ dir.", answer: "yellow" },
              { sentence: "\"Kedi\" kelimesinin İngilizcesi ___ dir.", answer: "cat" },
              { sentence: "\"Fil\" kelimesinin İngilizcesi ___ dir.", answer: "elephant" },
              { sentence: "\"Beyaz\" kelimesinin İngilizcesi ___ dir.", answer: "white" },
            ],
          },
          {
            type: "match",
            title: "🌈 Eşleştir",
            pairs: [
              { left: "Blue", right: "Mavi" },
              { left: "Rabbit", right: "Tavşan" },
              { left: "Black", right: "Siyah" },
              { left: "Bird", right: "Kuş" },
            ],
          },
        ],
      },
      {
        number: 4,
        title: "⏰ Daily Routine & Time",
        topic: {
          intro:
            "Elif Öğretmen: \"Today, let's talk about our daily routine and time! Günlük rutinimizi ve saatleri konuşalım.\"",
          paragraphs: [
            "Günlük rutin fiilleri: wake up (uyanmak), eat breakfast (kahvaltı etmek), go to school (okula gitmek), do homework (ödev yapmak), sleep (uyumak).",
            "Saat sormak için \"What time is it?\" deriz. Saat söylerken \"It is 7 o'clock.\" (Saat 7.) gibi basit bir kalıp kullanabiliriz.",
            "Günün bölümleri: morning (sabah), afternoon (öğleden sonra), evening (akşam), night (gece).",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "⏰ Daily Routine Testi",
            questions: [
              {
                question: "\"Uyanmak\" kelimesinin İngilizcesi hangisidir?",
                options: ["Sleep", "Wake up", "Eat", "Go"],
                correctIndex: 1,
              },
              {
                question: "\"Saat kaç?\" sorusunun İngilizcesi hangisidir?",
                options: ["Where is it?", "What time is it?", "How old are you?", "What is this?"],
                correctIndex: 1,
              },
              {
                question: "\"Okula gitmek\" kelimesinin İngilizcesi hangisidir?",
                options: ["Go to school", "Do homework", "Eat breakfast", "Sleep"],
                correctIndex: 0,
              },
              {
                question: "\"Sabah\" kelimesinin İngilizcesi hangisidir?",
                options: ["Night", "Evening", "Morning", "Afternoon"],
                correctIndex: 2,
              },
              {
                question: "\"Ödev yapmak\" kelimesinin İngilizcesi hangisidir?",
                options: ["Do homework", "Wake up", "Eat breakfast", "Go to school"],
                correctIndex: 0,
              },
            ],
          },
          {
            type: "fillblank",
            title: "⏰ Cümleyi Tamamla",
            questions: [
              { sentence: "\"Uyumak\" kelimesinin İngilizcesi ___ dir.", answer: "sleep" },
              { sentence: "\"Kahvaltı etmek\" ifadesi eat ___ şeklindedir.", answer: "breakfast" },
              { sentence: "\"Gece\" kelimesinin İngilizcesi ___ dir.", answer: "night" },
              { sentence: "\"Akşam\" kelimesinin İngilizcesi ___ dir.", answer: "evening" },
            ],
          },
          {
            type: "match",
            title: "⏰ Eşleştir",
            pairs: [
              { left: "Wake up", right: "Uyanmak" },
              { left: "Do homework", right: "Ödev Yapmak" },
              { left: "Morning", right: "Sabah" },
              { left: "What time is it?", right: "Saat Kaç?" },
            ],
          },
        ],
      },
      {
        number: 5,
        title: "🍎 Food & Simple Sentences",
        topic: {
          intro:
            "Elif Öğretmen: \"Our last lesson is about food! Bugün yiyecekleri ve sevip sevmediğimizi anlatmayı öğreneceğiz.\"",
          paragraphs: [
            "Yiyeceklerin İngilizcesi: apple (elma), bread (ekmek), milk (süt), cheese (peynir), water (su), rice (pirinç).",
            "Bir şeyi sevdiğimizi söylemek için \"I like...\" kullanırız, sevmediğimizi söylemek için ise \"I don't like...\" deriz. Örnek: \"I like apples.\" (Elmaları severim.)",
            "Basit bir cümle kurarken önce özne (I, you...), sonra fiil (like, eat...), sonra da nesne (apple, bread...) gelir: \"I eat bread.\" (Ekmek yerim.)",
          ],
        },
        activities: [
          {
            type: "quiz",
            title: "🍎 Food Testi",
            questions: [
              {
                question: "\"Elma\" kelimesinin İngilizcesi hangisidir?",
                options: ["Bread", "Apple", "Milk", "Rice"],
                correctIndex: 1,
              },
              {
                question: "\"Sevmiyorum\" demek için hangi kalıp kullanılır?",
                options: ["I like", "I don't like", "I am", "I have"],
                correctIndex: 1,
              },
              {
                question: "\"Süt\" kelimesinin İngilizcesi hangisidir?",
                options: ["Milk", "Water", "Cheese", "Bread"],
                correctIndex: 0,
              },
              {
                question: "\"I like apples.\" cümlesinin anlamı nedir?",
                options: ["Elmaları sevmem", "Elmaları severim", "Elma yemem", "Elma değil"],
                correctIndex: 1,
              },
              {
                question: "\"Ekmek\" kelimesinin İngilizcesi hangisidir?",
                options: ["Bread", "Rice", "Cheese", "Water"],
                correctIndex: 0,
              },
            ],
          },
          {
            type: "fillblank",
            title: "🍎 Cümleyi Tamamla",
            questions: [
              { sentence: "\"Peynir\" kelimesinin İngilizcesi ___ dir.", answer: "cheese" },
              { sentence: "\"Su\" kelimesinin İngilizcesi ___ dir.", answer: "water" },
              { sentence: "Bir şeyi sevdiğini söylemek için \"I ___...\" dersin.", answer: "like" },
              { sentence: "\"Pirinç\" kelimesinin İngilizcesi ___ dir.", answer: "rice" },
            ],
          },
          {
            type: "match",
            title: "🍎 Eşleştir",
            pairs: [
              { left: "Apple", right: "Elma" },
              { left: "I like", right: "Severim" },
              { left: "I don't like", right: "Sevmem" },
              { left: "Bread", right: "Ekmek" },
            ],
          },
        ],
      },
    ],
  },
];

export function getSubject(slug: string): Subject | undefined {
  return SUBJECTS.find((s) => s.slug === slug);
}

export function getUnit(slug: string, unitNumber: number): Unit | undefined {
  return getSubject(slug)?.units.find((u) => u.number === unitNumber);
}
