/* Chaaye Club — concept site content.
   Items and prices are copied from the café's own menu card (posted on Facebook, 10 March 2025).
   Prices may have changed since: confirm with the café before going live. */

const CAFE = {
  name: "Chaaye Club",
  address: ["Opposite Iqra Cadet College", "3-Meela Chowk, Attock"],
  hours: "12 pm to 12 am",
  phones: [["0301 3016555", "+923013016555"], ["0317 1330292", "+923171330292"]],
  map: "https://www.google.com/maps/search/?api=1&query=Chaaye+Club+Meela+Chowk+Attock",
  whatsapp: "",   // café's WhatsApp number, digits only (e.g. 923013016555), once the owner agrees
  live: false,    // concept: orders are not addressed to the café
  menuDate: "March 2025"
};

/* Neon sign wall. glow = neon colour of that sign. picks = [menu tab, item name, portion]. */
const SIGNS = [
  { id: "chaaye", word: "Chaaye", glow: "#FFE135", tab: "chaaye",
    line: "Karak, doodh patti or pink Kashmiri, poured hot all day.",
    picks: [["chaaye", "Karak chaaye"], ["chaaye", "Doodh patti"], ["chaaye", "Kashmiri chaaye"]] },
  { id: "burger", word: "Zinger", glow: "#FF4FB0", tab: "burger",
    line: "Crunchy zinger burgers, roll parathas and wings.",
    picks: [["burger", "Zinger burger with fries"], ["burger", "Zinger cheese burger"], ["roll", "Zinger roll paratha"]] },
  { id: "bbq", word: "BBQ", glow: "#FF7A2E", tab: "bbq",
    line: "Tikka, malai boti and seekh kabab straight off the grill.",
    picks: [["bbq", "Chicken tikka (leg)"], ["bbq", "Malai boti", "Half"], ["bbq", "BBQ platter", "Half"]] },
  { id: "karahi", word: "Karahi", glow: "#FFE135", tab: "karahi",
    line: "Half or full karahi and handi for the whole table.",
    picks: [["karahi", "Chicken karahi", "Half"], ["karahi", "White chicken karahi", "Half"], ["handi", "Chicken boneless handi", "Half"]] },
  { id: "chinese", word: "Chinese", glow: "#3DF2FF", tab: "chinese",
    line: "Manchurian, chowmein and fried rice, Pakistani style.",
    picks: [["chinese", "Chicken manchurian"], ["chinese", "Chicken chowmein"], ["rice", "Chicken fried rice"]] },
  { id: "shakes", word: "Shakes", glow: "#FFB3E0", tab: "shakes",
    line: "Ice cream shakes, kulfi and margaritas for the late crowd.",
    picks: [["shakes", "Chocolate shake"], ["shakes", "Mango shake"], ["shakes", "Mint margarita"]] }
];

/* "Fresh off the tawa" photo stack, top card first. */
const STACK = [
  { img: "special", tab: "paratha", n: "Chaaye Club special paratha", line: "The house special, top of the paratha list." },
  { img: "cheese", tab: "paratha", n: "Chicken cheese paratha", line: "Chicken and melted cheese folded inside." },
  { img: "aloo", tab: "paratha", n: "Aloo paratha", line: "Spiced potato and crisp, flaky edges." },
  { img: "roll", tab: "roll", n: "Chicken malai boti roll paratha", line: "Malai boti rolled up in a hot paratha." },
  { img: "plain", tab: "paratha", n: "Plain paratha", line: "The classic partner for a cup of karak." }
];

/* Full menu. p = price; v = [label, price] pairs for half/full. */
const MENU = [
  { id: "chaaye", name: "Chaaye", items: [
    { n: "Karak chaaye", p: 90 }, { n: "Doodh patti", p: 90 }, { n: "Kashmiri chaaye", p: 180 },
    { n: "Hot coffee", p: 230 }, { n: "Hot chocolate", p: 190 }, { n: "Lemon tea", p: 70 }, { n: "Green tea", p: 70 } ] },
  { id: "paratha", name: "Paratha", items: [
    { n: "Plain paratha", p: 80 }, { n: "Aloo paratha", p: 200 }, { n: "Aloo cheese paratha", p: 250 },
    { n: "Nutella paratha", p: 280 }, { n: "Chicken paratha", p: 320 }, { n: "Malai paratha", p: 320 },
    { n: "Chicken achari paratha", p: 330 }, { n: "Cheese paratha", p: 350 }, { n: "Chicken cheese paratha", p: 380 },
    { n: "Chicken cheese achari paratha", p: 380 }, { n: "Chicken Mexican paratha", p: 380 },
    { n: "Chicken marghoob paratha", p: 399 }, { n: "Chaaye Club special paratha", p: 420 } ] },
  { id: "roll", name: "Roll paratha", items: [
    { n: "Chicken malai boti roll paratha", p: 280 }, { n: "Chicken seekh kabab roll paratha", p: 280 },
    { n: "Chicken mayo garlic roll paratha", p: 290 }, { n: "Zinger roll paratha", p: 290 },
    { n: "Beef seekh kabab roll paratha", p: 290 }, { n: "Mexican roll paratha", p: 290 },
    { n: "Chicken marghoob roll paratha", p: 290 }, { n: "Special roll paratha", p: 350 } ] },
  { id: "burger", name: "Burgers and wings", items: [
    { n: "Zinger burger with fries", p: 480 }, { n: "Buffalo burger", p: 490 }, { n: "Zinger cheese burger", p: 520 },
    { n: "Hot wings (8 pcs)", p: 550 }, { n: "Buffalo wings (6 pcs)", p: 550 }, { n: "Honey wings (6 pcs)", p: 550 } ] },
  { id: "bbq", name: "BBQ", items: [
    { n: "Chicken tikka (leg)", p: 370 }, { n: "Chicken tikka (chest)", p: 400 },
    { n: "Chicken tikka boti", v: [["Half", 430], ["Full", 850]] }, { n: "Malai boti", v: [["Half", 480], ["Full", 950]] },
    { n: "Kastore boti", p: 650 }, { n: "Chicken seekh kabab (4 pcs)", p: 750 }, { n: "Beef seekh kabab (4 pcs)", p: 850 },
    { n: "Chicken malai seekh kabab (4 pcs)", p: 850 }, { n: "Grilled batair (6 pcs)", p: 1150 }, { n: "Grill fish (1 kg)", p: 1790 },
    { n: "BBQ platter", v: [["Half", 2950], ["Full", 5800]] } ] },
  { id: "karahi", name: "Karahi", items: [
    { n: "Chicken karahi", v: [["Half", 900], ["Full", 1800]] }, { n: "Chicken achari karahi", v: [["Half", 900], ["Full", 1800]] },
    { n: "Chicken seekh kabab karahi", v: [["Half", 900], ["Full", 1800]] }, { n: "White chicken karahi", v: [["Half", 1000], ["Full", 1900]] },
    { n: "Beef seekh kabab karahi", v: [["Half", 1100], ["Full", 2000]] } ] },
  { id: "handi", name: "Handi", items: [
    { n: "Chicken boneless handi", v: [["Half", 1100], ["Full", 2000]] }, { n: "Chicken achari boneless handi", v: [["Half", 1100], ["Full", 2000]] },
    { n: "Special chicken boneless handi", v: [["Half", 1150], ["Full", 2200]] }, { n: "Chicken ginger", p: 1150 }, { n: "Dal mash", p: 530 } ] },
  { id: "chinese", name: "Chinese", items: [
    { n: "Chicken manchurian", p: 890 }, { n: "Chicken chilli dry", p: 950 }, { n: "Kung pao chicken", p: 950 },
    { n: "Sesame chicken", p: 950 }, { n: "Dragon chicken", p: 1050 }, { n: "Vegetable chowmein", p: 730 },
    { n: "Chicken chowmein", p: 790 }, { n: "Special chowmein", p: 850 } ] },
  { id: "rice", name: "Rice and pasta", items: [
    { n: "Vegetable fried rice", p: 550 }, { n: "Egg fried rice", p: 550 }, { n: "Chicken fried rice", p: 590 },
    { n: "Fettuccine Alfredo", p: 990 } ] },
  { id: "soup", name: "Soup", items: [
    { n: "Hot and sour soup", v: [["Half", 590], ["Full", 950]] }, { n: "Chicken corn soup", v: [["Half", 590], ["Full", 950]] },
    { n: "Special soup", v: [["Half", 650], ["Full", 1050]] } ] },
  { id: "sides", name: "Sides and sweets", items: [
    { n: "Raita", p: 100 }, { n: "Salad", p: 120 }, { n: "Regular fries", p: 220 }, { n: "Nuggets (6 pcs)", p: 399 },
    { n: "Gajar ka halwa (single)", p: 190 }, { n: "Gajar ka halwa (1 kg)", p: 1400 } ] },
  { id: "icecream", name: "Ice cream", items: [
    { n: "Chocolate ice cream", p: 250 }, { n: "Vanilla ice cream", p: 250 }, { n: "Strawberry ice cream", p: 250 },
    { n: "Mango ice cream", p: 250 }, { n: "Pista ice cream", p: 250 }, { n: "King kulfi", p: 250 } ] },
  { id: "shakes", name: "Shakes and margaritas", items: [
    { n: "Chocolate shake", p: 350 }, { n: "Mango shake", p: 350 }, { n: "Strawberry shake", p: 350 },
    { n: "Vanilla shake", p: 350 }, { n: "Mint margarita", p: 190 }, { n: "Lemon margarita", p: 190 } ] }
];
