document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link")
  const pageSections = document.querySelectorAll(".page-section")
  const ctaButtons = document.querySelectorAll(".cta-button[data-section]")
  const categoryItems = document.querySelectorAll(".category-item")
  const budgetItems = document.querySelectorAll(".budget-item")
  const usageItems = document.querySelectorAll(".usage-item")
  const backButtons = document.querySelectorAll(".back-button")
  const getSuggestionsBtn = document.getElementById("get-suggestions-btn")
  const resultsContainer = document.getElementById("resultsContainer")
  const loginForm = document.getElementById("loginForm")
  const skipLoginBtn = document.getElementById("skipLoginBtn")
  const cartCountElement = document.getElementById("cart-count")
  const cartContainer = document.getElementById("cartContainer")
  const cartTotalElement = document.getElementById("cartTotal")
  const checkoutBtn = document.getElementById("checkoutBtn")
  const backToCartBtn = document.getElementById("backToCartBtn")
  const placeOrderBtn = document.getElementById("placeOrderBtn")
  const checkoutSubtotalElement = document.getElementById("checkoutSubtotal")
  const checkoutTaxElement = document.getElementById("checkoutTax")
  const checkoutTotalElement = document.getElementById("checkoutTotal")
  const paymentOptions = document.querySelectorAll('input[name="paymentMethod"]')
  const cardDetailsSection = document.getElementById("cardDetails")
  const upiDetailsSection = document.getElementById("upiDetails")
  const orderIdElement = document.getElementById("orderId")

  // Selection state
  let selectedCategory = ""
  let selectedBudget = ""
  let selectedUsage = ""
  let cart = []
  let isLoggedIn = false

  // Mock user data
  const users = [
    { username: "user1", password: "pass1" },
    { username: "user2", password: "pass2" },
  ]

  // Mock suggestions data with images
  const suggestions = {
    mobile: {
      "10000-20000": {
        gaming: [
          {
            id: "m1",
            name: "Realme Narzo 70",
            price: 15000,
            description: "A budget-friendly smartphone optimized for mobile gaming.",
            image: "realme.png?height=5&width=5",
          },
          {
            id: "m2",
            name: "Iqoo",
            price: 18000,
            description: "Entry-level gaming smartphone with decent performance.",
            image: "iqoo.png",
          },
        ],
        general: [
          {
            id: "m3",
            name: "All-Purpose Smartphone",
            price: 12000,
            description: "A reliable smartphone for everyday use.",
            image: "m9.webp",
          },
          {
            id: "m4",
            name: "Feature-rich Phone",
            price: 16000,
            description: "A smartphone with good features for daily use.",
            image: "m18..jpg",
          },
        ],
        business: [
          {
            id: "m5",
            name: "Business Essential Phone",
            price: 14000,
            description: "A reliable smartphone for business professionals.",
            image: "g23.webp",
          },
          {
            id: "m6",
            name: "Professional Smartphone",
            price: 19000,
            description: "A smartphone designed for business use with security features.",
            image: "m12.jpg",
          },
        ],
      },
      "20000-30000": {
        gaming: [
          {
            id: "m7",
            name: "Mid-range Gaming Phone",
            price: 25000,
            description: "iQOO Z10x 5G (Titanium, 8GB RAM, 128GB Storage) | 6500 mAh Large Capacity Battery | Dimensity 7300 Processor | Military-Grade Certified Durability",
            image: "g23.webp",
          },
          {
            id: "m8",
            name: "Gaming Optimized Phone",
            price: 28000,
            description: "iQOO Z9s 5G (Onyx Green, 8GB RAM, 256GB Storage) | 120 Hz 3D Curved AMOLED Display | 5500 mAh Ultra-Thin Battery | Dimesity 7300 5G Processor | Sony IMX882 OIS Camera with Aura Light",
            image: "g28.jp",
          
          },
        ],
        general: [
          {
            id: "m9",
            name: "Premium Everyday Phone",
            price: 22000,
            description: "Samsung Galaxy M35 5G (Daybreak Blue,8GB RAM,256GB Storage)| Corning Gorilla Glass Victus+| AnTuTu Score 595K+ | Vapour Cooling Chamber | 6000mAh Battery | 120Hz Super AMOLED Display| Without Charger",
            image:"/m9.webp",
          },
          {
            id: "m10",
            name: "Feature-packed Phone",
            price: 26000,
            description: "A smartphone with excellent camera and battery life.",
            image: "m10.webp",
          },
        ],
        business: [
          {
            id: "m11",
            name: "Business Pro Phone",
            price: 24000,
            description: "realme GT 6T 5G (Fluid Silver,8GB RAM+256GB Storage) | India's 1st 7+ Gen 3 Flagship Chipset | 1.5M + AnTuTu Score | 5500mAh+120W | The World's Brightest Flagship Display",
            image: "m11.webp",
          },
          {
            id: "m12",
            name: "Enterprise Smartphone",
            price: 29000,
            description: "Motorola Edge 50 Fusion 5G (Forest Blue, 12GB RAM, 256GB Storage)",
            image: "m12.jpg",
          },
        ],
      },
      "30000-40000": {
        gaming: [
          {
            id: "m13",
            name: "High-end Gaming Phone",
            price: 35000,
            description: "Vivo V50 5G (Titanium Grey, 12GB RAM, 512GB Storage) with No Cost EMI/Additional Exchange Offers",
            image: "m13.jpg",
          },
          {
            id: "m14",
            name: "Gaming Beast Phone",
            price: 38000,
            description: "OPPO Reno13 5G (Sky Blue, 12GB RAM, 512GB Storage)",
            image: "m14.webp",
          },
        ],
        general: [
          {
            id: "m15",
            name: "Premium Flagship Phone",
            price: 32000,
            description: "POCO X6 5G (Mirror Black, 12 GB RAM 512 GB Storage)",
            image: "m15.jpg",
          },
          {
            id: "m16",
            name: "Advanced Smartphone",
            price: 36000,
            description: "Xiaomi 14 CIVI (Shadow Black, 8GB RAM, 256GB Storage)",
            image: "m16.jpg",
          },
        ],
        business: [
          {
            id: "m17",
            name: "Executive Smartphone",
            price: 34000,
            description: "Samsung Galaxy A35 5G (Awesome Iceblue, 8GB RAM, 256GB Storage) | Premium Glass Back | 50 MP Main Camera (OIS)",
            image: "m17.jpg",
          },
          {
            id: "m18",
            name: "Secure Business Phone",
            price: 39000,
            description: "realme GT 7 Pro (Mars Orange,16GB+512GB) |India's First Snapdragon 8 Elite Processor | 3X Periscope Flagship Camera| RealWorld Eco² OLED Plus Display",
            image: "m18.jpg",
          },
        ],
      },
      "40000+": {
        gaming: [
          {
            id: "m19",
            name: "Ultra Gaming Phone",
            price: 45000,
            description: "Vivo X60 Pro+ (Emperor Blue, 12GB RAM, 256GB Storage).",
            image: "m19.webp",
          },
          {
            id: "m20",
            name: "Pro Gaming Phone",
            price: 55000,
            description: "iPhone 16 256 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods White",
            image: "m20.jpg",
          },
        ],
        general: [
          {
            id: "m21",
            name: "Ultra Premium Phone",
            price: 50000,
            description: "OnePlus 12R Sandstone",
            image: "m21..jpg",
          },
          {
            id: "m22",
            name: "Elite Smartphone",
            price: 60000,
            description: "Vivo X200 5G (Natural Green, 12GB RAM, 256GB Storage)",
            image: "m22.jpg",
          },
        ],
        business: [
          {
            id: "m23",
            name: "Premium Business Phone",
            price: 48000,
            description: "iQOO 13 5G (Legend, 16GB RAM, 512GB Storage)",
            image: "m23.jpg",
          },
          {
            id: "m24",
            name: "Enterprise Elite Phone",
            price: 58000,
            description: "Xiaomi 15 Ultra (Silver Chrome, 16GB/512GB)| 200 MP Leica-Quad Camera | SD 8 Elite | WQHD+ Quad Curve AMOLED | Hyper AI",
            image: "m24.jpg",
          },
        ],
      },
    },
    laptop: {
      "10000-20000": {
        office: [
          {
            id: "l1",
            name: "Basic Office Laptop",
            price: 18000,
            description: "A basic laptop for office work and productivity.",
            image: "l1.jpg",
          },
          {
            id: "l2",
            name: "Entry Office Laptop",
            price: 19500,
            description: "Entry-level laptop suitable for office tasks.",
            image: "l2.jpg",
          },
        ],
        gaming: [
          {
            id: "l3",
            name: "Entry Gaming Laptop",
            price: 19000,
            description: "A basic laptop that can handle light gaming.",
            image: "l3.jpg",
          },
        ],
        business: [
          {
            id: "l4",
            name: "Business Essential Laptop",
            price: 17500,
            description: "A reliable laptop for business professionals.",
            image: "l4.jpg",
          },
        ],
        study: [
          {
            id: "l5",
            name: "Student Laptop",
            price: 16000,
            description: "An affordable laptop for students.",
            image: "l5.jpg",
          },
          {
            id: "l6",
            name: "Study Companion Laptop",
            price: 18500,
            description: "A laptop designed for educational purposes.",
            image: "l6.webp",
          },
        ],
      },
      "20000-30000": {
        office: [
          {
            id: "l7",
            name: "Mid-range Office Laptop",
            price: 25000,
            description: "A reliable laptop for office productivity.",
            image: "l7.jpg",
          },
          {
            id: "l8",
            name: "Professional Work Laptop",
            price: 28000,
            description: "A laptop with good performance for office tasks.",
            image: "l8.webp",
          },
        ],
        gaming: [
          {
            id: "l9",
            name: "Budget Gaming Laptop",
            price: 29000,
            description: "An affordable laptop for casual gaming.",
            image: "l9.webp",
          },
          {
            id: "l10",
            name: "Entry Gaming Rig",
            price: 27000,
            description: "A laptop that can handle modern games at low settings.",
            image: "l10.jpg",
          },
        ],
        business: [
          {
            id: "l11",
            name: "Business Pro Laptop",
            price: 26000,
            description: "A laptop with security features for business use.",
            image: "l21.jpg",
          },
          {
            id: "l12",
            name: "Enterprise Laptop",
            price: 29500,
            description: "A laptop designed for business environments.",
            image: "l12.jpg",
          },
        ],
        study: [
          {
            id: "l13",
            name: "Advanced Student Laptop",
            price: 22000,
            description: "A powerful laptop for students with demanding courses.",
            image: "l13.jpg",
          },
          {
            id: "l14",
            name: "Research Laptop",
            price: 24000,
            description: "A laptop suitable for research and academic work.",
            image: "l14.webp",
          },
        ],
      },
      "30000-40000": {
        office: [
          {
            id: "l15",
            name: "Premium Office Laptop",
            price: 35000,
            description: "A high-performance laptop for professional work.",
            image: "l15.jpg",
          },
          {
            id: "l16",
            name: "Productivity Powerhouse",
            price: 38000,
            description: "A laptop designed for maximum productivity.",
            image: "l16.webp",
          },
        ],
        gaming: [
          {
            id: "l17",
            name: "Mid-range Gaming Laptop",
            price: 36000,
            description: "A powerful laptop for gaming enthusiasts.",
            image: "l17.jpg",
          },
          {
            id: "l18",
            name: "Gaming Performance Laptop",
            price: 39000,
            description: "A laptop that can handle most modern games.",
            image: "l18.jpg",
          },
        ],
        business: [
          {
            id: "l19",
            name: "Executive Laptop",
            price: 34000,
            description: "A premium laptop for business executives.",
            image: "l19.webp",
          },
          {
            id: "l20",
            name: "Secure Business Laptop",
            price: 37000,
            description: "A laptop with advanced security features.",
            image: "l20.webp",
          },
        ],
        study: [
          {
            id: "l21",
            name: "Professional Student Laptop",
            price: 32000,
            description: "A high-end laptop for demanding academic work.",
            image: "l21.jpg",
          },
          {
            id: "l22",
            name: "Academic Powerhouse",
            price: 36000,
            description: "A laptop designed for intensive research and projects.",
            image: "l22.webp",
          },
        ],
      },
      "40000+": {
        office: [
          {
            id: "l23",
            name: "Ultra Premium Office Laptop",
            price: 45000,
            description: "A top-tier laptop for professional work.",
            image: "l23.jpg",
          },
          {
            id: "l24",
            name: "Professional Workstation Laptop",
            price: 55000,
            description: "A high-performance laptop for professional workloads.",
            image: "l24.jpg",
          },
        ],
        gaming: [
          {
            id: "l25",
            name: "High-end Gaming Laptop",
            price: 50000,
            description: "A premium laptop for serious gamers.",
            image: "l25.jpg",
          },
          {
            id: "l26",
            name: "Gaming Beast Laptop",
            price: 65000,
            description: "The ultimate gaming laptop with top-of-the-line specs.",
            image: "l26.webp",
          },
        ],
        business: [
          {
            id: "l27",
            name: "Premium Business Laptop",
            price: 48000,
            description: "A premium laptop for high-level executives.",
            image: "l27.jpg",
          },
          {
            id: "l28",
            name: "Enterprise Elite Laptop",
            price: 58000,
            description: "The ultimate business laptop with all premium features.",
            image: "l28.jpg",
          },
        ],
        study: [
          {
            id: "l29",
            name: "Professional Research Laptop",
            price: 42000,
            description: "A top-tier laptop for academic professionals.",
            image: "l29.jpg",
          },
          {
            id: "l30",
            name: "Academic Elite Laptop",
            price: 52000,
            description: "The ultimate laptop for academic excellence.",
            image: "l30.jpg",
          },
        ],
      },
    },
    tv: {
      "10000-20000": {
        home: [
          {
            id: "t1",
            name: "32-inch HD TV",
            price: 15000,
            description: "A basic TV for small living rooms.",
            image: "t1.jpg",
          },
          {
            id: "t2",
            name: "40-inch Full HD TV",
            price: 19000,
            description: "A good quality TV for family entertainment.",
            image: "t2.jpg",
          },
        ],
        office: [
          {
            id: "t3",
            name: "32-inch Office TV",
            price: 16000,
            description: "A basic TV for office spaces.",
            image: "t3.jpg",
          },
        ],
        public: [
          {
            id: "t4",
            name: "43-inch Public Display",
            price: 18000,
            description: "A durable TV for public areas.",
            image: "t4.jpg",
          },
        ],
      },
      "20000-30000": {
        home: [
          {
            id: "t5",
            name: "43-inch Smart TV",
            price: 25000,
            description: "A smart TV with streaming capabilities.",
            image: "t5.jpg",
          },
          {
            id: "t6",
            name: "50-inch Full HD TV",
            price: 28000,
            description: "A large TV for immersive viewing experience.",
            image: "t6.jpg",
          },
        ],
        office: [
          {
            id: "t7",
            name: "43-inch Conference TV",
            price: 26000,
            description: "A TV designed for conference rooms.",
            image: "t7.jpg",
          },
          {
            id: "t8",
            name: "50-inch Presentation Display",
            price: 29000,
            description: "A large display for presentations.",
            image: "t8.jpg",
          },
        ],
        public: [
          {
            id: "t9",
            name: "50-inch Public Display",
            price: 27000,
            description: "A durable TV for high-traffic areas.",
            image: "t9.jpg",
          },
          {
            id: "t10",
            name: "43-inch Commercial Display",
            price: 24000,
            description: "A TV designed for commercial use.",
            image: "t10.jpg",
          },
        ],
      },
      "30000-40000": {
        home: [
          {
            id: "t11",
            name: "55-inch 4K Smart TV",
            price: 35000,
            description: "A premium TV with 4K resolution.",
            image: "t11.jpg",
          },
          {
            id: "t12",
            name: "50-inch QLED TV",
            price: 38000,
            description: "A TV with enhanced color and contrast.",
            image: "t12.jpg",
          },
        ],
        office: [
          {
            id: "t13",
            name: "55-inch Interactive Display",
            price: 36000,
            description: "An interactive TV for collaborative work.",
            image: "t13.jpg",
          },
          {
            id: "t14",
            name: "50-inch Professional Display",
            price: 34000,
            description: "A professional-grade display for offices.",
            image: "t14.jpg",
          },
        ],
        public: [
          {
            id: "t15",
            name: "55-inch Commercial Display",
            price: 37000,
            description: "A high-brightness display for public areas.",
            image: "t15.jpg",
          },
          {
            id: "t16",
            name: "50-inch Outdoor Display",
            price: 39000,
            description: "A weather-resistant display for outdoor use.",
            image: "t16.jpg",
          },
        ],
      },
      "40000+": {
        home: [
          {
            id: "t17",
            name: "65-inch OLED TV",
            price: 65000,
            description: "A premium TV with perfect blacks and vibrant colors.",
            image: "t17.jpg",
          },
          {
            id: "t18",
            name: "75-inch 4K Smart TV",
            price: 75000,
            description: "A large-screen TV for the ultimate home theater experience.",
            image: "t18.jpg",
          },
        ],
        office: [
          {
            id: "t19",
            name: "65-inch Professional Display",
            price: 55000,
            description: "A large professional display for boardrooms.",
            image: "t19.jpg",
          },
          {
            id: "t20",
            name: "75-inch Interactive Display",
            price: 85000,
            description: "A large interactive display for presentations.",
            image: "t20.jpg",
          },
        ],
        public: [
          {
            id: "t21",
            name: "65-inch Commercial Display",
            price: 60000,
            description: "A high-end display for commercial environments.",
            image: "t21.jpg",
          },
          {
            id: "t22",
            name: "75-inch Digital Signage",
            price: 80000,
            description: "A large digital signage display for public areas.",
            image: "t22.jpg",
          },
        ],
      },
    },
    washing_machine: {
      "10000-20000": {
        hostels: [
          {
            id: "w1",
            name: "7kg Top Load Washer",
            price: 15000,
            description: "A durable washing machine for shared spaces.",
            image: "w1.jpg",
          },
          {
            id: "w2",
            name: "6.5kg Semi-Automatic",
            price: 12000,
            description: "An affordable option for hostels.",
            image: "w2.jpg",
          },
        ],
        homes: [
          {
            id: "w3",
            name: "6kg Fully Automatic",
            price: 18000,
            description: "A compact washing machine for small families.",
            image: "w3.jpg",
          },
          {
            id: "w4",
            name: "7kg Top Load Washer",
            price: 16000,
            description: "A reliable washing machine for home use.",
            image: "w4.jpg",
          },
        ],
        shops: [
          {
            id: "w5",
            name: "8kg Commercial Washer",
            price: 19000,
            description: "A basic commercial washing machine.",
            image: "w5.jpg",
          },
        ],
      },
      "20000-30000": {
        hostels: [
          {
            id: "w6",
            name: "8kg Front Load Washer",
            price: 25000,
            description: "An efficient washing machine for heavy use.",
            image: "w6.jpg",
          },
          {
            id: "w7",
            name: "9kg Top Load Washer",
            price: 28000,
            description: "A large capacity washing machine for shared living.",
            image: "w7.jpg",
          },
        ],
        homes: [
          {
            id: "w8",
            name: "7kg Front Load Washer",
            price: 24000,
            description: "An energy-efficient washing machine for families.",
            image: "w8.jpg",
          },
          {
            id: "w9",
            name: "8kg Fully Automatic",
            price: 27000,
            description: "A feature-rich washing machine for home use.",
            image: "w9.jpg",
          },
        ],
        shops: [
          {
            id: "w10",
            name: "10kg Commercial Washer",
            price: 29000,
            description: "A durable washing machine for commercial use.",
            image: "w10.jpg",
          },
          {
            id: "w11",
            name: "9kg Heavy Duty Washer",
            price: 26000,
            description: "A washing machine designed for laundry shops.",
            image: "w11.jpg",
          },
        ],
      },
      "30000-40000": {
        hostels: [
          {
            id: "w12",
            name: "10kg Front Load Washer",
            price: 35000,
            description: "A high-capacity washing machine for hostels.",
            image: "w12.jpg",
          },
          {
            id: "w13",
            name: "9kg Smart Washer",
            price: 38000,
            description: "A smart washing machine with advanced features.",
            image: "w13.jpg",
          },
        ],
        homes: [
          {
            id: "w14",
            name: "8kg Smart Washer",
            price: 34000,
            description: "A smart washing machine for modern homes.",
            image: "w14.jpg",
          },
          {
            id: "w15",
            name: "9kg Front Load Washer",
            price: 37000,
            description: "A premium washing machine with multiple programs.",
            image: "w15.jpg",
          },
        ],
        shops: [
          {
            id: "w16",
            name: "12kg Commercial Washer",
            price: 36000,
            description: "A high-capacity washing machine for laundry businesses.",
            image: "w16.jpg",
          },
          {
            id: "w17",
            name: "10kg Heavy Duty Washer",
            price: 39000,
            description: "A durable washing machine for commercial laundry.",
            image: "w17.jpg",
          },
        ],
      },
      "40000+": {
        hostels: [
          {
            id: "w18",
            name: "12kg Smart Washer",
            price: 45000,
            description: "A premium washing machine for large hostels.",
            image: "w18.jpg",
          },
          {
            id: "w19",
            name: "10kg Washer Dryer Combo",
            price: 55000,
            description: "A washing machine with built-in dryer for convenience.",
            image: "w19.jpg",
          },
        ],
        homes: [
          {
            id: "w20",
            name: "9kg Washer Dryer Combo",
            price: 48000,
            description: "A premium all-in-one solution for homes.",
            image: "w20.jpg",
          },
          {
            id: "w21",
            name: "10kg Smart Washer",
            price: 52000,
            description: "A top-of-the-line washing machine with smart features.",
            image: "w21.jpg",
          },
        ],
        shops: [
          {
            id: "w22",
            name: "15kg Commercial Washer",
            price: 60000,
            description: "A high-capacity washing machine for laundry businesses.",
            image: "w22.jpg",
          },
          {
            id: "w23",
            name: "12kg Industrial Washer",
            price: 70000,
            description: "An industrial-grade washing machine for heavy use.",
            image: "w24.jpg",
          },
        ],
      },
    },
    watch: {
      "10000-20000": {
        college: [
          {
            id: "wt1",
            name: "Basic Smartwatch",
            price: 12000,
            description: "A basic smartwatch for students.",
            image: "wt1.jpg",
          },
          {
            id: "wt2",
            name: "Fitness Tracker Watch",
            price: 15000,
            description: "A watch with fitness tracking features.",
            image: "wt2.jpg",
          },
        ],
        events: [
          {
            id: "wt3",
            name: "Classic Analog Watch",
            price: 14000,
            description: "A stylish analog watch for formal events.",
            image: "wt3.jpg",
          },
          {
            id: "wt4",
            name: "Dress Watch",
            price: 18000,
            description: "An elegant watch for special occasions.",
            image: "wt4.jpg",
          },
        ],
        general: [
          {
            id: "wt5",
            name: "Everyday Smartwatch",
            price: 16000,
            description: "A versatile smartwatch for daily use.",
            image: "wt5.jpg",
          },
          {
            id: "wt6",
            name: "Sports Watch",
            price: 13000,
            description: "A durable watch for active lifestyles.",
            image: "wt6.jpg",
          },
        ],
      },
      "20000-30000": {
        college: [
          {
            id: "wt7",
            name: "Advanced Smartwatch",
            price: 25000,
            description: "A feature-rich smartwatch for students.",
            image: "wt7.jpg",
          },
          {
            id: "wt8",
            name: "Smart Fitness Watch",
            price: 28000,
            description: "A smartwatch with advanced fitness tracking.",
            image: "wt8.jpg",
          },
        ],
        events: [
          {
            id: "wt9",
            name: "Premium Dress Watch",
            price: 26000,
            description: "A premium watch for formal events.",
            image: "wt9.jpg",
          },
          {
            id: "wt10",
            name: "Luxury Analog Watch",
            price: 29000,
            description: "A luxury watch with classic design.",
            image: "wt10.jpg",
          },
        ],
        general: [
          {
            id: "wt11",
            name: "Premium Smartwatch",
            price: 24000,
            description: "A high-quality smartwatch for everyday use.",
            image: "wt11.jpg",
          },
          {
            id: "wt12",
            name: "Advanced Sports Watch",
            price: 27000,
            description: "A premium watch for sports and fitness.",
            image: "wt12.jpg",
          },
        ],
      },
      "30000-40000": {
        college: [
          {
            id: "wt13",
            name: "Premium Student Smartwatch",
            price: 35000,
            description: "A premium smartwatch with advanced features for students.",
            image: "wt13.jpg",
          },
          {
            id: "wt14",
            name: "High-end Fitness Watch",
            price: 38000,
            description: "A high-end watch with comprehensive fitness tracking.",
            image: "wt14.jpg",
          },
        ],
        events: [
          {
            id: "wt15",
            name: "Luxury Dress Watch",
            price: 36000,
            description: "A luxury watch for special occasions.",
            image: "wt15.jpg",
          },
          {
            id: "wt16",
            name: "Premium Chronograph",
            price: 39000,
            description: "A premium chronograph watch with elegant design.",
            image: "wt16.jpg",
          },
        ],
        general: [
          {
            id: "wt17",
            name: "High-end Smartwatch",
            price: 34000,
            description: "A high-end smartwatch with premium features.",
            image: "wt17.jpg",
          },
          {
            id: "wt18",
            name: "Premium Multi-sport Watch",
            price: 37000,
            description: "A premium watch for multiple sports activities.",
            image: "wt18.jpg",
          },
        ],
      },
      "40000+": {
        college: [
          {
            id: "wt19",
            name: "Ultra Premium Smartwatch",
            price: 45000,
            description: "A top-tier smartwatch with all premium features.",
            image: "wt19.jpg",
          },
          {
            id: "wt20",
            name: "Elite Fitness Watch",
            price: 50000,
            description: "An elite watch with comprehensive health monitoring.",
            image: "wt20.jpg",
          },
        ],
        events: [
          {
            id: "wt21",
            name: "Luxury Swiss Watch",
            price: 80000,
            description: "A luxury Swiss-made watch for prestigious events.",
            image: "wt21.jpg",
          },
          {
            id: "wt22",
            name: "Premium Gold Watch",
            price: 100000,
            description: "A premium gold watch for special occasions.",
            image: "wt22.jpg",
          },
        ],
        general: [
          {
            id: "wt23",
            name: "Elite Smartwatch",
            price: 48000,
            description: "An elite smartwatch with premium build and features.",
            image: "wt23.jpg",
          },
          {
            id: "wt24",
            name: "Luxury Sports Watch",
            price: 55000,
            description: "A luxury watch for sports enthusiasts.",
            image: "wt24.jpg",
          },
        ],
      },
    },
  }

  // Handle login form submission
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const username = document.getElementById("username").value
    const password = document.getElementById("password").value

    const user = users.find((u) => u.username === username && u.password === password)

    if (user) {
      isLoggedIn = true
      showSection("home")
    } else {
      alert("Invalid username or password")
    }
  })

  // Handle skip login button
  skipLoginBtn.addEventListener("click", () => {
    showSection("home")
  })

  // Handle navigation
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetSection = this.getAttribute("data-section")
      showSection(targetSection)
    })
  })

  // Handle CTA buttons
  ctaButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()
      const targetSection = this.getAttribute("data-section")
      if (targetSection) {
        showSection(targetSection)
      }
    })
  })

  // Handle category selection
  categoryItems.forEach((item) => {
    item.addEventListener("click", function () {
      selectedCategory = this.getAttribute("data-category")
      categoryItems.forEach((item) => item.classList.remove("selected"))
      this.classList.add("selected")

      // Show budget step
      document.getElementById("step-category").style.display = "none"
      document.getElementById("step-budget").style.display = "block"
    })
  })

  // Handle budget selection
  budgetItems.forEach((item) => {
    item.addEventListener("click", function () {
      selectedBudget = this.getAttribute("data-budget")
      budgetItems.forEach((item) => item.classList.remove("selected"))
      this.classList.add("selected")

      // Show usage step
      document.getElementById("step-budget").style.display = "none"
      document.getElementById("step-usage").style.display = "block"

      // Show the appropriate usage options based on selected category
      document.querySelectorAll(".usage-grid").forEach((grid) => {
        grid.style.display = "none"
      })
      document.getElementById(`usage-${selectedCategory}`).style.display = "grid"
    })
  })

  // Handle usage selection
  usageItems.forEach((item) => {
    item.addEventListener("click", function () {
      selectedUsage = this.getAttribute("data-usage")
      usageItems.forEach((item) => item.classList.remove("selected"))
      this.classList.add("selected")

      // Show summary step
      document.getElementById("step-usage").style.display = "none"
      document.getElementById("step-summary").style.display = "block"

      // Update summary
      document.getElementById("summary-category").textContent =
        selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1).replace("_", " ")
      document.getElementById("summary-budget").textContent = selectedBudget
      document.getElementById("summary-usage").textContent =
        selectedUsage.charAt(0).toUpperCase() + selectedUsage.slice(1)
    })
  })

  // Handle back buttons
  backButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetStep = this.getAttribute("data-step")

      // Hide all steps
      document.querySelectorAll(".selection-step").forEach((step) => {
        step.style.display = "none"
      })

      // Show target step
      document.getElementById(`step-${targetStep}`).style.display = "block"
    })
  })

  // Handle get suggestions button
  getSuggestionsBtn.addEventListener("click", () => {
    const filteredSuggestions = suggestions[selectedCategory][selectedBudget][selectedUsage]
    displayResults(filteredSuggestions)
    showSection("results")
  })

  // Handle back to cart button
  backToCartBtn.addEventListener("click", () => {
    showSection("cart")
  })

  // Handle checkout button
  checkoutBtn.addEventListener("click", () => {
    updateCheckoutSummary()
    showSection("checkout")
  })

  // Handle place order button
  placeOrderBtn.addEventListener("click", () => {
    // Generate a random order ID
    const orderId = "ORD-" + Math.floor(Math.random() * 1000000)
    orderIdElement.textContent = orderId

    // Clear cart
    cart = []
    updateCartCount()
    updateCartDisplay()

    showSection("confirmation")
  })

  // Handle payment method selection
  paymentOptions.forEach((option) => {
    option.addEventListener("change", function () {
      if (this.value === "creditCard" || this.value === "debitCard") {
        cardDetailsSection.style.display = "block"
        upiDetailsSection.style.display = "none"
      } else if (this.value === "upi") {
        cardDetailsSection.style.display = "none"
        upiDetailsSection.style.display = "block"
      } else {
        cardDetailsSection.style.display = "none"
        upiDetailsSection.style.display = "none"
      }
    })
  })

  // Handle skip login button
  skipLoginBtn.addEventListener("click", () => {
    showSection("home")
  })

  // Update the showSection function to properly handle the login page
  function showSection(sectionId) {
    pageSections.forEach((section) => {
      section.classList.remove("active")
    })
    document.getElementById(sectionId).classList.add("active")

    // Update navigation active state
    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("data-section") === sectionId) {
        link.classList.add("active")
      }
    })

    // Reset selection process when going back to selection section
    if (sectionId === "selection") {
      document.querySelectorAll(".selection-step").forEach((step) => {
        step.style.display = "none"
      })
      document.getElementById("step-category").style.display = "block"

      // Clear selections
      categoryItems.forEach((item) => item.classList.remove("selected"))
      budgetItems.forEach((item) => item.classList.remove("selected"))
      usageItems.forEach((item) => item.classList.remove("selected"))

      selectedCategory = ""
      selectedBudget = ""
      selectedUsage = ""
    }
  }

  function displayResults(results) {
    resultsContainer.innerHTML = ""

    if (!results || results.length === 0) {
      resultsContainer.innerHTML =
        '<p class="error">No suggestions found for your criteria. Please try different options.</p>'
    } else {
      results.forEach((item) => {
        const resultItem = document.createElement("div")
        resultItem.className = "result-item"
        resultItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="result-content">
                        <h3>${item.name}</h3>
                        <div class="result-price">₹${item.price}</div>
                        <p>${item.description}</p>
                        <div class="result-buttons">
                            <button class="cta-button add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
                            <button class="cta-button buy-now-btn" data-id="${item.id}">Buy Now</button>
                        </div>
                    </div>
                `
        resultsContainer.appendChild(resultItem)
      })

      // Add event listeners to the buttons
      document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
        button.addEventListener("click", function () {
          const productId = this.getAttribute("data-id")
          addToCart(productId)
        })
      })

      document.querySelectorAll(".buy-now-btn").forEach((button) => {
        button.addEventListener("click", function () {
          const productId = this.getAttribute("data-id")
          addToCart(productId)
          showSection("cart")
        })
      })
    }
  }

  function addToCart(productId) {
    // Find the product in the suggestions data
    let product = null

    // Search through all categories, budgets, and usages
    Object.values(suggestions).forEach((categoryData) => {
      Object.values(categoryData).forEach((budgetData) => {
        Object.values(budgetData).forEach((usageData) => {
          const foundProduct = usageData.find((item) => item.id === productId)
          if (foundProduct) {
            product = foundProduct
          }
        })
      })
    })

    if (product) {
      // Check if the product is already in the cart
      const existingItem = cart.find((item) => item.id === productId)

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        })
      }

      updateCartCount()
      updateCartDisplay()
      alert(`${product.name} added to cart!`)
    }
  }

  function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0)
    cartCountElement.textContent = totalItems

    // Enable/disable checkout button
    checkoutBtn.disabled = totalItems === 0
  }

  function updateCartDisplay() {
    if (cart.length === 0) {
      cartContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>'
      cartTotalElement.textContent = "₹0"
    } else {
      cartContainer.innerHTML = ""

      cart.forEach((item) => {
        const cartItem = document.createElement("div")
        cartItem.className = "cart-item"
        cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">₹${item.price}</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                `
        cartContainer.appendChild(cartItem)
      })

      // Add event listeners to the buttons
      document.querySelectorAll(".decrease-btn").forEach((button) => {
        button.addEventListener("click", function () {
          const productId = this.getAttribute("data-id")
          decreaseQuantity(productId)
        })
      })

      document.querySelectorAll(".increase-btn").forEach((button) => {
        button.addEventListener("click", function () {
          const productId = this.getAttribute("data-id")
          increaseQuantity(productId)
        })
      })

      document.querySelectorAll(".remove-btn").forEach((button) => {
        button.addEventListener("click", function () {
          const productId = this.getAttribute("data-id")
          removeFromCart(productId)
        })
      })

      // Update cart total
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
      cartTotalElement.textContent = `₹${total}`
    }
  }

  function decreaseQuantity(productId) {
    const item = cart.find((item) => item.id === productId)

    if (item) {
      if (item.quantity > 1) {
        item.quantity -= 1
      } else {
        removeFromCart(productId)
        return
      }

      updateCartCount()
      updateCartDisplay()
    }
  }

  function increaseQuantity(productId) {
    const item = cart.find((item) => item.id === productId)

    if (item) {
      item.quantity += 1
      updateCartCount()
      updateCartDisplay()
    }
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId)
    updateCartCount()
    updateCartDisplay()
  }

  function updateCheckoutSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.18
    const total = subtotal + tax + 100 // Adding shipping cost

    checkoutSubtotalElement.textContent = `₹${subtotal}`
    checkoutTaxElement.textContent = `₹${tax.toFixed(2)}`
    checkoutTotalElement.textContent = `₹${total.toFixed(2)}`
  }

  // Initialize the page - make sure the login page is shown first
  document.addEventListener("DOMContentLoaded", () => {
    // Make sure all sections are hidden except login
    pageSections.forEach((section) => {
      section.classList.remove("active")
    })
    document.getElementById("login").classList.add("active")

    // Initialize cart count
    updateCartCount()
  })
})

