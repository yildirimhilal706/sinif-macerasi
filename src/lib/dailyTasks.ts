import { SUBJECTS, type Subject } from "@/lib/content";

export type DailyTask = {
  id: string;
  label: string;
  emoji: string;
  category: "ders" | "sosyal";
  subjectSlug?: Subject["slug"];
};

const SUBJECT_TASK_POOL: Record<Subject["slug"], string[]> = {
  matematik: [
    "Evinde 10 tane nesne say ve onları büyükten küçüğe sırala",
    "Bir yemek tarifindeki ölçüleri incele, kaç kere yarım bardak kullanıldığını bul",
    "Ailenle markete gidince fiyatları toplayıp yaklaşık tutarı tahmin et",
    "Odandaki bir eşyayı adımlarınla ölç, kaç adım olduğunu say",
    "5'in katları olan 5 sayı yaz",
    "Bugün saatin kaç olduğuna bak ve okulun bitmesine kaç dakika kaldığını hesapla",
  ],
  turkce: [
    "Okuduğun bir kitaptan 3 yeni kelime öğren ve anlamlarına bak",
    "Bugün yaşadığın bir olayı 5 cümleyle anlatan kısa bir yazı yaz",
    "Bir deyim veya atasözü bul ve ailene ne anlama geldiğini anlat",
    "Sevdiğin bir kelimenin eş anlamlısını ve zıt anlamlısını bul",
    "Bir gazete veya dergiden bir cümle seç, öznesini ve yüklemini bul",
    "Bugün konuşurken en az 2 kere 'lütfen' ve 'teşekkür ederim' demeye çalış",
  ],
  resim: [
    "Evinizde gördüğün bir nesneyi sadece ana renkleri kullanarak çiz",
    "Pencereden dışarı bak ve gördüğün manzarayı 3 dakikada eskizle",
    "Bir kağıda sadece çizgilerle (dalgalı, düz, zikzak) bir desen oluştur",
    "Evindeki eşyalardan simetrik olan 3 tanesini bul",
    "Sevdiğin bir rengi bul ve o renkle ilgili 3 nesne say",
    "Kullanılmayan bir kağıt/kumaş parçasıyla küçük bir kolaj denemesi yap",
  ],
  beden: [
    "10 dakika boyunca dışarıda veya evde hareket et (yürüyüş, ip atlama, dans)",
    "Sevdiğin bir sporun kurallarını ailenden birine anlat",
    "20 kere yerinde zıpla ve nabzının nasıl değiştiğini hisset",
    "Isınma hareketlerinden 3 tanesini yap ve neden önemli olduğunu düşün",
    "Bugün su içmeyi unutma, en az 4 bardak su içmeye çalış",
    "Bir arkadaşınla veya kardeşinle kısa bir yarışma oyunu oyna",
  ],
  ingilizce: [
    "5 yeni İngilizce kelime öğren ve bir cümlede kullanmayı dene",
    "Evindeki 5 eşyanın İngilizcesini bul",
    "\"Hello, my name is...\" cümlesini kullanarak kendini İngilizce tanıt",
    "Sevdiğin bir hayvanın İngilizcesini öğren ve rengini İngilizce söyle",
    "1'den 10'a kadar İngilizce say",
    "Bugün gördüğün bir şeyin rengini İngilizce olarak söyle",
  ],
};

const SOCIAL_TASK_POOL: string[] = [
  "Ailenden birine bugün küçük bir yardımda bulun",
  "Bir arkadaşına ya da kardeşine güzel bir iltifat et",
  "Bugün öğrendiğin yeni bir şeyi birine anlat",
  "Biriyle konuşurken onu dikkatle dinle, sözünü kesme",
  "Kendine bugün yaptığın güzel bir şey için teşekkür et",
  "Bir arkadaşının bugün nasıl hissettiğini sor ve dinle",
  "Evde bir görevi (masa toplama, oda düzenleme gibi) yardım istemeden yap",
  "Bugün sinirlendiğinde derin nefes alıp sakinleşmeyi dene",
  "Ailenle birlikte kısa bir sohbet için telefonları kapat",
  "Bir arkadaşınla oyuncağını veya bir şeyini paylaş",
];

function hashSeed(dateKey: string, salt: string): number {
  let hash = 0;
  const str = dateKey + salt;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function todayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDailyTasks(dateKey: string): DailyTask[] {
  const tasks: DailyTask[] = [];

  for (const subject of SUBJECTS) {
    const pool = SUBJECT_TASK_POOL[subject.slug];
    const index = hashSeed(dateKey, subject.slug) % pool.length;
    tasks.push({
      id: `${subject.slug}-${index}`,
      label: pool[index],
      emoji: subjectEmoji(subject.slug),
      category: "ders",
      subjectSlug: subject.slug,
    });
  }

  const socialCount = 2;
  const usedIndices = new Set<number>();
  for (let i = 0; i < socialCount; i++) {
    let index = hashSeed(dateKey, `sosyal-${i}`) % SOCIAL_TASK_POOL.length;
    while (usedIndices.has(index)) {
      index = (index + 1) % SOCIAL_TASK_POOL.length;
    }
    usedIndices.add(index);
    tasks.push({
      id: `sosyal-${index}`,
      label: SOCIAL_TASK_POOL[index],
      emoji: "🤝",
      category: "sosyal",
    });
  }

  return tasks;
}

function subjectEmoji(slug: Subject["slug"]): string {
  switch (slug) {
    case "matematik":
      return "🔢";
    case "turkce":
      return "📖";
    case "resim":
      return "🎨";
    case "beden":
      return "⚽";
    case "ingilizce":
      return "🌍";
  }
}
