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

/* Notun product add korte ekta block copy kore edit korun.
   id       unique, space chara
   category cars | air | water | parts
   runs     kothay chalano jay: indoor, road, rough, water, field  (parts-e [])
   size     shobcheye lomba dik, millimetre-e (card-er grid ei map theke banano)
   art      photo na thakle ei drawing: buggy truck drift drone racer plane boat
            tx battery motor tyres charger
   image    nijer photo dile, jemon "assets/products/buggy.jpg" (drawing-er bodole ashbe)
   credit   photo-r credit, jemon { by, license, licenseUrl, source }. Nijer photo hole lagbe na
   features / box / need   details page-er list: subidha, box-e ki ache, alada ki lagbe
   stock    false dile "Out of stock"
   NICHER SHOB PRODUCT, DAM O SPEC SAMPLE. Nijer gulo boshan. */

const PRODUCTS = [
  { id: "dune-buggy", name: "Dune Buggy 4WD", category: "cars", price: 14500, runs: ["road", "rough"], size: 420,
    art: "buggy", color: "#ff5a1f", image: "assets/products/dune-buggy.jpg", credit: {"by": "Swap2209", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Powerdrift.jpg"}, stock: true, level: "Beginner",
    about: "A quick all-rounder with long-travel suspension. Happy on grass, dirt and tarmac.",
    specs: { Scale: "1/10", Drive: "4WD", Motor: "Brushed 540", Battery: "7.4V 2S", Radio: "2.4GHz, included" },
    features: ["Oil-filled shocks on all four corners", "Sealed electronics shrug off splashes and wet grass", "Two speed modes, so a new driver can start slow", "Standard 1/10 parts, easy to repair and upgrade"],
    box: ["Buggy, ready to run", "2.4GHz radio", "7.4V battery", "USB charger", "Wheel wrench"],
    need: ["AA batteries for the radio"] },

  { id: "rock-crawler", name: "Ridge Rock Crawler", category: "cars", price: 18900, runs: ["rough"], size: 480,
    art: "truck", color: "#2563eb", image: "assets/products/rock-crawler.jpg", credit: {"by": "Andreas", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:RC_car_rock_crawler.jpg"}, stock: true, level: "Beginner",
    about: "Slow, tall and stubborn. Locked axles and soft tyres pull it over rocks and roots.",
    specs: { Scale: "1/10", Drive: "4WD, locked", Motor: "Brushed 550", Battery: "7.4V 2S", Radio: "2.4GHz, included" },
    features: ["Locked front and rear axles keep all four wheels turning", "Low gearing for slow, exact control on steep climbs", "Soft, deep-tread tyres grip rock and roots", "High ground clearance under the chassis"],
    box: ["Crawler, ready to run", "2.4GHz radio", "7.4V battery", "USB charger", "Hex tools"],
    need: ["AA batteries for the radio"] },

  { id: "drift-coupe", name: "Drift Coupe RWD", category: "cars", price: 16800, runs: ["indoor", "road"], size: 440,
    art: "drift", color: "#f4f6f3", image: "assets/products/drift-coupe.jpg", credit: {"by": "Halo3000 at de.wikipedia", "license": "Public domain", "licenseUrl": "https://commons.wikimedia.org/wiki/File:RC-Drift-Wagen.jpg", "source": "https://commons.wikimedia.org/wiki/File:RC-Drift-Wagen.jpg"}, stock: true, level: "Intermediate",
    about: "Hard tyres and a steering gyro make long, controlled slides on any smooth floor.",
    specs: { Scale: "1/10", Drive: "RWD with gyro", Motor: "Brushless", Battery: "7.4V 2S", Radio: "2.4GHz, included" },
    features: ["Steering gyro catches the slide for you", "Hard plastic tyres made to slip on smooth floors", "Adjustable camber and ride height", "Runs well in a hall, garage or clean car park"],
    box: ["Car, ready to run", "2.4GHz radio", "7.4V battery", "Charger", "Spare drift tyres"],
    need: ["AA batteries for the radio"] },

  { id: "camera-drone", name: "Skyline Camera Drone", category: "air", price: 32500, runs: ["field"], size: 245,
    art: "drone", color: "#e9ecef", image: "assets/products/camera-drone.jpg", credit: {"by": "SimonWaldherr", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:DJI_Mavic_Mini.jpg"}, stock: true, level: "Beginner",
    about: "GPS hold and return-to-home keep it steady while you concentrate on the shot.",
    specs: { Camera: "2.7K, 3-axis gimbal", "Flight time": "Up to 25 min", Positioning: "GPS", Battery: "Smart pack, included" },
    features: ["Holds its position by GPS when you let go of the sticks", "Returns to the take-off point on low battery or lost signal", "Gimbal smooths out wind and movement", "Arms fold down to fit in a small bag"],
    box: ["Drone", "Controller", "Smart battery", "Charging cable", "Spare propellers"],
    need: ["MicroSD card", "A phone for the live view"] },

  { id: "fpv-racer", name: "Fiveinch FPV Racer", category: "air", price: 27900, runs: ["field"], size: 250,
    art: "racer", color: "#57f04a", image: "assets/products/fpv-racer.jpg", credit: {"by": "Owen.zhang.airmind.co", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:1_MQ250.jpg"}, stock: true, level: "Expert",
    about: "A carbon five-inch quad for freestyle and gates. Bring your own goggles and radio.",
    specs: { Frame: "Carbon, 5 inch", Motors: "2306 brushless", Battery: "14.8V 4S, not included", Radio: "Not included" },
    features: ["Carbon frame with arms you can replace one at a time", "Fast 2306 motors for freestyle and racing gates", "Low-latency video for goggles", "Open layout makes soldering and repairs simple"],
    box: ["Assembled quad", "Spare propellers", "Battery strap", "Antenna"],
    need: ["FPV goggles", "Radio and matching receiver", "4S LiPo battery and charger"] },

  { id: "trainer-plane", name: "Highwing Trainer Plane", category: "air", price: 15900, runs: ["field"], size: 1000,
    art: "plane", color: "#ffc61a", image: "assets/products/trainer-plane.jpg", credit: {"by": "Pedroluand2015", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:10%C2%BA_aeromodelo_gpsp_2013.jpg"}, stock: true, level: "Beginner",
    about: "Light foam and a high wing give it a slow, forgiving glide. The right first plane.",
    specs: { Wingspan: "1000 mm", Channels: "4", Material: "EPO foam", Battery: "11.1V 3S", Radio: "2.4GHz, included" },
    features: ["High wing levels itself when you release the sticks", "Light foam survives rough first landings", "Wing comes off for transport", "Takes off by hand or from short grass"],
    box: ["Airframe with motor and servos", "2.4GHz radio", "11.1V battery", "Charger", "Spare propeller"],
    need: ["AA batteries for the radio", "An open field away from people"] },

  { id: "speed-boat", name: "Riptide Speed Boat", category: "water", price: 12800, runs: ["water"], size: 460,
    art: "boat", color: "#e11d48", image: "assets/products/speed-boat.jpg", credit: {"by": "bill85704", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "source": "https://www.flickr.com/photos/48804373@N07/33891555184"}, stock: true, level: "Intermediate",
    about: "A deep-V hull that rights itself after a flip, so you never have to swim for it.",
    specs: { Hull: "Deep V, self-righting", Motor: "Brushless, water-cooled", Battery: "11.1V 3S", Radio: "2.4GHz, included" },
    features: ["Turns itself upright after a flip", "Water-cooled motor for longer runs", "Double-sealed hatch keeps the electronics dry", "Motor stays off until the hull is in water"],
    box: ["Boat, ready to run", "2.4GHz radio", "11.1V battery", "Charger", "Display stand"],
    need: ["AA batteries for the radio"] },

  { id: "radio-tx", name: "6-Channel Radio", category: "parts", price: 9800, runs: [], size: 190,
    art: "tx", color: "#2b332d", image: "assets/products/radio-tx.jpg", credit: {"by": "Foma39", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:Tx_6channel.jpg"}, stock: true, level: "",
    about: "One transmitter for cars, planes and quads, with memory for several models.",
    specs: { Channels: "6", Band: "2.4GHz", Receiver: "Included", Power: "4 x AA" },
    features: ["Stores settings for several models", "Clear screen for trims and model settings", "Assignable switches and dials", "Works for cars, planes, boats and quads"],
    box: ["Radio", "Receiver", "Manual"],
    need: ["4 AA batteries"] },

  { id: "lipo-3s", name: "LiPo Battery 3S 5200", category: "parts", price: 4200, runs: [], size: 138,
    art: "battery", color: "#1fae3d", image: "assets/products/lipo-3s.jpg", credit: {"by": "RC Lipo battery", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:AGAC5200_60C_3S2P.jpg"}, stock: true, level: "",
    about: "A hard-case pack for 1/10 cars and boats. Check your model's connector before ordering.",
    specs: { Voltage: "11.1V", Capacity: "5200 mAh", Discharge: "60C", Connector: "T-plug" },
    features: ["Hard case protects the cells in a crash", "Balance lead for safe cell-by-cell charging", "Low resistance wires for steady power"],
    box: ["One battery pack"],
    need: ["A LiPo balance charger", "A fire-safe charging bag"] },

  { id: "brushless-motor", name: "Brushless Outrunner Motor", category: "parts", price: 3400, runs: [], size: 50,
    art: "motor", color: "#7c3aed", image: "assets/products/brushless-motor.jpg", credit: {"by": "Віктор Ходєєв", "license": "Public domain", "licenseUrl": "https://commons.wikimedia.org/wiki/File:Bruchles_set.jpg", "source": "https://commons.wikimedia.org/wiki/File:Bruchles_set.jpg"}, stock: true, level: "",
    about: "A light, efficient outrunner for planes and gliders with a wingspan of about a metre.",
    specs: { Type: "Outrunner", Speed: "1000 KV", Shaft: "4 mm", Input: "2S to 3S" },
    features: ["Turns a large propeller without a gearbox", "Open can stays cool in flight", "No brushes to wear out"],
    box: ["Motor", "Bullet connectors", "Mounting screws"],
    need: ["A brushless speed controller (ESC)", "A propeller and adaptor"] },

  { id: "offroad-tyres", name: "Off-road Tyre Set", category: "parts", price: 2600, runs: [], size: 190,
    art: "tyres", color: "#ff8a1f", image: "assets/products/offroad-tyres.jpg", credit: {"by": "Andreas", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:RC_car_rock_crawler.jpg"}, stock: false, level: "",
    about: "Four pre-glued wheels with a deep block tread for loose dirt and wet grass.",
    specs: { Fits: "1/10 buggy", Hex: "12 mm", Diameter: "88 mm", Quantity: "4" },
    features: ["Block tread digs into loose dirt", "Foam inserts hold their shape at speed", "Pre-glued, so you can bolt them straight on"],
    box: ["4 wheels with tyres fitted"],
    need: ["12 mm hex adaptors, if your car has none"] },

  { id: "balance-charger", name: "Balance Charger 80W", category: "parts", price: 3900, runs: [], size: 135,
    art: "charger", color: "#0ea5b7", image: "assets/products/balance-charger.jpg", credit: {"by": "Easymodel", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:Blc6s_1_600.jpg"}, stock: true, level: "",
    about: "Charges LiPo and NiMH packs cell by cell and stops by itself when they are full.",
    specs: { Output: "80 W", Cells: "1S to 6S LiPo", Input: "AC and DC", Display: "LCD" },
    features: ["Balances each cell for a longer battery life", "Stops by itself when the pack is full", "Storage mode for batteries you will not use for a while", "Warns on wrong polarity and overheating"],
    box: ["Charger", "Power cable", "Balance board", "Connector leads"],
    need: ["A fire-safe charging bag"] },
];
