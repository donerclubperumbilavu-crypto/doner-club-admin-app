/* Sample menu & settings.
   Shown only until your Supabase database has categories and products.
   The admin page can also copy this sample into your database ("Load sample menu"). */
window.SAMPLE_CONFIG = {
  shopName: "Doner Club",
  tagline: "Shawarma · Loaded Fries · Burgers · Pizza · Rice",
  about: "Doner Club serves juicy shawarma, loaded fries, smash burgers, stone-baked pizza and Arabic rice — made fresh, packed hot.",
  whatsappNumber: "919876543210",   // SAMPLE — put your WhatsApp number: country code + number, digits only
  callNumber: "+91 98765 43210",    // SAMPLE
  address: "Your street, Your town, Kerala",  // SAMPLE
  mapsQuery: "Doner Club",
  facebook: "https://facebook.com/", instagram: "https://instagram.com/",
  currency: "₹",
  delivery: { fee: 30, freeAbove: 399 },
  autoOffer: { pct: 10, minSubtotal: 299, maxOff: 75 },
  coupons: {
    WELCOME30: { type: "flat", value: 30, min: 249, label: "₹30 off on ₹249+" },
    FREEDEL:   { type: "freedel", min: 0, label: "Free delivery" }
  },
  // Offer posters in the swipeable slider. go: an item id (opens it), "offers" (jumps to Special Offers) or a category name.
  banners: [
    { tag:"Today's offer",  title:"10% off above ₹299", sub:"Up to ₹75 off · applied automatically", emoji:"🌯", bg:"linear-gradient(135deg,#6e1a0c,#c8401a 55%,#f08a24)", go:"offers" },
    { tag:"Combo deal",     title:"Shawarma + Fries + Mojito ₹199", sub:"Save ₹60 on the Doner Combo", emoji:"🍟", bg:"linear-gradient(135deg,#1d2b4f,#3b4fa0 55%,#7a6cf0)", go:"c1" },
    { tag:"Mandi special",  title:"Al Faham Mandi now ₹249", sub:"Was ₹299 · quarter with mayo & salad", emoji:"🍗", bg:"linear-gradient(135deg,#0f4a33,#17805a 55%,#4cc38a)", go:"r1" },
    { tag:"Pizza offer",    title:"Shawarma Pizza from ₹229", sub:"Our bestseller, now cheaper", emoji:"🍕", bg:"linear-gradient(135deg,#7a1036,#c22a5a 55%,#f0708f)", go:"p2" },
    { tag:"New here?",      title:"₹30 off your first order", sub:"Use code WELCOME30 on ₹249+ · Free delivery above ₹399", emoji:"🛵", bg:"linear-gradient(135deg,#5b3a00,#b37400 55%,#f2b630)", go:"offers" }
  ]
};
// Prices are SAMPLES. offer:true shows an OFFER badge; was = old price of the first variant (shown struck through).
window.SAMPLE_MENU = [
  { cat: "Shawarma", icon:"🌯", items: [
    { id:"s1", name:"Classic Chicken Shawarma", sub:"Roll", emoji:"🌯", rating:4.9, offer:true, was:119, desc:"Juicy grilled chicken, garlic toum, pickles and fries wrapped in kubboos.",
      variants:[{n:"Regular roll",p:99},{n:"Jumbo roll",p:139},{n:"Rumali roll",p:119}], addons:[{n:"Extra chicken",p:40},{n:"Cheese",p:25},{n:"Extra mayo",p:10},{n:"Spicy",p:0}] },
    { id:"s2", name:"Peri-Peri Shawarma", sub:"Roll", emoji:"🌶️", rating:4.7, desc:"Fiery peri-peri chicken with cheese and jalapeños.",
      variants:[{n:"Regular roll",p:119},{n:"Jumbo roll",p:159}], addons:[{n:"Extra chicken",p:40},{n:"Cheese",p:25}] },
    { id:"s3", name:"Arabic Shawarma Plate", sub:"Plate", emoji:"🥙", rating:4.8, desc:"Sliced shawarma, kubboos, fries, garlic sauce, pickles and salad.",
      variants:[{n:"Single",p:179},{n:"Double",p:299}], addons:[{n:"Extra kubboos",p:15},{n:"Extra toum",p:15},{n:"Cheese",p:25}] },
    { id:"s4", name:"Mexican Shawarma", sub:"Roll", emoji:"🌮", rating:4.6, desc:"Salsa, sweet corn, cheese and smoky chicken.",
      variants:[{n:"Regular roll",p:129},{n:"Jumbo roll",p:169}], addons:[{n:"Extra cheese",p:25}] }
  ]},
  { cat: "Loaded Fries", icon:"🍟", items: [
    { id:"f1", name:"Shawarma Loaded Fries", sub:"Bestseller", emoji:"🍟", rating:4.9, offer:true, was:169, desc:"Crispy fries topped with shawarma chicken, cheese sauce and garlic mayo.",
      variants:[{n:"Regular",p:149},{n:"Large",p:199}], addons:[{n:"Extra cheese",p:30},{n:"Jalapeños",p:20},{n:"Extra chicken",p:40}] },
    { id:"f2", name:"Peri-Peri Cheese Fries", sub:"Veg", emoji:"🧀", rating:4.6, desc:"Peri-peri dusted fries drowned in cheese sauce.",
      variants:[{n:"Regular",p:119},{n:"Large",p:159}], addons:[{n:"Extra cheese",p:30},{n:"Jalapeños",p:20}] },
    { id:"f3", name:"BBQ Chicken Loaded Fries", sub:"Loaded", emoji:"🍖", rating:4.7, desc:"Smoky BBQ chicken, onions, cheese and spring onion.",
      variants:[{n:"Regular",p:159},{n:"Large",p:209}], addons:[{n:"Extra cheese",p:30},{n:"Extra chicken",p:40}] },
    { id:"f4", name:"Salted Fries", sub:"Classic", emoji:"🍟", rating:4.4, desc:"Golden, crispy and lightly salted.",
      variants:[{n:"Regular",p:79},{n:"Large",p:109}], addons:[{n:"Garlic mayo dip",p:15},{n:"Cheese dip",p:25}] }
  ]},
  { cat: "Burgers", icon:"🍔", items: [
    { id:"b1", name:"Crispy Chicken Burger", sub:"Fried chicken", emoji:"🍔", rating:4.7, desc:"Crunchy fried chicken fillet, lettuce, mayo in a toasted bun.",
      variants:[{n:"Single",p:129},{n:"Double",p:179}], addons:[{n:"Cheese slice",p:20},{n:"Egg",p:20},{n:"Make it a meal (fries + drink)",p:79}] },
    { id:"b2", name:"Zinger Burger", sub:"Spicy", emoji:"🔥", rating:4.8, offer:true, was:169, desc:"Hot & crispy spiced chicken with spicy mayo.",
      variants:[{n:"Single",p:149},{n:"Double",p:199}], addons:[{n:"Cheese slice",p:20},{n:"Jalapeños",p:20},{n:"Make it a meal (fries + drink)",p:79}] },
    { id:"b3", name:"Double Smash Burger", sub:"Beef", emoji:"🍔", rating:4.8, desc:"Two smashed beef patties, cheese, caramelised onion, house sauce.",
      variants:[{n:"Double",p:219},{n:"Triple",p:279}], addons:[{n:"Extra cheese",p:25},{n:"Egg",p:20}] },
    { id:"b4", name:"Veg Crunch Burger", sub:"Veg", emoji:"🥬", rating:4.4, desc:"Crispy veg patty, lettuce, tomato, mint mayo.",
      variants:[{n:"Single",p:99}], addons:[{n:"Cheese slice",p:20}] }
  ]},
  { cat: "Pizza", icon:"🍕", items: [
    { id:"p1", name:"Chicken Tikka Pizza", sub:"Pizza", emoji:"🍕", rating:4.7, desc:"Tandoori chicken tikka, onion, capsicum, mozzarella.",
      variants:[{n:"Small 7\"",p:199},{n:"Medium 10\"",p:329},{n:"Large 12\"",p:449}], addons:[{n:"Extra cheese",p:40},{n:"Cheese-burst crust",p:70}] },
    { id:"p2", name:"Shawarma Pizza", sub:"Signature", emoji:"🍕", rating:4.9, offer:true, was:259, desc:"Shawarma chicken, garlic toum base, pickles and mozzarella.",
      variants:[{n:"Small 7\"",p:229},{n:"Medium 10\"",p:349},{n:"Large 12\"",p:469}], addons:[{n:"Extra chicken",p:50},{n:"Extra cheese",p:40},{n:"Cheese-burst crust",p:70}] },
    { id:"p3", name:"BBQ Chicken Pizza", sub:"Pizza", emoji:"🍕", rating:4.6, desc:"Smoky BBQ chicken, red onion, sweet corn.",
      variants:[{n:"Small 7\"",p:209},{n:"Medium 10\"",p:339},{n:"Large 12\"",p:459}], addons:[{n:"Extra cheese",p:40}] },
    { id:"p4", name:"Margherita", sub:"Veg", emoji:"🍅", rating:4.5, desc:"Tomato, mozzarella and basil.",
      variants:[{n:"Small 7\"",p:149},{n:"Medium 10\"",p:249},{n:"Large 12\"",p:349}], addons:[{n:"Extra cheese",p:40},{n:"Olives",p:25},{n:"Jalapeños",p:25}] }
  ]},
  { cat: "Rice", icon:"🍚", items: [
    { id:"r1", name:"Al Faham Mandi", sub:"Arabic rice", emoji:"🍗", rating:4.9, offer:true, was:299, desc:"Charcoal-grilled Al Faham chicken on fragrant mandi rice with mayo & salad.",
      variants:[{n:"Quarter",p:249},{n:"Half",p:449},{n:"Full",p:849}], addons:[{n:"Extra mayo",p:15},{n:"Extra rice",p:60}] },
    { id:"r2", name:"Chicken Mandi", sub:"Arabic rice", emoji:"🍛", rating:4.8, desc:"Slow-cooked tender chicken on smoky mandi rice.",
      variants:[{n:"Quarter",p:229},{n:"Half",p:419},{n:"Full",p:799}], addons:[{n:"Extra mayo",p:15},{n:"Extra rice",p:60}] },
    { id:"r3", name:"Chicken Kabsa", sub:"Arabic rice", emoji:"🍚", rating:4.6, desc:"Spiced Saudi-style rice with chicken.",
      variants:[{n:"Single",p:199},{n:"Family",p:549}], addons:[{n:"Extra salad",p:20}] },
    { id:"r4", name:"Chicken Fried Rice", sub:"Indo-Chinese", emoji:"🥡", rating:4.5, desc:"Wok-tossed rice with egg, chicken and veggies.",
      variants:[{n:"Half",p:129},{n:"Full",p:189}], addons:[{n:"Chilli chicken side",p:90},{n:"Extra egg",p:20}] }
  ]},
  { cat: "Combos", icon:"🍱", items: [
    { id:"c1", name:"Doner Combo", sub:"Shawarma + Fries + Mojito", emoji:"🍱", rating:4.9, offer:true, was:259, desc:"Classic shawarma roll, salted fries and a mint mojito.",
      variants:[{n:"Regular",p:199},{n:"Jumbo roll",p:239}], addons:[{n:"Upgrade to loaded fries",p:60},{n:"Cheese",p:25}] },
    { id:"c2", name:"Burger Combo", sub:"Zinger + Fries + Drink", emoji:"🍔", rating:4.7, offer:true, was:279, desc:"Zinger burger, salted fries and a soft drink.",
      variants:[{n:"Regular",p:229}], addons:[{n:"Upgrade to loaded fries",p:60}] }
  ]},
  { cat: "Drinks", icon:"🥤", items: [
    { id:"d1", name:"Mint Mojito", sub:"Mocktail", emoji:"🍹", rating:4.7, desc:"Fresh mint, lime and soda.",
      variants:[{n:"Regular",p:79},{n:"Large",p:109}], addons:[{n:"Blue curaçao syrup",p:10}] },
    { id:"d2", name:"Oreo Shake", sub:"Shake", emoji:"🥤", rating:4.8, desc:"Thick Oreo milkshake.",
      variants:[{n:"Regular",p:129},{n:"Large",p:169}], addons:[{n:"Ice-cream scoop",p:30}] },
    { id:"d3", name:"Soft Drink", sub:"Chilled", emoji:"🧃", rating:4.3, desc:"Chilled can of your choice.",
      variants:[{n:"Can",p:45}], addons:[] }
  ]}
];
/* =========================================================== */