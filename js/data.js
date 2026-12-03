// All the words and pictures the site shows. Edit this file to change content.
window.EG = (() => {
"use strict";

// ---------------------------------------------------------------------
//  About you
// ---------------------------------------------------------------------
const MAKER = {
  name: "Liyuhan Zhou",
  role: "B.S. Computer Science, Cal State Fullerton",
  bio: "Liyuhan Zhou is a Computer Science student at California State University, Fullerton, with an interest in game development. Her passion for computing began in high school, where she received a Senior Award from the Computer Science Department. After transferring from Santiago Canyon College, where she completed the Honors Program, she continued her studies at CSUF as an Honors student. Through her Senior Honors Project, she further explored game development, earning First Place at the Computer Science Annual Showcase and recognition as a finalist in the ECS Student Project Innovation Expo. She plans to pursue a career in game development and create innovative interactive experiences.",
  awards: [
    "First Place, Computer Science Annual Showcase",
    "Finalist, ECS Student Project Innovation Expo",
  ],
  links: [
    { label: "Connect on LinkedIn", href: "https://www.linkedin.com/in/liyuhan-zhou-48a53b338/" },
  ],
};

const ABSTRACT = {
  text: [
    "Virtual reality (VR) offers a level of engagement and physical interaction that traditional PC, console, and mobile games cannot replicate, allowing players to interact with objects much like they would in the real world. This creative project, Evergarden, explores how an immersive VR environment can enhance players' sense of relaxation while providing educational value for K-12 students who are unfamiliar with agriculture and food sources.",
    "Drawing on research about VR game satisfaction and agricultural education, as well as farming games such as Stardew Valley and Minecraft, Evergarden was developed in Unity using C# for Meta Quest 3. Players plant, water, and harvest crops and interact with farm animals, while interactive UI displays provide information about each crop and animal.",
    "The prototype demonstrates how hands-on VR farming can combine relaxing gameplay with informal learning about agriculture. This project highlights the potential of VR as a tool for experiential learning beyond entertainment.",
  ],
  keywords: ["virtual reality", "agricultural education", "experiential learning", "game design", "relaxation"],
};

// Farm icons cut from the generated icon sheet, in assets/art/icons/
// (sprout, watering-can, corn, barn, chicken-coop, cow, horse ... 43 in all)
const icon = (name) => `assets/art/icons/${name}.png`;
const ICONS = {
  sprout: icon("sprout"),
  wateringCan: icon("watering-can"),
  corn: icon("corn"),
  barn: icon("barn"),
  coop: icon("chicken-coop"),
  cat: "assets/art/cat-hang.webp",
  crate: icon("crate"),
};

// Menu order. `transition` names a function in transitions.js.
const PAGES = [
  { route: "game", label: "The game", icon: "sprout", color: "#7CC46B", transition: "sprout" },
  { route: "play", label: "How it plays", icon: "wateringCan", color: "#FFD66B", transition: "gentle" },
  { route: "facts", label: "Fun facts", icon: "corn", color: "#FFF9EC", transition: "gentle" },
  { route: "gallery", label: "Gallery", icon: "barn", color: "#B9E28C", transition: "gentle" },
  { route: "build", label: "Behind the build", icon: "coop", color: "#FFD66B", transition: "gentle" },
  { route: "maker", label: "Meet the maker", icon: "cat", color: "#7CC46B", transition: "gentle" },
  { route: "refs", label: "References", icon: "crate", color: "#FFF9EC", transition: "gentle" },
];

// APA 7 reference list, grouped for the References page. `html` may use <i>
// for titles; the URL is shown and linked separately.
const REFERENCES = [
  { group: "Research", items: [
    { html: "Faric, N., Potts, H. W. W., Hon, A., Smith, L., Newby, K., Steptoe, A., &amp; Fisher, A. (2019). What players of virtual reality exercise games want: Thematic analysis of web-based reviews. <i>Journal of Medical Internet Research, 21</i>(9), e13833." },
    { html: "Greig, J. A., Colclasure, B., Rampold, S., Ruth, T., &amp; Granberry, T. (2024). Enhancing agricultural education through virtual reality: Facilitation, application, reflection, and measurement in the classroom. <i>Advancements in Agricultural Development, 5</i>(2), 64–80.", url: "https://doi.org/10.37433/aad.v5i2.353" },
    { html: "Pang, W. Y. J., &amp; Cheng, L. (2023). Acceptance of gamified virtual reality environments by older adults. <i>Educational Gerontology, 49</i>(9), 830–841." },
    { html: "Pulley, J., Claflin, K., &amp; Thompson, A. (2025). A review of virtual reality applications in agriculture education and recommendations for future research. <i>Journal of Agricultural Education, 66</i>(3), Article 15.", url: "https://doi.org/10.5032/jae.v66i3.3195" },
  ] },
  { group: "Games that inspired Evergarden", items: [
    { html: "ConcernedApe. (2016). <i>Stardew Valley</i> [Video game]. Chucklefish." },
    { html: "GIANTS Software. (2025). <i>Farming Simulator VR</i> [Video game]. GIANTS Software." },
    { html: "Mojang Studios. (2011). <i>Minecraft</i> [Video game]. Mojang Studios." },
    { html: "Schubert, N. (2021). <i>Forest Farm</i> [Video game]. Meta Quest." },
  ] },
  { group: "Tutorials", items: [
    { html: "Unity Unlocked. (2025, April 12). <i>How to make simple day/night cycle in Unity</i> [Video]. YouTube.", url: "https://www.youtube.com/watch?v=3M1W6cT98RM" },
    { html: "Valem Tutorials. (n.d.). <i>Home</i> [YouTube channel]. YouTube. Retrieved November 10, 2026, from", url: "https://www.youtube.com/@ValemTutorials", note: "Where I started learning VR game development." },
    { html: "Valem Tutorials. (2025, November 23). <i>How to make a VR game in Unity – Part 6: Ray and poke interactor</i> [Video]. YouTube.", url: "https://www.youtube.com/watch?v=rMaYhvgyi0U" },
  ] },
  { group: "3D models, art and effects", items: [
    { html: "AssetHunts!. (2025). <i>Farming | GameDev Starter Kit [Free Edition]</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/environments/gamedev-starter-kit-farming-free-edition-243035" },
    { html: "BOXOPHOBIC. (2026). <i>FREE Skybox Extended Shader</i> [Shader]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/vfx/shaders/free-skybox-cubemap-extended-107400" },
    { html: "EK Studio. (2025). <i>Stylized Farm House Free</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/slug/307907" },
    { html: "False Wisp Studios. (2017). <i>Cartoon Farm Crops</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/vegetation/plants/cartoon-farm-crops-79777" },
    { html: "Fries and Seagull. (2025). <i>Bedroom / Interior – Low Poly assets</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/slug/295074" },
    { html: "ithappy. (2025). <i>Animals FREE – Animated low poly 3D models</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/characters/animals/animals-free-animated-low-poly-3d-models-260727" },
    { html: "JustCreate. (2023a). <i>Low Poly Farm Pack Lite</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/environments/industrial/low-poly-farm-pack-lite-188100" },
    { html: "JustCreate. (2023b). <i>Low-Poly Simple Nature Pack</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/environments/landscapes/low-poly-simple-nature-pack-162153" },
    { html: "Neko Legends. (2025). <i>Shared Demo Assets URP</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/tools/utilities/shared-demo-assets-urp-267428" },
    { html: "Poly Ronin. (2025). <i>Low Poly Archaeological Adventurer Tools</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/props/tools/low-poly-archaeological-adventurer-tools-312995" },
    { html: "Quaternius. (2019). <i>Ultimate Animated Character Pack</i> [3D models].", url: "https://quaternius.com/packs/ultimatedanimatedcharacter.html" },
    { html: "Quaternius. (2020). <i>Ultimate Crops Pack</i> [3D models].", url: "https://quaternius.com/packs/ultimatecrops.html" },
    { html: "Quaternius. (2021). <i>Ultimate Animated Animal Pack</i> [3D models].", url: "https://quaternius.com/packs/ultimateanimatedanimals.html" },
    { html: "ResilientLogic. (2024). <i>Tools LowPoly Lite</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/props/tools/tools-lowpoly-lite-278877" },
    { html: "RetroStyle Games. (2026). <i>Low Poly Cow 3D Model – Holstein Dairy Rigged Animated HDRP</i> [3D model]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/characters/animals/mammals/low-poly-cow-3d-model-holstein-dairy-rigged-animated-hdrp-377614" },
    { html: "Sky Den Games. (2025). <i>Free Casual GUI</i> [User interface kit]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/slug/332804" },
    { html: "synistersyrup. (2020). <i>Chicken Coop</i> [3D model]. Sketchfab. Licensed under Creative Commons Attribution 4.0 (http://creativecommons.org/licenses/by/4.0/).", url: "https://skfb.ly/6WLTL" },
    { html: "Unity Technologies. (2024). <i>Particle Pack</i> [Visual effects]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/p/particle-pack-127325" },
    { html: "UrsaAnimations. (2023). <i>Animated Goat and Sheep – 3D low poly – FREE</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/characters/animals/animated-goat-and-sheep-3d-low-poly-free-251910" },
    { html: "Valem Tutorials. (2025, September 21). <i>How to make a VR game in Unity – Part 2: Input and hand presence</i> [Video]. YouTube.", url: "https://www.youtube.com/watch?v=9l2pEJJ3_qE", note: "Source of the Animated Hands models, downloaded from the link in the video description." },
    { html: "VanillaArt. (2023). <i>Low-Poly Medieval Market</i> [3D models]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/slug/262473" },
    { html: "Winged Boots Studio. (2023). <i>Stylized NPC – Peasant Nolant (DEMO)</i> [3D model]. Unity Asset Store.", url: "https://assetstore.unity.com/packages/3d/characters/humanoids/fantasy/stylized-npc-peasant-nolant-252440" },
  ] },
  { group: "Audio", items: [
    { html: "Komiku. (n.d.). <i>Good fellow</i> [Song]. Chosic.", url: "https://www.chosic.com/download-audio/25477/" },
    { html: "Mixkit. (n.d.). <i>Free sound effects</i> [Sound effects].", url: "https://mixkit.co/free-sound-effects" },
    { html: "Oh Happy Hen. (2023, June 26). <i>Volume up to hear some happy chicken sounds</i> [Video]. YouTube.", url: "https://www.youtube.com/shorts/dFZa2KZ4fG4" },
    { html: "ProSounds. (2021, June 17). <i>Goat – Sound effect</i> [Video]. YouTube.", url: "https://www.youtube.com/watch?v=1r4ArWJugvY" },
    { html: "Sounds of Nature. (2014, June 9). <i>Sheep sound</i> [Video]. YouTube.", url: "https://www.youtube.com/watch?v=x3c0JgZ59QQ" },
  ] },
  { group: "Farm facts", items: [
    { html: "Britannica for Students. (n.d.). <i>Britannica for Students</i>. Retrieved October 30, 2026, from", url: "https://kids.britannica.com", note: "Used for: cattle, dairy industry, goat, horse, sheep." },
    { html: "Encyclopaedia Britannica. (n.d.). <i>Encyclopaedia Britannica</i>. Retrieved October 4, 2026, from", url: "https://www.britannica.com", note: "Used for: broccoli, carrot, cauliflower, chicken, corn, tomato." },
    { html: "Tong, C., Schuh, M., &amp; MacKenzie, J. (2024). <i>Growing tomatoes in home gardens</i>. University of Minnesota Extension.", url: "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-tomatoes" },
    { html: "University of Minnesota Extension. (n.d.). <i>Crop and field planning tools for vegetable farmers</i>. Retrieved October 4, 2026, from", url: "https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/crop-and-field-planning-tools-for-vegetable-farmers" },
    { html: "U.S. Department of Agriculture, Economic Research Service. (n.d.). <i>Dairy situation at a glance</i> [Data set]. Retrieved October 30, 2026, from", url: "https://ers.usda.gov/sites/default/files/_laserfiche/DataFiles/48685/dairy-situation-glance.csv" },
  ] },
  { group: "AI tools", items: [
    { html: "Anthropic. (2026). <i>Claude</i> (Opus 5.5) [Large language model]. Used through Claude Code to vibe code this website.", url: "https://claude.ai/" },
    { html: "OpenAI. (2026). <i>ChatGPT</i> [Large language model]. Used to generate the in-game user interface icons and the website icons.", url: "https://chatgpt.com/" },
  ] },
];


const STEPS = [
  ["Till", "farm", "Grab the <b>hoe</b> from the tool rack and swing it to turn grass into soil."],
  ["Plant", "status", "Choose seeds from your backpack and shake the <b>seed bag</b> over the tilled ground."],
  ["Water", "plot", "Tilt the <b>watering can</b> to pour. Every watered day, your crops grow a stage."],
  ["Harvest", "harvest", "Pluck ripe <b>tomatoes and corn</b> one at a time, with a soft buzz in your hand for each."],
  ["Trade", "merchant", "Sell your harvest to the <b>merchant</b> for gold, then buy seeds for tomorrow."],
  ["Animals", "petting", "Pet the <b>chickens, goats, sheep, horses and cows</b>, collect eggs, milk the cows by hand in the barn, and ring the <b>bell</b> to call everyone home."],
];

// What each Quest 3 controller button does
const HANDS = [
  { hand: "Left hand", keys: [
    ["Stick", "Walk around the farm"],
    ["X", "Show crop status on each plot"],
    ["Y", "Open your backpack"],
    ["Menu", "Pause and change the volume"],
    ["Grip", "Hold to grab, squeeze and pull to milk"],
  ] },
  { hand: "Right hand", keys: [
    ["Stick", "Turn to look around"],
    ["A", "Pick a ripe crop, talk, collect eggs, milk a cow"],
    ["B", "Next page of an info window, stand up after milking"],
    ["Trigger", "Grab from a distance, press menu buttons"],
    ["Grip", "Hold to grab tools, fruit and the bell rope, squeeze and pull to milk"],
  ] },
];

const CROPS = [
  { id: "tomato", icon: "tomato", name: "Tomato", days: 3, yield: 5, regrow: 4,
    about: "Surprise! A tomato is really a fruit, a juicy berry full of tiny seeds.",
    real: "Ready in about 65 to 85 days after planting outside. Farmers stake or cage the plants to keep the fruit off the ground.",
    facts: ["Wild tomatoes first grew in the Andes Mountains of South America!", "The word tomato comes from tomatl, a word in the Aztec language.", "Tomatoes aren't only red. They can be yellow, green or even purple!", "Tomatoes are cousins of eggplants! Their leaves are poisonous, so only eat the fruit."] },
  { id: "corn", icon: "corn", name: "Corn", days: 3, yield: 2,
    about: "Corn is actually a giant grass! Each ear is wrapped up in leafy husks.",
    real: "Ready in about 70 to 85 days after planting the seeds.",
    facts: ["People in southern Mexico first grew corn about 10,000 years ago!", "Each strand of corn silk leads to just one kernel!", "Corn kernels can be red, blue, pink or even black!", "Popcorn pops because heat makes the water inside each kernel expand until it bursts!"] },
  { id: "broccoli", icon: "broccoli", name: "Broccoli", days: 2, yield: 3, regrow: 3,
    about: "Broccoli is a kind of cabbage! We eat its flower buds and stalk.",
    real: "Ready in about 55 to 65 days after planting outside. If it isn't picked, its buds open into little yellow flowers.",
    facts: ["Ancient Romans grew broccoli in Italy!", "Broccoli plants grow about 2 to 3 feet tall.", "Broccoli is packed with vitamins A, C and K!"] },
  { id: "cauliflower", icon: "cabbage", name: "Cauliflower", days: 2, yield: 3,
    about: "Cauliflower is a kind of cabbage! Its white head, called the curd, is made of flowers that haven't opened yet.",
    real: "Ready in about 75 to 80 days after planting outside. Farmers tie the big leaves over the head to shade it.",
    facts: ["Cauliflower isn't only white. It can be orange, purple, green or brown too!", "Cauliflower likes cool weather, around 60°F, to grow its head.", "If cauliflower gets too dry, it only grows small heads."] },
  { id: "carrot", icon: "carrot", name: "Carrot", days: 1, yield: 4,
    about: "Carrots are roots that grow underground! The part we eat is called a taproot.",
    real: "Ready in about 55 to 75 days after planting the seeds.",
    facts: ["Carrots aren't only orange. They can be white, yellow or purple too!", "People probably started farming carrots in Central Asia about 1,000 years ago!", "Carrots are full of carotene, which your body turns into vitamin A!", "Wild carrots have a fancy name: Queen Anne's lace!"] },
];

// Short gameplay clips (assets/clips/clip-NN.mp4 with a matching .jpg poster), in play order
const CLIPS = [
  ["01", "Learning to walk in the tutorial"],
  ["02", "Grabbing the door and pulling it open"],
  ["03", "The farmer welcomes you to the farm"],
  ["04", "Opening the merchant's seed shop"],
  ["05", "Petting a sheep"],
  ["06", "Collecting eggs at the chicken coop"],
  ["07", "Picking the hoe from the backpack"],
  ["08", "Tilling grass into soil with the hoe"],
  ["09", "Tilling and planting seeds"],
  ["10", "Watering the sprouts"],
  ["11", "Bringing a cow into the barn for milking"],
  ["12", "Milking in rhythm: squeeze on the beat"],
  ["13", "Pulling the bell rope to call the animals"],
  ["14", "The animals head back to the barn"],
  ["15", "Petting the farm cat"],
  ["16", "Everyone's in, so the farm sleeps until morning"],
  ["17", "Harvesting cauliflower"],
  ["18", "Picking up the magnifying glass"],
  ["19", "Picking a ripe tomato by hand"],
  ["20", "A tomato plant full of fruit"],
  ["21", "Reading a tomato's growth and fun facts"],
  ["22", "Choosing smooth or snap turning in Settings"],
];

const SHOTS = [
  ["farm", "The farm: house, barn, crop plots and the merchant's booth"],
  ["plot", "Watering freshly planted crops"],
  ["harvest", "Picking a ripe tomato by hand"],
  ["status", "Checking a broccoli's growth with the magnifying glass"],
  ["magnifier", "Learning about a cow with the magnifying glass"],
  ["merchant", "The merchant welcomes you to the farm"],
  ["coop", "Chickens outside the coop"],
  ["nest", "Eggs waiting in the nest"],
  ["petting", "Petting a horse"],
  ["milking", "Milking a cow in rhythm"],
  ["bell", "Ringing the bell to call the animals in for the night"],
  ["tutorial", "Learning the controls in the tutorial"],
];

return { MAKER, ABSTRACT, ICONS, PAGES, REFERENCES, STEPS, HANDS, CROPS, CLIPS, SHOTS };
})();
