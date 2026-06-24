  let students = [
  {
    id: 1,
    name: "Simli quloqchin D21",
    description:
      "Asosiy xususiyatlari: 3,5 mm raz'emli smartfon va planshetlar uchun mo'ljallangan.Ovoz va dizayn: Super Bass texnologiyasi va qulay kiyish uchun yengil quloq ichidagi dizayn bilan jihozlangan.",
    category: "Aksessuarlar",
    price: 80,
    link: "https://uzum.uz/uz/product/simli-quloqchin-d21-oq---5-2925273?skuId=10724787",
    image: "https://images.uzum.uz/d8odu4a1146tv07844gg/t_product_540_high.jpg",
  },
  {
    id: 2,
    name: "Kovrik",
    description: "Komyuter sichqonchasi uchun gilamcha, 5 xil rangda, 21x25",
    category: "Aksessuarlar",
    price: 91,
    image: "https://images.uzum.uz/d793osq1146ojv9c295g/t_product_540_high.jpg",
  },
  {
    id: 3,
    name: "Telefon va planshetlar uchun taglik",
    description:
      "elefon va planshet uchun plastik buklanadigan taglik — uyda, ofisda va safarda foydalanish uchun qulay aksessuar..",
    category: "Aksessuarlar",
    price: 95,
    image: "https://images.uzum.uz/d80r0321146tv06v9mjg/feedback_40.jpg",
  },
  {
    id: 4,
    name: "MEMO qoplamalari",
    description:
      "Smartfon, PUBG, Fortnite o‘yinlari uchun sensor barmoqlar, MEMO o‘yin qo‘lqoplari",
    category: "Aksessuarlar",
    price: 96,
    link: "https://uzum.uz/uz/product/smartfon-pubg-fortnite-indigo---251-464838?skuId=8076063",
    image: "https://images.uzum.uz/d5i8c33tqdhu87jrha20/original.jpg",
  },
  {
    id: 5,
    name: "Universal OTG Type-C",
    description: "Universal OTG Type-C dan USB, USB dan Type-C ga.",
    category: "Aksessuarlar",
    price: 99,
    image: "https://images.uzum.uz/d2a7nr52lln4bo5daklg/original.jpg",
    link: "https://uzum.uz/uz/product/universal-otg-typec-dan-usb-usb-qora---1-1870927?skuId=6572523",
  },
  {
    id: 6,
    name: "Hohlagan telfonga mos g'iloflar",
    description: "Istalgam telefon markasi uchun mos qopchiqlar",
    category: "Aksessuarlar",
    price: 94,
    image: "https://images.uzum.uz/d360kafiub30vbrug5cg/original.jpg",
  },
  {
    id: 7,
    name: "IPhone Lightning adapteri",
    description:
      "AUX to Type-C va LIGHTNING adapteri 3,5 mm raz'emli aksessuarlarni Type-C va LIGHTNING raz'emli zamonaviy qurilmalarga ulash uchun ideal yechimdir. Ushbu adapter tufayli siz har qanday naushnik yoki naushnikni smartfon, planshet yoki noutbukga ulashda ajoyib ovoz sifatidan bahramand bo'lishingiz mumkin.",
    category: "Aksessuarlar",
    price: 108,
    image: "https://images.uzum.uz/d2rd30l2llnd6jukcch0/original.jpg",
  },
  {
    id: 8,
    name: "Bolalar qo'l soati, elektron, qizlar va o'g'il bolalar uchun",
    description:
      "Bolalar qo'l soati, sensorli, elektron, qizlar va o'g'il bolalar uchun",
    category: "Aksessuarlar",
    price: 126,
    image: "https://images.uzum.uz/ct0cnbdpq3ggq63eqi8g/original.jpg",
    link: "https://uzum.uz/uz/product/bolalar-qol-soati-qora---1-1361451?skuId=4396023",
  },
  {
    id: 9,
    name: "Germetik g‘ilof telefonigizni suvdan himoya qiling",
    description:
      "* iPhone, Samsung, Xiaomi, Huawei va boshqa 6,7 dyuymgacha bo'lgan telefonlarga mos keladi",
    category: "Aksessuarlar",
    price: 134,
    image: "https://images.uzum.uz/d06b1aei4n37npaq9vd0/original.jpg",
  },
  {
    id: 10,
    name: "Stol Chirog'i (Smart LED)",
    description: "Yorug'lik rejimini ko'zga moslab o'zgartiruvchi chiroq.",
    category: "Texnika",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 11,
    name: "Motivatsion Kitob To'plami",
    description: "Muvaffaqiyatga erishgan insonlar haqida 3 ta eng sara kitob.",
    category: "Kitoblar",
    price: 1400,
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 12,
    name: "Sayohat Ryukzaki",
    description: "Katta sig'imli, ko'p cho'ntakli sayohat xaltasi.",
    category: "Aksessuarlar",
    price: 2100,
    image:

      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 13,
    name: "Brendli Kepka",
    description: "Quyoshdan himoya qiluvchi premium materialdan kepka.",
    category: "Kiyim",
    price: 500,
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 14,
    name: "Ingliz tili speaking kursi",
    description: "Native speaker bilan 1 oylik jonli suhbat kursi.",
    category: "Kurslar",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 15,
    name: "Powerbank 20000mAh",
    description: "Tezkor quvvatlovchi (PD 22.5W) ixcham powerbank.",
    category: "Texnika",
    price: 1700,
    image:
      "https://images.unsplash.com/photo-1609592424209-dd16255704fa?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 16,
    name: "Suv idishi (Sport)",
    description: "Ekologik toza materialdan tayyorlangan sport idishi.",
    category: "Aksessuarlar",
    price: 400,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 17,
    name: "Grafik Planshet",
    description: "Rasm chizishni va dizaynni o'rganuvchilar uchun ideal.",
    category: "Texnika",
    price: 3800,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 18,
    name: "Zamonaviy Futbolka",
    description: "Maxsus printga ega oversized qulay futbolka.",
    category: "Kiyim",
    price: 700,
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 19,
    name: "UX/UI Dizayn sirlari",
    description: "Professional dizaynerlardan mukammal qo'llanma kitob.",
    category: "Kitoblar",
    price: 1000,
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 20,
    name: "Stol gilamchasi (RGB Deskmat)",
    description:
      "Sichqoncha sirpanishi uchun juda mayin va chetlari yonuvchi gilamcha.",
    category: "Aksessuarlar",
    price: 900,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600",
  },
];



let searchCards = document.querySelector(".search-cards");
students.map((el) => {
    searchCards.innerHTML += `
  
    <div class="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
            src=${el.image}
            alt="Simli quloqchin D21"
            class="w-full h-64 object-cover"
        >

        <div class="p-5">
            <span class="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
               ${el.category}
            </span>

            <h2 class="text-xl font-bold mt-3">
               ${el.name}
            </h2>

            <p class="text-gray-600 text-sm mt-2">
               ${el.description}
            </p>

            <div class="mt-4">
                <span class="text-2xl font-bold text-green-600">
                  ${el.price} so'm
                </span>
            </div>

            <button onclick="deleteStudent(${el.id})" class="bg-red-500 text-white rounded-[10px] px-[10px] p-[5px]">ochirish</button>
        </div>
    </div>

`
})
function deleteStudent(studentid) {
    students = students.filter((el) => el.id !== studentid);
    searchCards.innerHTML = "";
    students.map((el) => { 
      searchCards.innerHTML += ` 
    <div class="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
            src=${el.image}
            alt="Simli quloqchin D21"
            class="w-full h-64 object-cover"
        >

        <div class="p-5">
            <span class="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
               ${el.category}
            </span>

            <h2 class="text-xl font-bold mt-3">
               ${el.name}
            </h2>

            <p class="text-gray-600 text-sm mt-2">
               ${el.description}
            </p>

            <div class="mt-4">
                <span class="text-2xl font-bold text-green-600">
                  ${el.price} so'm
                </span>
            </div>

            <button onclick="deleteStudent(${el.id})" class="bg-red-500 text-white rounded-[10px] px-[10px] p-[5px]">ochirish</button>
        </div>
    </div>`

    });
}
// 

let cards = document.querySelector(".cards");

function showproducts() {
    cards.innerHTML = "" ;
    
    students.map((el) => {
    cards.innerHTML += 
    ` 
    <div class="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
            src=${el.image}
            alt="Simli quloqchin D21"
            class="w-full h-64 object-cover"
        >

        <div class="p-5">
            <span class="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
               ${el.category}
            </span>

            <h2 class="text-xl font-bold mt-3">
               ${el.name}
            </h2>

            <p class="text-gray-600 text-sm mt-2">
               ${el.description}
            </p>

            <div class="mt-4">
                <span class="text-2xl font-bold text-green-600">
                  ${el.price} so'm
                </span>
            </div>

            <button onclick="deleteStudent(${el.id})" class="bg-red-500 text-white rounded-[10px] px-[10px] p-[5px]">ochirish</button>
        </div>
    </div>`
}
 )} 
showproducts();
let form = document.querySelector(".form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let obj = {
        id: Number(e.target[0].value),
        name: e.target[1].value,
        price: e.target[2].value,
        category: e.target[3].value,
        image: e.target[4].value,
        description: "Yangi mahsulot"
    };

    students.push(obj);

    showproducts();

    form.reset();
});