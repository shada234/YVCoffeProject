/**
 * menuData.js
 * Server-side static catalog used by the frontend to render menus per station.
 */

const menuData = {
    // ===== Dairy cafeteria station (חלבי) =====

cafeteria_dairy: {
      // Category: Build-your-own mains (customizable items)

  " מנות בהרכבה אישית 🍽": [
    {
      name: "סלט בהרכבה אישית",
      price: "20₪",
      image: "images/custom-salad.png",
       // Customization options for this item

      extras: {
        sizes: [
          { name: "קטן", price: 0 },
          { name: "בינוני", price: 3 },
          { name: "גדול", price: 5 }
        ],
        base: ["חסה", "כרוב", "עגבניות", "מלפפון", "גזר", "בצל", "פסטה"],
        toppings: [
          { name: "ביצה קשה", price: 2 },
          { name: "תירס", price: 0 },
          { name: "טונה", price: 3 },
          { name: "זיתים ירוקים", price: 0 },
          { name: "זיתים שחורים", price: 0 },
          { name: "פטריות", price: 1 },
          { name: "גבינה בולגרית", price: 2 }
        ],
        dressings: ["שום", "שמן זית", "אלף האיים", "לימון"]
      }
    },
    {
      name: "פיצה אישית",
      price: "25₪",
      image: "images/pizaaa.png",
      extras: {
        sizes: [
          { name: "קטן", price: 0 },
          { name: "בינוני", price: 3 },
          { name: "גדול", price: 6 }
        ],
        cheese: ["צהובה", "בולגרית"],
        sauce: ["רוטב עגבניות", "רוטב שום"],
        toppings: [
          { name: "זיתים", price: 1 },
          { name: "פטריות", price: 2 },
          { name: "בצל", price: 0 },
          { name: "תירס", price: 1 },
          { name: "טונה", price: 3 }
        ]
      }
    },
    {
      name: "טוסט אישי",
      price: "18₪",
      image: "images/toast.png",
      extras: {
        sizes: [
          { name: "קטן", price: 0 },
          { name: "בינוני", price: 2 },
          { name: "גדול", price: 4 }
        ],
        bread: ["לבן", "חיטה מלאה"],
        cheese: ["צהובה", "בולגרית"],
        fillings: [
          { name: "זיתים", price: 0 },
          { name: "עגבניות", price: 0 },
          { name: "פטריות", price: 1 },
          { name: "בצל", price: 0 },
          { name: "ביצה", price: 2 }
        ]
      }
    }
  ],


// Category: Pasta dishes (with size price deltas)

"מנות פסטה 🍝": [
  {
    name: " פטוציני ברוטב עגבניות",
    price: "22₪",
    image: "images/tomatoFettuccine.png",
    extras: {
      sizes: [
        { name: "קטן", price: 0 },
        { name: "בינוני", price: 3 },
        { name: "גדול", price: 6 }
      ]
    }
  },
  {
    name: " פטוציני ברוטב שמנת",
    price: "24₪",
    image: "images/creamyFettuccine.png",
    extras: {
      sizes: [
        { name: "קטן", price: 0 },
        { name: "בינוני", price: 3 },
        { name: "גדול", price: 6 }
      ]
    }
  },
  {
    name: "רביולי במילוי גבינות",
    price: "26₪",
    image: "images/ravioli.png",
    extras: {
      sizes: [
        { name: "קטן", price: 0 },
        { name: "בינוני", price: 4 },
        { name: "גדול", price: 7 }
      ]
    }
  }
],
    // Category: Cold drinks (no extras)

        "משקאות קרים 🥤": [
            { name: "קולה", price: "5₪", image: "images/cola.png" },
            { name: "פנטה", price: "5₪", image: "images/fanta.png" },
            { name: "בקבוק פנטה", price: "5₪", image: "images/fanta2.png" },
            { name: "שוופס פירות יער", price: "8₪", image: "images/Schweppes_Fruit_Forest.png" },
            { name: "שוופס לימון סודה", price: "8₪", image: "images/Schweppes_Lemon_Soda.png" },
            { name: "ספרייט", price: "8₪", image: "images/sprait.png" },
            { name: "קולה זירו", price: "8₪", image: "images/zero.png" },
            { name: "זירו בכוס", price: "10₪", image: "images/zeroglass.png" }
        ],
        
    },
  
      // ===== Snack shop station =====

        snack_shop: {
            // Hot drinks; many include extras for size/milk/foam

            "משקאות חמים☕": [
                { name: "קפה אמריקאנו", price: "7₪", image: "images/americano.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה שחור", price: "7₪", image: "images/Black Coffee.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה הפוך", price: "7₪", image: "images/Cafe_Au_Lait.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["רגיל", "ללא קצף", "מעט קצף", "הרבה קצף"] } },
                { name: "אספרסו", price: "8₪", image: "images/Espresso.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה נס", price: "10₪", image: "images/Instant_Coffee.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["רגיל", "ללא קצף", "מעט קצף", "הרבה קצף"] } },
                { name: "מאקיאטו", price: "12₪", image: "images/Macchiato.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["מעט קצף", "הרבה קצף"] } },
                { name: "תה", price: "7₪", image: "images/Tea.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "שוקו", price: "8₪", image: "images/shoko.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: [] } }
                ],

          // Cold drinks (no extras)
            "משקאות קרים🥤": [
                { name: "שוקו קר", price: "10₪", image: "images/Iced_Chocolate.png" },
                { name: "אמריקאנו קר", price: "10₪", image: "images/Iced_Americano.png" },
                { name: "קולה", price: "5₪", image: "images/cola.png" },
                { name: "פנטה", price: "5₪", image: "images/fanta.png" },
                { name: "בקבוק פנטה", price: "5₪", image: "images/fanta2.png" },
                { name: "שוופס פירות יער", price: "8₪", image: "images/Schweppes_Fruit_Forest.png" },
                { name: "שוופס לימון סודה", price: "8₪", image: "images/Schweppes_Lemon_Soda.png" },
                { name: "ספרייט", price: "8₪", image: "images/sprait.png" },
                { name: "קולה זירו", price: "8₪", image: "images/zero.png" },
                { name: "זירו בכוס", price: "10₪", image: "images/zeroglass.png" }
            ],

            // Bakery items
            "מאפים🥐": [
                { name: "קרוסון שקדים", price: "7₪", image: "images/Almond_Croissant.png" },
                { name: "קרוסון שוקולד", price: "10₪", image: "images/Chocolate_Croissant.png" },
                { name: "מאפה קינמון", price: "7₪", image: "images/Cinnamon_Pastry.png" },
                { name: "רוגלך", price: "10₪", image: "images/Rugelach.png" },
                { name: "בורקס גבינה", price: "7₪", image: "images/Cheese_Bourekas.png" },
                { name: "בורקס תפוחי אדמה", price: "10₪", image: "images/Potato_Bourekas.png" }
            ],


         // Sandwiches & salads
            "כריכים וסלטים🥪": [
                { name: "אבוקדו", price: "10₪", image: "images/Avocado_Roll.png" },
                { name: "סנדוויץ אבוקדו", price: "10₪", image: "images/Avocado_Sandwich.png" },
                { name: "סלט ביצים", price: "10₪", image: "images/Egg_Salad_Sandwich.png" },
                { name: "סנדוויץ טונה", price: "18₪", image: "images/Tuna_Sandwich.png" },
                { name: "רול טונה", price: "20₪", image: "images/Tuna_Roll.png" },
                { name: "סנדוויץ חביתה", price: "15₪", image: "images/Omelet_Sandwich.png" },
               
            ],

          // Snacks & sweets
            "חטיפים ומתוקים🍫": [
                { name: "חטיף אנרגי", price: "5₪", image: "images/Energy_Granola_Bar.png" },
                { name: "קוקי פאדג שוקולד", price: "5₪", image: "images/Chocolate_Fudge_Cookie.png" },
                { name: "כדורי קליק", price: "8₪", image: "images/Klik_Balls.png" },
                { name: "עוגיית קליק", price: "8₪", image: "images/Klik_Biscuit.png" },
                { name: "קורנפלקס קליק", price: "9₪", image: "images/Klik_Cereal.png" },
                { name: "כדורי קליק לבנים", price: "8₪", image: "images/Klik_White_Balls.png" },
                { name: "לואקר קוביות שוקולד", price: "12₪", image: "images/Loacker_Quadratini_chocolate.png" },
                { name: "סנדוויץ לואקר וניל", price: "10₪", image: "images/Loacker_Sandwich_Vanilla.png" },
                { name: "מיני לואקר שוקולד", price: "6₪", image: "images/Mini_Loacker_Chocolate.png" },
                { name: "מיני לואקר אגוזים", price: "6₪", image: "images/Mini_Loacker_Hazelnut.png" },
                { name: "מיני לואקר וניל", price: "6₪", image: "images/Mini_Loacker_Vanilla.png" },
                { name: "מגנום שקדים פרימיום", price: "14₪", image: "images/Premium_Almond_Magnum.png" },
                { name: "חטיף חלבון עוגיות", price: "12₪", image: "images/Protein_Bar_Cookie.png" },
                { name: "עוגיית פאדג וניל", price: "10₪", image: "images/Vanilla_Fudge_Cookie.png" },
                { name: "וופלים שוקולד", price: "9₪", image: "images/Wafers_Chocolate.png" }
            ]
        },
        
      // ===== Coffee bar station =====

        coffee_bar: {
                "משקאות חמים☕": [
                { name: "קפה אמריקאנו", price: "7₪", image: "images/americano.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה שחור", price: "7₪", image: "images/Black Coffee.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה הפוך", price: "7₪", image: "images/Cafe_Au_Lait.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["רגיל", "ללא קצף", "מעט קצף", "הרבה קצף"] } },
                { name: "אספרסו", price: "8₪", image: "images/Espresso.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה נס", price: "10₪", image: "images/Instant_Coffee.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["רגיל", "ללא קצף", "מעט קצף", "הרבה קצף"] } },
                { name: "מאקיאטו", price: "12₪", image: "images/Macchiato.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["מעט קצף", "הרבה קצף"] } },
                { name: "תה", price: "7₪", image: "images/Tea.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "שוקו", price: "8₪", image: "images/shoko.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: [] } }
                ],

            "משקאות קרים🥤": [
                { name: "שוקו קר", price: "10₪", image: "images/Iced_Chocolate.png" },
                { name: "אמריקאנו קר", price: "10₪", image: "images/Iced_Americano.png" },
                { name: "קולה", price: "5₪", image: "images/cola.png" },
                { name: "פנטה", price: "5₪", image: "images/fanta.png" },
                { name: "בקבוק פנטה", price: "5₪", image: "images/fanta2.png" },
                { name: "שוופס פירות יער", price: "8₪", image: "images/Schweppes_Fruit_Forest.png" },
                { name: "שוופס לימון סודה", price: "8₪", image: "images/Schweppes_Lemon_Soda.png" },
                { name: "ספרייט", price: "8₪", image: "images/sprait.png" },
                { name: "קולה זירו", price: "8₪", image: "images/zero.png" },
                { name: "זירו בכוס", price: "10₪", image: "images/zeroglass.png" }
            ],
            "מאפים🥐": [
                { name: "קרוסון שקדים", price: "7₪", image: "images/Almond_Croissant.png" },
                { name: "קרוסון שוקולד", price: "10₪", image: "images/Chocolate_Croissant.png" },
                { name: "מאפה קינמון", price: "7₪", image: "images/Cinnamon_Pastry.png" },
                { name: "רוגלך", price: "10₪", image: "images/Rugelach.png" },
                { name: "בורקס גבינה", price: "7₪", image: "images/Cheese_Bourekas.png" },
                { name: "בורקס תפוחי אדמה", price: "10₪", image: "images/Potato_Bourekas.png" }
            ],
            "כריכים וסלטים🥪": [
                { name: "אבוקדו", price: "10₪", image: "images/Avocado_Roll.png" },
                { name: "סנדוויץ אבוקדו", price: "10₪", image: "images/Avocado_Sandwich.png" },
                { name: "סלט ביצים", price: "10₪", image: "images/Egg_Salad_Sandwich.png" },
                { name: "סנדוויץ טונה", price: "18₪", image: "images/Tuna_Sandwich.png" },
                { name: "רול טונה", price: "20₪", image: "images/Tuna_Roll.png" },
                { name: "סנדוויץ חביתה", price: "15₪", image: "images/Omelet_Sandwich.png" },
              
            ],
            "חטיפים ומתוקים🍫": [
                { name: "חטיף אנרגי", price: "5₪", image: "images/Energy_Granola_Bar.png" },
                { name: "קוקי פאדג שוקולד", price: "5₪", image: "images/Chocolate_Fudge_Cookie.png" }
            ]
        },

        // ===== Service bar station =====

        service_bar: {
            "משקאות חמים☕": [
                { name: "קפה אמריקאנו", price: "7₪", image: "images/americano.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה שחור", price: "7₪", image: "images/Black Coffee.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה הפוך", price: "7₪", image: "images/Cafe_Au_Lait.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["רגיל", "ללא קצף", "מעט קצף", "הרבה קצף"] } },
                { name: "אספרסו", price: "8₪", image: "images/Espresso.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "קפה נס", price: "10₪", image: "images/Instant_Coffee.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["רגיל", "ללא קצף", "מעט קצף", "הרבה קצף"] } },
                { name: "מאקיאטו", price: "12₪", image: "images/Macchiato.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: ["מעט קצף", "הרבה קצף"] } },
                { name: "תה", price: "7₪", image: "images/Tea.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [], foam: [] } },
                { name: "שוקו", price: "8₪", image: "images/shoko.png", extras: { sizes: [{ name: "כוס רגילה", price: 0 }, { name: "כוס גדולה", price: 2 }], milkTypes: [{ name: "רגיל", price: 0 }, { name: "סויה", price: 0 }, { name: "שיבולת שועל", price: 2 }], foam: [] } }
                ],
            "משקאות קרים🥤": [
                { name: "שוקו קר", price: "10₪", image: "images/Iced_Chocolate.png" },
                { name: "אמריקאנו קר", price: "10₪", image: "images/Iced_Americano.png" },
                { name: "קולה", price: "5₪", image: "images/cola.png" },
                { name: "פנטה", price: "5₪", image: "images/fanta.png" },
                { name: "בקבוק פנטה", price: "5₪", image: "images/fanta2.png" },
                { name: "שוופס פירות יער", price: "8₪", image: "images/Schweppes_Fruit_Forest.png" },
                { name: "שוופס לימון סודה", price: "8₪", image: "images/Schweppes_Lemon_Soda.png" },
                { name: "ספרייט", price: "8₪", image: "images/sprait.png" },
                { name: "קולה זירו", price: "8₪", image: "images/zero.png" },
                { name: "זירו בכוס", price: "10₪", image: "images/zeroglass.png" }
            ],
            "מאפים🥐": [
                { name: "קרוסון שקדים", price: "7₪", image: "images/Almond_Croissant.png" },
                { name: "קרוסון שוקולד", price: "10₪", image: "images/Chocolate_Croissant.png" },
                { name: "מאפה קינמון", price: "7₪", image: "images/Cinnamon_Pastry.png" },
                { name: "רוגלך", price: "10₪", image: "images/Rugelach.png" },
                { name: "בורקס גבינה", price: "7₪", image: "images/Cheese_Bourekas.png" },
                { name: "בורקס תפוחי אדמה", price: "10₪", image: "images/Potato_Bourekas.png" }
            ],
            "כריכים וסלטים🥪": [
                { name: "אבוקדו", price: "10₪", image: "images/Avocado_Roll.png" },
                { name: "סנדוויץ אבוקדו", price: "10₪", image: "images/Avocado_Sandwich.png" },
                { name: "סלט ביצים", price: "10₪", image: "images/Egg_Salad_Sandwich.png" },
                { name: "סנדוויץ טונה", price: "18₪", image: "images/Tuna_Sandwich.png" },
                { name: "רול טונה", price: "20₪", image: "images/Tuna_Roll.png" },
                { name: "סנדוויץ חביתה", price: "15₪", image: "images/Omelet_Sandwich.png" },
                { name: "סלט בהרכבה אישית", price: "20₪", image: "images/custom-salad.png", extras: { base: ["חסה", "כרוב", "עגבניות", "מלפפון", "גזר", "בצל", "פסטה"], toppings: [{ name: "ביצה קשה", price: 2 }, { name: "תירס", price: 0 }, { name: "טונה", price: 3 }, { name: "זיתים ירוקים", price: 0 }, { name: "זיתים שחורים", price: 0 }, { name: "פטריות", price: 1 }, { name: "גבינה בולגרית", price: 2 }], dressings: ["שום", "שמן זית", "אלף האיים", "לימון"] } },
                { name: "פיצה אישית", price: "25₪", image: "images/pizaaa.png", extras: { cheese: ["צהובה", "בולגרית"], sauce: ["רוטב עגבניות", "רוטב שום"], toppings: [{ name: "זיתים", price: 1 }, { name: "פטריות", price: 2 }, { name: "בצל", price: 0 }, { name: "תירס", price: 1 }, { name: "טונה", price: 3 }] } },
                { name: "טוסט אישי", price: "18₪", image: "images/toast.png", extras: { bread: ["לבן", "חיטה מלאה"], cheese: ["צהובה", "בולגרית"], fillings: [{ name: "זיתים", price: 0 }, { name: "עגבניות", price: 0 }, { name: "פטריות", price: 1 }, { name: "בצל", price: 0 }, { name: "ביצה", price: 2 }] } }


            ],
            "חטיפים ומתוקים🍫": [
                { name: "חטיף אנרגי", price: "5₪", image: "images/Energy_Granola_Bar.png" },
                { name: "קוקי פאדג שוקולד", price: "5₪", image: "images/Chocolate_Fudge_Cookie.png" },
                { name: "כדורי קליק", price: "8₪", image: "images/Klik_Balls.png" },
                { name: "עוגיית קליק", price: "8₪", image: "images/Klik_Biscuit.png" },
                { name: "קורנפלקס קליק", price: "9₪", image: "images/Klik_Cereal.png" },
                { name: "עוגייה קליק", price: "8₪", image: "images/Klik_Cookie.png" },
                { name: "קליק קורנפלקס", price: "9₪", image: "images/Klik_Cornflakes.png" },
                { name: "כדורי קליק לבנים", price: "8₪", image: "images/Klik_White_Balls.png" },
                { name: "לואקר קוביות שוקולד", price: "12₪", image: "images/Loacker_Quadratini_chocolate.png" },
                { name: "סנדוויץ לואקר וניל", price: "10₪", image: "images/Loacker_Sandwich_Vanilla.png" },
                { name: "חטיף חלבון עוגיות", price: "12₪", image: "images/Protein_Bar_Cookie.png" }
            ]
        },

          // ===== Meat cafeteria station (בשרי) =====

        cafeteria_meat: {
              // Starters / sides

            "מנות ראשונות 🍽️": [
              { name: "פסטה קטנה", price: "10₪", image: "images/פסטה קטנה.png" },
              { name: "אורז עם ירקות", price: "8₪", image: "images/אורז עם ירקות.png" },
              { name: "תפוחי אדמה", price: "8₪", image: "images/תפוחי אדמה.png" },
              { name: "קוסקוס עם ירקות", price: "9₪", image: "images/קוסקוס עם ירקות.png" }
            ],

              // Mains

            "מנות עיקריות 🍛": [
              { name: "שניצל עוף", price: "18₪", image: "images/שניצל עוף.png" },
              { name: "חזה עוף", price: "18₪", image: "images/חזה עוף.png" },
              { name: "קציצות ברוטב עגבניות", price: "20₪", image: "images/קציצות ברוטב עגבניות.png" },
              { name: "אורז לבן", price: "7₪", image: "images/אורז לבן.png" },
              { name: "שווארמה", price: "22₪", image: "images/שווארמה.png" },
              { name: "מוקפץ", price: "18₪", image: "images/מקופץ.png" },
              { name: "פרגית", price: "21₪", image: "images/פרגית.png" },
              { name: "קבב", price: "20₪", image: "images/קבב.png" }
            ],

              // Salads
            "סלטים 🥗": [
              { name: "סלט ירקות", price: "6₪", image: "images/סלט ירקות.png" },
              { name: "סלט טונה", price: "9₪", image: "images/סלט טונה.png" },
              { name: "סלט קינואה", price: "9₪", image: "images/סלט קינואה.png" },
              { name: "סלט יווני", price: "10₪", image: "images/סלט יווני.png" },
              { name: "סלט חסה", price: "6₪", image: "images/סלט חסה.png" },
              { name: "סלט עדשים", price: "8₪", image: "images/סלט עדשים.png" },
              { name: "סלט פסטה קר", price: "9₪", image: "images/סלט פסטה קר.png" }
            ],

            // Cold drinks
           "משקאות קרים 🥤": [
            { name: "קולה", price: "5₪", image: "images/cola.png" },
            { name: "פנטה", price: "5₪", image: "images/fanta.png" },
            { name: "בקבוק פנטה", price: "5₪", image: "images/fanta2.png" },
            { name: "שוופס פירות יער", price: "8₪", image: "images/Schweppes_Fruit_Forest.png" },
            { name: "שוופס לימון סודה", price: "8₪", image: "images/Schweppes_Lemon_Soda.png" },
            { name: "ספרייט", price: "8₪", image: "images/sprait.png" },
            { name: "קולה זירו", price: "8₪", image: "images/zero.png" },
            { name: "זירו בכוס", price: "10₪", image: "images/zeroglass.png" }
        ],
          }
    };             
    
    // Export for use in routes/controllers

    module.exports = menuData;
