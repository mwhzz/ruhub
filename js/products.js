/* ============================================================
   RC HUB: ei file-tai apnar dokan. Shudhu eta edit korlei cholbe.
   ============================================================ */

const SHOP = {
  // WhatsApp number, country code shoho, + ba space chara. Example: "8801712345678"
  // Faka thakle checkout-e "Copy order" button dekhabe.
  whatsapp: "8801970194620",
  phone: "",      // "01712-345678"
  facebook: "https://www.facebook.com/rchub.com.bd",   // "https://facebook.com/yourpage"
  address: "",    // "Shop 12, ..."
  currency: "৳",
};

// Home page-er upore boro drone. id = nicher product-er id, image = background chara photo (PNG ba WebP).
const HERO = { id: "freestyle-fpv", image: "assets/hero.webp" };

// "Build your own" row: ei parts gulo ei order-e dekhabe.
const BUILD = ["fpv-frame", "esc-set", "propellers", "lipo-3s", "balance-charger", "fpv-radio"];

// Category. pic = kon product-er photo dekhabe, color = pichoner rong.
const CATEGORIES = [
  { id: "camera", name: "Camera drones", one: "Camera drone", short: "Camera", pic: "camera-drone", color: "#d6e4f2" },
  { id: "fpv", name: "FPV drones", one: "FPV drone", short: "FPV", pic: "fpv-racer", color: "#ece6c6" },
  { id: "frame", name: "Frames and props", one: "Frame and props", short: "Frames", pic: "fpv-frame", color: "#e6dcf0" },
  { id: "motor", name: "Motors and ESCs", one: "Motor and ESC", short: "Motors", pic: "brushless-motor", color: "#f2dcd3" },
  { id: "power", name: "Batteries and chargers", one: "Battery and charging", short: "Power", pic: "lipo-3s", color: "#d5e8cf" },
  { id: "radio", name: "Radios", one: "Radio", short: "Radios", pic: "fpv-radio", color: "#cfe3df" },
];

/* Notun product add korte ekta block copy kore edit korun.
   id        unique, space chara
   category  uporer CATEGORIES list-er id
   stock     false dile "Out of stock"
   image     nijer photo, jemon "assets/products/notun.jpg" . Background chara PNG/WebP hole shobcheye shundor lage
   credit    photo-r credit. Nijer photo hole puro credit ongsho-ta muche din
   fly       kothay urano jay: indoor, field  (parts-e [])
   size      shobcheye lomba dik, millimetre-e
   art       chobi na thakle ei drawing dekhabe: drone racer frame motor esc prop battery charger tx
   NICHER SHOB PRODUCT, DAM O SPEC SAMPLE. Nijer gulo boshan. */

const PRODUCTS = [
  { id: "camera-drone", name: "Skyline Mini", category: "camera", price: 32500, stock: true, level: "Beginner",
    image: "assets/products/camera-drone.webp", credit: {"by": "SimonWaldherr", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:DJI_Mavic_Mini.jpg"},
    about: "A pocket-size camera drone that holds itself steady while you frame the shot.",
    fly: ["field"], size: 245, art: "drone", color: "#e9ecef",
    specs: {"Camera": "2.7K, 3-axis gimbal", "Flight time": "Up to 30 min", "Positioning": "GPS", "Battery": "Smart pack, included"},
    features: ["Holds its position by GPS when you let go of the sticks", "Returns to the take-off point on low battery or lost signal", "Gimbal smooths out wind and movement", "Arms fold down to fit in a small bag"],
    box: ["Drone", "Controller", "Smart battery", "Charging cable", "Spare propellers"],
    need: ["MicroSD card", "A phone for the live view"] },

  { id: "air-drone", name: "Horizon Air", category: "camera", price: 78000, stock: true, level: "Beginner",
    image: "assets/products/air-drone.webp", credit: {"by": "C.Stadler/Bwag", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:DJI_-_Drohne_Mavic_Air_2_(b).JPG"},
    about: "A step up in camera and wind resistance, still small enough for a day bag.",
    fly: ["field"], size: 300, art: "drone", color: "#8d949b",
    specs: {"Camera": "4K, 3-axis gimbal", "Flight time": "Up to 34 min", "Positioning": "GPS", "Battery": "Smart pack, included"},
    features: ["Larger sensor for cleaner evening footage", "Sensors warn you about obstacles in front and behind", "Follows a moving subject by itself", "Folds flat for travel"],
    box: ["Drone", "Controller", "Smart battery", "Charger", "Spare propellers"],
    need: ["MicroSD card", "A phone for the live view"] },

  { id: "pro-drone", name: "Summit Pro", category: "camera", price: 185000, stock: true, level: "Intermediate",
    image: "assets/products/pro-drone.webp", credit: {"by": "C.Stadler/Bwag", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:DJI_-_Drohne_Mavic_4_Pro.JPG"},
    about: "Several lenses on one gimbal, for paid shoots and serious landscape work.",
    fly: ["field"], size: 390, art: "drone", color: "#6f767d",
    specs: {"Camera": "Multi-lens, 3-axis gimbal", "Flight time": "Up to 45 min", "Positioning": "GPS", "Battery": "Smart pack, included"},
    features: ["Wide and telephoto lenses without landing to swap", "Obstacle sensing in every direction", "Stays stable in stronger wind", "Long flights on one battery"],
    box: ["Drone", "Controller", "Smart battery", "Charger", "Spare propellers", "Gimbal cover"],
    need: ["Fast MicroSD card"] },

  { id: "freestyle-fpv", name: "Bluefin Freestyle", category: "fpv", price: 34500, stock: true, level: "Expert",
    image: "assets/products/freestyle-fpv.webp", credit: {"by": "Lucasbosch", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:XLabs_Shrike_V2_200_mm_quadcopter_frame_with_components.jpg"},
    about: "A carbon five-inch quad for flips, dives and close flying, with room for an action camera.",
    fly: ["field"], size: 260, art: "racer", color: "#38a8e8",
    specs: {"Frame": "Carbon, 5 inch", "Motors": "2306 brushless", "Battery": "14.8V 4S, not included", "Radio": "Not included"},
    features: ["Mount on top for an action camera", "Arms can be replaced one at a time", "Strong brushless motors for quick climbs", "Open layout makes repairs simple"],
    box: ["Assembled quad", "Spare propellers", "Battery strap", "Antenna"],
    need: ["FPV goggles", "Radio and matching receiver", "4S LiPo battery and charger"] },

  { id: "fpv-racer", name: "Viper Racer", category: "fpv", price: 27900, stock: true, level: "Expert",
    image: "assets/products/fpv-racer.webp", credit: {"by": "Owen.zhang.airmind.co", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:1_MQ250.jpg"},
    about: "A light, direct quad built for gates, laps and learning real FPV control.",
    fly: ["field"], size: 250, art: "racer", color: "#57f04a",
    specs: {"Frame": "250 mm class", "Motors": "Brushless", "Battery": "3S to 4S, not included", "Radio": "Not included"},
    features: ["Low-latency video for goggles", "Low weight for sharp turns", "Standard parts, easy to repair", "Coloured propellers show which way it is facing"],
    box: ["Assembled quad", "Spare propellers", "Battery strap", "Antenna"],
    need: ["FPV goggles", "Radio and matching receiver", "LiPo battery and charger"] },

  { id: "action-fpv", name: "Meadow Cine FPV", category: "fpv", price: 38900, stock: true, level: "Intermediate",
    image: "assets/products/action-fpv.webp", credit: {"by": "Slakteriitis", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:REN_0894.jpg"},
    about: "An FPV quad set up to carry an action camera and bring back smooth footage.",
    fly: ["field"], size: 260, art: "racer", color: "#b04be0",
    specs: {"Frame": "Carbon, 5 inch", "Motors": "Brushless", "Battery": "14.8V 4S, not included", "Radio": "Not included"},
    features: ["Protective camera mount", "Long-range video antenna", "Tuned for smooth, slow turns", "Arms can be replaced one at a time"],
    box: ["Assembled quad", "Camera mount", "Spare propellers", "Battery strap"],
    need: ["Action camera", "FPV goggles", "Radio and matching receiver", "4S LiPo battery and charger"] },

  { id: "fpv-frame", name: "250 Frame Kit with Motors", category: "frame", price: 9800, stock: true, level: "",
    image: "assets/products/fpv-frame.webp", credit: {"by": "Unknownlfcg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Qav250-rtf-g10-built-front(1).jpg"},
    about: "A compact H frame with four motors already mounted. Add electronics, propellers and a battery.",
    fly: [], size: 250, art: "frame", color: "#2b332d",
    specs: {"Layout": "H frame", "Class": "250 mm", "Motors": "4, fitted", "Propellers": "5 inch, not included"},
    features: ["Space between the plates for wiring", "Broken arms swap out with a few screws", "Battery and camera mounting slots"],
    box: ["Assembled frame", "4 motors", "Spare screws"],
    need: ["ESCs and flight controller", "Propellers", "Battery and radio"] },

  { id: "brushless-motor", name: "Brushless Outrunner Motor", category: "motor", price: 1450, stock: true, level: "",
    image: "assets/products/brushless-motor.webp", credit: {"by": "Віктор Ходєєв", "license": "Public domain", "licenseUrl": "https://commons.wikimedia.org/wiki/File:Bruchles_set.jpg", "source": "https://commons.wikimedia.org/wiki/File:Bruchles_set.jpg"},
    about: "An efficient outrunner for larger quads. Sold singly, so order four for a full set.",
    fly: [], size: 50, art: "motor", color: "#c8323c",
    specs: {"Type": "Outrunner", "Speed": "1000 KV", "Shaft": "4 mm", "Input": "2S to 3S"},
    features: ["Turns a large propeller without a gearbox", "Open can stays cool in flight", "No brushes to wear out"],
    box: ["Motor", "Bullet connectors", "Mounting screws"],
    need: ["An ESC for each motor", "Propellers"] },

  { id: "esc-set", name: "ESC 12A, Set of 4", category: "motor", price: 2900, stock: true, level: "",
    image: "assets/products/esc-set.webp", credit: {"by": "Unknownlfcg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:1-Pcs-BLHeli-12A-Brushless-High-Speed-ESC-OneShot125-2-4S-For-FPV-Quadcopter-Mini-Quadcopter(1).jpg"},
    about: "Four small speed controllers for light quads, matched and ready to solder.",
    fly: [], size: 45, art: "esc", color: "#c8323c",
    specs: {"Current": "12A each", "Input": "2S to 4S", "Firmware": "BLHeli", "Quantity": "4"},
    features: ["Small enough to sit on the arms", "Fast throttle response", "Matched set for even power"],
    box: ["4 ESCs"],
    need: ["Soldering iron", "Heat-shrink tube"] },

  { id: "esc-35a", name: "ESC 35A", category: "motor", price: 1250, stock: true, level: "",
    image: "assets/products/esc-35a.jpg", credit: {"by": "Avsar Aras", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:ESC_35A.jpg"},
    about: "A single speed controller for heavier quads and bigger motors.",
    fly: [], size: 60, art: "esc", color: "#1d6fa5",
    specs: {"Current": "35A", "Input": "2S to 6S", "Signal": "Servo lead", "Quantity": "1"},
    features: ["Large capacitor keeps the power clean", "Thick wires for high current", "Standard servo plug"],
    box: ["1 ESC with leads"],
    need: ["Soldering iron", "Bullet connectors"] },

  { id: "propellers", name: "Tri-blade Propellers, Set of 4", category: "frame", price: 450, stock: true, level: "",
    image: "assets/products/propellers.webp", credit: {"by": "Lucasbosch", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:XLabs_Shrike_V2_200_mm_quadcopter_frame_with_components.jpg"},
    about: "Five-inch propellers with two clockwise and two counter-clockwise in each set.",
    fly: [], size: 127, art: "prop", color: "#38a8e8",
    specs: {"Diameter": "5 inch", "Blades": "3", "Hub": "5 mm", "Quantity": "4"},
    features: ["Bends before it breaks", "Good grip in tight turns", "Bright colour is easy to spot in grass"],
    box: ["2 clockwise propellers", "2 counter-clockwise propellers"],
    need: ["8 mm nut driver"] },

  { id: "lipo-3s", name: "LiPo Battery 3S 5200", category: "power", price: 4200, stock: true, level: "",
    image: "assets/products/lipo-3s.webp", credit: {"by": "RC Lipo battery", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:AGAC5200_60C_3S2P.jpg"},
    about: "A hard-case pack for larger quads. Check your connector before ordering.",
    fly: [], size: 138, art: "battery", color: "#1fae3d",
    specs: {"Voltage": "11.1V", "Capacity": "5200 mAh", "Discharge": "60C", "Connector": "T-plug"},
    features: ["Hard case protects the cells in a crash", "Balance lead for safe cell-by-cell charging", "Low resistance wires for steady power"],
    box: ["One battery pack"],
    need: ["A LiPo balance charger", "A fire-safe charging bag"] },

  { id: "balance-charger", name: "Balance Charger 80W", category: "power", price: 3900, stock: true, level: "",
    image: "assets/products/balance-charger.webp", credit: {"by": "Easymodel", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:Blc6s_1_600.jpg"},
    about: "Charges LiPo packs cell by cell and stops by itself when they are full.",
    fly: [], size: 135, art: "charger", color: "#0ea5b7",
    specs: {"Output": "80 W", "Cells": "1S to 6S LiPo", "Input": "AC and DC", "Display": "LCD"},
    features: ["Balances each cell for a longer battery life", "Storage mode for batteries you will not use for a while", "Warns on wrong polarity and overheating"],
    box: ["Charger", "Power cable", "Balance board", "Connector leads"],
    need: ["A fire-safe charging bag"] },

  { id: "fpv-radio", name: "Compact FPV Radio", category: "radio", price: 5600, stock: true, level: "",
    image: "assets/products/fpv-radio.webp", credit: {"by": "SokilFPV", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:BetaFPV_LiteRadio_2.jpg"},
    about: "A light gamepad-style radio that suits beginners and simulator practice.",
    fly: [], size: 165, art: "tx", color: "#dfe4e0",
    specs: {"Band": "2.4GHz", "Grip": "Gamepad style", "Charging": "USB", "Simulator": "Works over USB"},
    features: ["Full-size stick movement in a small body", "Practise on a computer before you fly", "Rechargeable battery inside"],
    box: ["Radio", "USB cable"],
    need: ["A drone or receiver using the same protocol"] },
];
