const menuData = [
    { 
        name: "كباب مشوي", 
        price: "150 ج.م", 
        category: "main", 
        image: "images/كباب مشوي.jpg",
        description: "كباب لحم مشوي على الفحم مع توابل خاصة" 
    },
    { 
        name: "أرز بسمتي", 
        price: "40 ج.م", 
        category: "main", 
        image: "images/ارز بسمتي.jpg",
        description: "أرز بسمتي مطبوخ مع توابل شرقية"
    },
    {name: "جمبري مشوي",
         price: "200 ج.م",
         category: "main",
         image: "images/جمبري مشوي1.jpg",
         description: "جمبري مشوي مع توابل خاصة"
    },

     {name: "فتة لحم",
         price: "180 ج.م",
          category: "main", 
          image: "images/فتة لحم.jpg",
          description: "فتة لحم مطبوخة مع توابل خاصة"
        },
        {name: "كباب حلة",
            price: "190 ج.م",
            category: "main",
            image: "images/كباب حلة.jpg",
            description: "كباب حلة مطبوخ مع توابل خاصة"
        },
        {
            name: "كفتة داوود باشا",
            price: "170 ج.م",
            category: "main",
            image: "images/كفتة داوود باشا.jpg",
            description: "كفتة داوود باشا مطبوخة مع توابل خاصة"
        },
        {
            name: "كبسة دجاج",
            price: "180 ج.م",
            category: "main",
            image: "images/كبسة دجاج.jpg",
            description: "كبسة دجاج مطبوخة مع توابل خاصة"

        },
        {
            name: "موزة ضاني",
            price: "200 ج.م",
            category: "main",
            image: "images/موزة ضاني.jpg",
            description: "موزة ضاني مطبوخة مع توابل خاصة"

        },
        {
            name: "كفتة لحم",
            price: "160 ج.م",
            category: "main",
            image: "images/كفتة لحم.jpg",
            description: "كفتة لحم مطبوخة مع توابل خاصة"
        },
        {
            name: "دجاج مشوي",
            price: "150 ج.م",
            category: "main",
            image: "images/دجاج مشوي.jpg",
            description: "دجاج مشوي على الفحم مع توابل خاصة"
        },
        {
          name: "كوفي لاتيه",
          price: "50 ج.م",
          category: "drinks",
          image: "images/كوفي لاتيه.jpg",
          description: "كوفي لاتيه مع حليب طازج ورغوة ناعمة"

        },
        {
            name: "شاي بالنعناع",
            price: "20 ج.م",
            category: "drinks",
            image: "images/شاي بالنعناع.jpg",
            description: "شاي بالنعناع الطازجة"
        },
        {
            name: "عصير برتقال",
            price: "30 ج.م",
            category: "drinks",
            image: "images/عصير برتقال.jpg",
            description: "عصير برتقال طازج"
        },
        {
            name: "عصير ليمون",
            price: "30 ج.م",
            category: "drinks",
            image: "images/عصير ليمون نعناع.jpg",
            description: "عصير ليمون طازج"
        },
        {
            name: "عصير فراولة",
            price: "40 ج.م",
            category: "drinks",
            image: "images/عصير فراولة.jpg",
            description: "عصير فراولة طازج"
        },
        {
            name: "عصير مانجو",
            price: "40 ج.م",
            category: "drinks",
            image: "images/عصير مانجو.jpg",
            description: "عصير مانجو طازج"
        },
        {
            name: "عصير تفاح",
            price: "40 ج.م",
            category: "drinks",
            image: "images/عصير تفاح.jpg",
            description: "عصير تفاح طازج"
        },
        {
            name: "عصير جوافة",
            price: "40 ج.م",
            category: "drinks",
            image: "images/عصير جوافة.jpg",
            description: "عصير جوافة طازج"
        },
        {
            name: "عصير أناناس",
            price: "40 ج.م",
            category: "drinks",
            image: "images/عصير أناناس.jpg"
        },
        {
            name: "ايس كوفي",
            price: "50 ج.م",
            category: "drinks",
            image: "images/ايس كوفي.jpg",
            description: "ايس كوفي من حبوب القهوة الفاخرة"
        },
        {
            name: "وافل",
            price: "60 ج.م",
            category: "desserts",
            image: "images/وافل.jpg",
            description: "وافل مقرمش مع صوص الشوكولاتة والفواكه"
        },
        {
            name: "بان كيك",
            price: "50 ج.م",
            category: "desserts",
            image: "images/بان كيك.jpg",
            description: "بان كيك طري مع شراب القيقب والفواكه"

        },
        {
            name: "كيك",
            price: "70 ج.م",
            category: "desserts",
            image: "images/كيك.jpg",
            description: "كيك لذيذ بنكهات متعددة"
        },
        {
            name: "بسبوسة",
            price: "40 ج.م",
            category: "desserts",
            image: "images/بسبوسة.jpg",
            description: "بسبوسة طرية مع شراب السكر"
        },
        {
            name: "أم علي",
            price: "60 ج.م",
            category: "desserts",
            image: "images/أم علي.jpg",
            description: "أم علي لذيذة مع المكسرات والزبيب"
        },
        {
            name: "كنافة",
            price: "80 ج.م",
            category: "desserts",
            image: "images/كنافة.jpg",
            description: "كنافة مبرومة محشوة بالمكسرات"
        }


];


function displayMenu(items) {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;
    const whatsappNumber = "201065639112"; // ضعي رقم المطعم هنا بكود الدولة

    menuGrid.innerHTML = items.map(item => {
        // تجهيز نص الرسالة للواتساب
        const message = encodeURIComponent(`مرحبًا، أود طلب ${item.name} بسعر ${item.price}. هل هو متوفر؟`);
        const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

        return `
        <div class="item-card">
            <img src="${item.image}" alt="${item.name}" class="item-img">
            <div class="item-info">
                <h3>${item.name}</h3>
                <p class="desc">${item.description}</p>
                <div class="card-footer">
                    <span class="price">${item.price}</span>
                    <a href="${whatsappLink}" target="_blank" class="order-btn">اطلب واتساب</a>
                </div>
            </div>
        </div>
        `;
    }).join('');
}


function filterMenu(category) {
    // تغيير شكل الأزرار
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        displayMenu(menuData);
    } else {
        const filtered = menuData.filter(item => item.category === category);
        displayMenu(filtered);
    }
}

// عرض الكل عند التشغيل
displayMenu(menuData);


