// ==========================================
// RECEPTEK
// ==========================================

const recipes = [
    {
        id: 1,
        name: "Bolognai",
        cat: "Főétel",
        emoji: "🍝",
        time: 45,
        serv: 4,
        ings: [
            "spagetti",
            "darált hús",
            "paradicsomszósz",
            "hagyma",
            "fokhagyma"
        ],
        steps: [
            "A hagymát és fokhagymát pirítsd meg.",
            "Add hozzá a darált húst, majd süsd át.",
            "Öntsd hozzá a paradicsomszószt és főzd össze.",
            "Főzd ki a spagettit, majd tálald a szósszal."
        ]
    },
    {
        id: 2,
        name: "Rántott hús körettel",
        cat: "Főétel",
        emoji: "🍗",
        time: 40,
        serv: 4,
        ings: ["csirkemell", "liszt", "tojás", "zsemlemorzsa", "krumpli"],
        steps: [
            "A húst szeleteld és klopfold ki.",
            "Panírozd lisztbe, tojásba, majd morzsába.",
            "Süsd aranybarnára forró olajban.",
            "Tálald krumplival vagy rizzsel."
        ]
    },
    {
        id: 3,
        name: "Paprikás krumpli",
        cat: "Főétel",
        emoji: "🥔",
        time: 55,
        serv: 4,
        ings: ["krumpli", "hagyma", "pirospaprika", "kolbász"],
        steps: [
            "Pirítsd meg a hagymát.",
            "Húzd le a tűzről és add hozzá a paprikát.",
            "Tedd bele a krumplit és a kolbászt.",
            "Öntsd fel vízzel és főzd puhára."
        ]
    },
    {
        id: 4,
        name: "Lasagna",
        cat: "Főétel",
        emoji: "🍲",
        time: 70,
        serv: 6,
        ings: ["lasagne lap", "darált hús", "paradicsomszósz", "sajt", "tej"],
        steps: [
            "Készíts húsos paradicsomszószt.",
            "Készíts besamelt.",
            "Rétegezd a lapokat a szószokkal és sajttal.",
            "Süsd készre a sütőben."
        ]
    },
    {
        id: 5,
        name: "Brassói",
        cat: "Főétel",
        emoji: "🥩",
        time: 50,
        serv: 4,
        ings: ["sertéshús", "krumpli", "fokhagyma", "só", "bors"],
        steps: [
            "A húst kockázd és pirítsd meg.",
            "Ízesítsd fokhagymával.",
            "A krumplit süsd ropogósra.",
            "Forgasd össze és tálald."
        ]
    },
    {
        id: 6,
        name: "Carbonara",
        cat: "Főétel",
        emoji: "🍝",
        time: 25,
        serv: 2,
        ings: ["spagetti", "tojás", "bacon", "parmezán", "bors"],
        steps: [
            "Főzd meg a tésztát.",
            "Pirítsd meg a bacont.",
            "Keverd össze a tojást és sajtot.",
            "Forgasd össze a forró tésztával."
        ]
    },
    {
        id: 7,
        name: "Csilis bab",
        cat: "Főétel",
        emoji: "🌶️",
        time: 45,
        serv: 4,
        ings: ["bab", "darált hús", "paradicsom", "kukorica", "chili"],
        steps: [
            "Pirítsd meg a húst.",
            "Add hozzá a paradicsomot és fűszereket.",
            "Keverd bele a babot és kukoricát.",
            "Főzd össze."
        ]
    },
    {
        id: 8,
        name: "Pörkölt",
        cat: "Főétel",
        emoji: "🍛",
        time: 90,
        serv: 4,
        ings: ["sertéshús", "hagyma", "pirospaprika", "só", "bors"],
        steps: [
            "Pirítsd meg a hagymát.",
            "Add hozzá a húst és paprikát.",
            "Kevés vízzel, lassan párold.",
            "Tálald nokedlivel, tarhonyával vagy tésztával."
        ]
    },
    {
        id: 9,
        name: "Rakott krumpli",
        cat: "Főétel",
        emoji: "🥘",
        time: 65,
        serv: 5,
        ings: ["krumpli", "tojás", "kolbász", "tejföl", "sajt"],
        steps: [
            "Főzd meg a krumplit és tojást.",
            "Karikázd fel az alapanyagokat.",
            "Rétegezd tejföllel.",
            "Süsd aranybarnára."
        ]
    },
    {
        id: 10,
        name: "Paradicsomszószos húsgombóc",
        cat: "Főétel",
        emoji: "🍅",
        time: 60,
        serv: 4,
        ings: ["darált hús", "rizs", "tojás", "paradicsomszósz", "cukor"],
        steps: [
            "Keverd össze a húsos masszát.",
            "Formázz gombócokat.",
            "Főzd meg paradicsomszószban.",
            "Tálald ízlés szerint."
        ]
    },
    {
        id: 11,
        name: "Gulyásleves",
        cat: "Leves",
        emoji: "🥣",
        time: 100,
        serv: 5,
        ings: ["marhahús", "krumpli", "hagyma", "sárgarépa", "pirospaprika"],
        steps: [
            "Pirítsd meg a hagymát és húst.",
            "Fűszerezd paprikával.",
            "Add hozzá a zöldségeket.",
            "Főzd lassan puhára."
        ]
    },
    {
        id: 12,
        name: "Húsleves",
        cat: "Leves",
        emoji: "🍜",
        time: 120,
        serv: 6,
        ings: ["csirke", "sárgarépa", "petrezselyem", "zeller", "tészta"],
        steps: [
            "Tedd fel főni a húst hideg vízben.",
            "Add hozzá a zöldségeket.",
            "Lassan főzd, majd szűrd le.",
            "Főzz hozzá tésztát."
        ]
    },
    {
        id: 13,
        name: "Borsóleves",
        cat: "Leves",
        emoji: "🫛",
        time: 40,
        serv: 4,
        ings: ["borsó", "sárgarépa", "liszt", "petrezselyem"],
        steps: [
            "Párold meg a zöldségeket.",
            "Öntsd fel vízzel.",
            "Készíts könnyű rántást.",
            "Főzd készre."
        ]
    },
    {
        id: 14,
        name: "Gyümölcsleves",
        cat: "Leves",
        emoji: "🍓",
        time: 25,
        serv: 4,
        ings: ["meggy", "alma", "cukor", "tejföl", "fahéj"],
        steps: [
            "A gyümölcsöket tedd fel főni.",
            "Ízesítsd fahéjjal és cukorral.",
            "A tejfölt keverd el kevés lével.",
            "Add a leveshez és hűtsd le."
        ]
    },
    {
        id: 15,
        name: "Fokhagyma krémleves",
        cat: "Leves",
        emoji: "🧄",
        time: 30,
        serv: 4,
        ings: ["fokhagyma", "vaj", "liszt", "tej", "tejszín"],
        steps: [
            "A fokhagymát vajon párold meg.",
            "Szórd meg liszttel.",
            "Öntsd fel tejjel és főzd.",
            "Turmixold és tejszínnel krémesítsd."
        ]
    },
    {
        id: 16,
        name: "Paradicsomleves",
        cat: "Leves",
        emoji: "🍅",
        time: 30,
        serv: 4,
        ings: ["paradicsom", "hagyma", "cukor", "liszt", "tészta"],
        steps: [
            "Pirítsd meg a hagymát.",
            "Add hozzá a paradicsomot.",
            "Fűszerezd és sűrítsd.",
            "Főzd bele a tésztát."
        ]
    },
    {
        id: 17,
        name: "Jókai bableves",
        cat: "Leves",
        emoji: "🫘",
        time: 100,
        serv: 6,
        ings: ["bab", "füstölt hús", "kolbász", "sárgarépa", "tejföl"],
        steps: [
            "Főzd meg a babot és húst.",
            "Add hozzá a zöldségeket.",
            "Készíts rántást.",
            "Kolbásszal és tejföllel tálald."
        ]
    },
    {
        id: 18,
        name: "Krumplileves",
        cat: "Leves",
        emoji: "🥔",
        time: 40,
        serv: 4,
        ings: ["krumpli", "hagyma", "pirospaprika", "tejföl"],
        steps: [
            "Pirítsd meg a hagymát.",
            "Paprikázd és add hozzá a krumplit.",
            "Öntsd fel vízzel.",
            "Főzd puhára, tejföllel tálald."
        ]
    },
    {
        id: 19,
        name: "Tárkonyos raguleves",
        cat: "Leves",
        emoji: "🍲",
        time: 55,
        serv: 4,
        ings: ["csirkemell", "sárgarépa", "borsó", "tejszín", "tárkony"],
        steps: [
            "Pirítsd meg a csirkét.",
            "Add hozzá a zöldségeket.",
            "Öntsd fel alaplével.",
            "Tejszínnel és tárkonnyal fejezd be."
        ]
    },
    {
        id: 20,
        name: "Gombaleves",
        cat: "Leves",
        emoji: "🍄",
        time: 35,
        serv: 4,
        ings: ["gomba", "hagyma", "tejföl", "liszt", "petrezselyem"],
        steps: [
            "Pirítsd meg a hagymát és gombát.",
            "Szórd meg liszttel.",
            "Öntsd fel vízzel.",
            "Tejföllel sűrítsd."
        ]
    },
    {
        id: 21,
        name: "Palacsinta",
        cat: "Desszert",
        emoji: "🥞",
        time: 30,
        serv: 4,
        ings: ["liszt", "tojás", "tej", "cukor"],
        steps: [
            "Keverd simára a tésztát.",
            "Pihentesd 10 percig.",
            "Süss vékony palacsintákat.",
            "Töltsd meg ízlés szerint."
        ]
    },
    {
        id: 22,
        name: "Gőzgombóc",
        cat: "Desszert",
        emoji: "🥟",
        time: 70,
        serv: 4,
        ings: ["liszt", "élesztő", "tej", "cukor", "lekvár"],
        steps: [
            "Készíts kelt tésztát.",
            "Formázz gombócokat és töltsd lekvárral.",
            "Keleszd.",
            "Gőzöld puhára."
        ]
    },
    {
        id: 23,
        name: "Brownie",
        cat: "Desszert",
        emoji: "🍫",
        time: 40,
        serv: 8,
        ings: ["csokoládé", "vaj", "tojás", "liszt", "cukor"],
        steps: [
            "Olvaszd meg a csokit és vajat.",
            "Keverd hozzá a tojást és cukrot.",
            "Szórd bele a lisztet.",
            "Süsd szaftosra."
        ]
    },
    {
        id: 24,
        name: "Piskótatekercs",
        cat: "Desszert",
        emoji: "🍰",
        time: 45,
        serv: 8,
        ings: ["tojás", "liszt", "cukor", "lekvár"],
        steps: [
            "Készíts piskótatésztát.",
            "Süsd vékony lapként.",
            "Még melegen kend meg lekvárral.",
            "Tekerd fel és hűtsd ki."
        ]
    },
    {
        id: 25,
        name: "Kókuszgolyó",
        cat: "Desszert",
        emoji: "🥥",
        time: 25,
        serv: 8,
        ings: ["keksz", "kakaó", "cukor", "vaj", "kókusz"],
        steps: [
            "Morzsold össze a kekszet.",
            "Keverd össze a többi hozzávalóval.",
            "Formázz golyókat.",
            "Forgasd kókuszba."
        ]
    },
    {
        id: 26,
        name: "Somlói galuska",
        cat: "Desszert",
        emoji: "🍮",
        time: 80,
        serv: 8,
        ings: ["piskóta", "dió", "csokoládé", "vanília", "tejszín"],
        steps: [
            "Készíts piskótát.",
            "Készíts vaníliakrémet és csokiszószt.",
            "Rétegezd dióval.",
            "Tejszínhabbal tálald."
        ]
    },
    {
        id: 27,
        name: "Kókusztekercs",
        cat: "Desszert",
        emoji: "🥥",
        time: 35,
        serv: 8,
        ings: ["keksz", "kakaó", "vaj", "kókusz", "cukor"],
        steps: [
            "Készíts kakaós kekszes alapot.",
            "Nyújtsd ki.",
            "Töltsd meg kókuszos krémmel.",
            "Tekerd fel és hűtsd."
        ]
    },
    {
        id: 28,
        name: "Muffin",
        cat: "Desszert",
        emoji: "🧁",
        time: 30,
        serv: 8,
        ings: ["liszt", "tojás", "tej", "cukor", "vaj"],
        steps: [
            "Keverd össze a száraz hozzávalókat.",
            "Add hozzá a nedveseket.",
            "Adagold formákba.",
            "Süsd aranybarnára."
        ]
    },
    {
        id: 29,
        name: "Almás pite",
        cat: "Desszert",
        emoji: "🥧",
        time: 65,
        serv: 8,
        ings: ["alma", "liszt", "vaj", "cukor", "fahéj"],
        steps: [
            "Készíts omlós tésztát.",
            "Reszeld le és ízesítsd az almát.",
            "Rétegezd a tésztával.",
            "Süsd készre."
        ]
    },
    {
        id: 30,
        name: "Csabi süti",
        cat: "Desszert",
        emoji: "🍪",
        time: 45,
        serv: 8,
        ings: ["liszt", "tojás", "cukor", "vaj"],
        steps: [
            "Keverd össze a hozzávalókat.",
            "Formázd meg a süteményeket.",
            "Süsd aranybarnára.",
            "Hagyd kihűlni."
        ]
    }
];


// ==========================================
// ALAPÉRTELMEZETT KÉSZLET
// ==========================================

const defaultInventory = [
    ["krumpli", 2, "kg"],
    ["hagyma", 1, "kg"],
    ["tojás", 8, "db"],
    ["liszt", 1, "kg"],
    ["tej", 1, "l"],
    ["csirkemell", 1, "kg"],
    ["sajt", 300, "g"],
    ["paradicsomszósz", 2, "db"],
    ["spagetti", 500, "g"],
    ["cukor", 1, "kg"],
    ["vaj", 250, "g"],
    ["tejföl", 2, "db"]
];


// ==========================================
// LOCALSTORAGE KEZELÉSE
// ==========================================

function getInventory() {
    return (
        JSON.parse(localStorage.getItem("mf_inventory") || "null") ||
        defaultInventory.map(item => ({
            name: item[0],
            qty: item[1],
            unit: item[2]
        }))
    );
}

function setInventory(inventory) {
    localStorage.setItem("mf_inventory", JSON.stringify(inventory));
}

function getShopping() {
    return JSON.parse(localStorage.getItem("mf_shopping") || "[]");
}

function setShopping(shopping) {
    localStorage.setItem("mf_shopping", JSON.stringify(shopping));
}


// ==========================================
// SEGÉDFÜGGVÉNYEK
// ==========================================

function toast(message) {
    const toastElement = document.querySelector(".toast");

    if (!toastElement) return;

    toastElement.textContent = message;
    toastElement.classList.add("show");

    setTimeout(() => {
        toastElement.classList.remove("show");
    }, 2200);
}

function nav() {
    const currentPage =
        location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    document.querySelector(".menu-btn")?.addEventListener("click", () => {
        document.querySelector(".nav").classList.toggle("open");
    });
}

function invNames() {
    return getInventory().map(item => item.name.toLowerCase());
}


// ==========================================
// RECEPTKÁRTYÁK
// ==========================================

function card(recipe) {
    const availableIngredients = recipe.ings.filter(ingredient =>
        invNames().includes(ingredient.toLowerCase())
    ).length;

    const percentage = Math.round(
        (availableIngredients / recipe.ings.length) * 100
    );

    return `
        <article class="recipe-card">
            <div class="recipe-img">
                ${recipe.emoji}
            </div>

            <div class="recipe-body">
                <span class="tag">${recipe.cat}</span>

                <h3>${recipe.name}</h3>

                <div class="stars">★★★★★</div>

                <div class="recipe-meta">
                    <span>⏱ ${recipe.time} perc</span>
                    <span>👥 ${recipe.serv} adag</span>
                </div>

                <div class="availability ${percentage === 100 ? "ok" : "missing"}">
                    ${
                        percentage === 100
                            ? "✓ Minden alapanyag megvan"
                            : "◐ " + percentage + "% alapanyag megvan"
                    }
                </div>

                <a
                    class="btn btn-secondary"
                    style="width: 100%; margin-top: 14px"
                    href="recipe.html?id=${recipe.id}"
                >
                    Recept megnyitása →
                </a>
            </div>
        </article>
    `;
}


// ==========================================
// RECEPTEK MEGJELENÍTÉSE ÉS SZŰRÉSE
// ==========================================

function renderRecipes() {
    const grid = document.querySelector("#recipeGrid");

    if (!grid) return;

    let recipeList = [...recipes];

    const searchQuery = (
        document.querySelector("#recipeSearch")?.value || ""
    ).toLowerCase();

    const category =
        document.querySelector(".filter.active")?.dataset.cat || "Mind";

    if (searchQuery) {
        recipeList = recipeList.filter(recipe =>
            (recipe.name + " " + recipe.ings.join(" "))
                .toLowerCase()
                .includes(searchQuery)
        );
    }

    if (category !== "Mind") {
        recipeList = recipeList.filter(recipe => recipe.cat === category);
    }

    grid.innerHTML = recipeList.length
        ? recipeList.map(card).join("")
        : `
            <div class="empty" style="grid-column: 1 / -1">
                Nincs találat. Próbálj más keresést.
            </div>
        `;
}


// ==========================================
// KÉSZLETKEZELÉS
// ==========================================

function renderInventory() {
    const body = document.querySelector("#inventoryBody");

    if (!body) return;

    const inventory = getInventory();

    body.innerHTML = inventory.map((item, index) => `
        <tr>
            <td>
                <strong>${item.name}</strong>
            </td>

            <td>${item.qty}</td>
            <td>${item.unit}</td>

            <td>
                <span class="badge ${item.qty <= 1 ? "low" : "ok"}">
                    ${item.qty <= 1 ? "Kevés" : "Rendben"}
                </span>
            </td>

            <td>
                <button
                    class="btn btn-secondary"
                    onclick="removeInv(${index})"
                >
                    Törlés
                </button>
            </td>
        </tr>
    `).join("");

    document.querySelector("#invCount").textContent = inventory.length;

    document.querySelector("#lowCount").textContent =
        inventory.filter(item => item.qty <= 1).length;
}

function removeInv(index) {
    const inventory = getInventory();

    inventory.splice(index, 1);

    setInventory(inventory);
    renderInventory();

    toast("Alapanyag törölve");
}

function addInv() {
    const name = document.querySelector("#invName").value.trim();
    const quantity = Number(document.querySelector("#invQty").value);
    const unit = document.querySelector("#invUnit").value;

    if (!name || !quantity) {
        return toast("Add meg az alapanyagot és a mennyiséget!");
    }

    const inventory = getInventory();

    inventory.push({
        name: name,
        qty: quantity,
        unit: unit
    });

    setInventory(inventory);

    document.querySelector("#invName").value = "";
    document.querySelector("#invQty").value = "";

    renderInventory();

    toast("Alapanyag hozzáadva");
}


// ==========================================
// BEVÁSÁRLÓLISTA KEZELÉSE
// ==========================================

function renderShopping() {
    const shoppingList = document.querySelector("#shoppingList");

    if (!shoppingList) return;

    const items = getShopping();

    shoppingList.innerHTML = items.length
        ? items.map((item, index) => `
            <div class="shop-item ${item.done ? "done" : ""}">

                <input
                    type="checkbox"
                    ${item.done ? "checked" : ""}
                    onchange="toggleShop(${index})"
                >

                <span>
                    <strong>${item.name}</strong>

                    <small class="muted">
                        ${item.qty || ""}
                    </small>
                </span>

                <button
                    class="remove"
                    onclick="removeShop(${index})"
                >
                    ✕
                </button>

            </div>
        `).join("")
        : `
            <div class="empty">
                A bevásárlólista üres 🎉
            </div>
        `;

    document.querySelector("#shopCount").textContent =
        items.filter(item => !item.done).length;
}

function addShop() {
    const input = document.querySelector("#shopInput");

    if (!input.value.trim()) return;

    const shopping = getShopping();

    shopping.push({
        name: input.value.trim(),
        done: false
    });

    setShopping(shopping);

    input.value = "";

    renderShopping();

    toast("Hozzáadva a bevásárlólistához");
}

function toggleShop(index) {
    const shopping = getShopping();

    shopping[index].done = !shopping[index].done;

    setShopping(shopping);
    renderShopping();
}

function removeShop(index) {
    const shopping = getShopping();

    shopping.splice(index, 1);

    setShopping(shopping);
    renderShopping();
}

function clearShop() {
    setShopping([]);

    renderShopping();

    toast("Bevásárlólista törölve");
}

function generateShop() {
    const inventory = invNames();
    const missing = {};

    recipes.forEach(recipe => {
        recipe.ings.forEach(ingredient => {
            if (!inventory.includes(ingredient)) {
                missing[ingredient] = (missing[ingredient] || 0) + 1;
            }
        });
    });

    const shopping = getShopping();

    Object.keys(missing).slice(0, 10).forEach(name => {
        if (!shopping.some(item => item.name === name)) {
            shopping.push({
                name: name,
                done: false
            });
        }
    });

    setShopping(shopping);

    renderShopping();

    toast("Lista automatikusan feltöltve");
}


// ==========================================
// RECEPT RÉSZLETEINEK MEGJELENÍTÉSE
// ==========================================

function loadRecipe() {
    const id = Number(
        new URLSearchParams(location.search).get("id") || 1
    );

    const recipe = recipes.find(item => item.id === id) || recipes[0];

    const root = document.querySelector("#recipeDetail");

    if (!root) return;

    root.innerHTML = `
        <div>
            <div class="detail-photo">
                ${recipe.emoji}
            </div>

            <div style="margin-top: 15px">
                <button
                    class="btn btn-primary"
                    onclick='addRecipeIngredients(${JSON.stringify(recipe.ings)})'
                >
                    🛒 Hiányzó hozzávalók listára
                </button>
            </div>
        </div>

        <div class="detail-info">

            <span class="tag">${recipe.cat}</span>

            <h1>${recipe.name}</h1>

            <div class="stars">★★★★★</div>

            <p class="muted">
                Egy könnyen követhető, otthoni recept
                a MitFőzzek? recepttárából.
            </p>

            <div class="detail-stats">

                <div class="detail-stat">
                    ⏱ <strong>${recipe.time}</strong> perc
                </div>

                <div class="detail-stat">
                    👥 <strong>${recipe.serv}</strong> adag
                </div>

                <div class="detail-stat">
                    ⭐ <strong>4.9</strong> értékelés
                </div>

            </div>

            <h2>Hozzávalók</h2>

            <div class="ingredients">
                ${recipe.ings.map(ingredient => `
                    <div class="ingredient">

                        <span>${ingredient}</span>

                        <strong>
                            ${
                                invNames().includes(ingredient)
                                    ? "✓ megvan"
                                    : "+ bevásárolandó"
                            }
                        </strong>

                    </div>
                `).join("")}
            </div>

            <h2>Elkészítés</h2>

            <div class="steps">
                ${recipe.steps.map(step => `
                    <div class="step">
                        <div>${step}</div>
                    </div>
                `).join("")}
            </div>

        </div>
    `;
}


// ==========================================
// RECEPT HOZZÁVALÓINAK LISTÁHOZ ADÁSA
// ==========================================

function addRecipeIngredients(ingredients) {
    const inventory = invNames();
    const shopping = getShopping();

    ingredients
        .filter(ingredient =>
            !inventory.includes(ingredient) &&
            !shopping.some(item => item.name === ingredient)
        )
        .forEach(ingredient => {
            shopping.push({
                name: ingredient,
                done: false
            });
        });

    setShopping(shopping);

    toast("A hiányzó hozzávalók bekerültek a listába");
}


// ==========================================
// FŐOLDAL BEÁLLÍTÁSA
// ==========================================

function setupHome() {
    const grid = document.querySelector("#homeRecipes");

    if (grid) {
        grid.innerHTML = recipes.slice(0, 6).map(card).join("");
    }
}


// ==========================================
// BEJELENTKEZÉS / REGISZTRÁCIÓ
// ==========================================

function setupAuth() {
    const form = document.querySelector("#authForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const email = document.querySelector("#email").value;

        localStorage.setItem("mf_user", email);

        toast("Sikeres művelet!");

        setTimeout(() => {
            location.href = "index.html";
        }, 700);
    });
}


// ==========================================
// OLDAL BETÖLTÉSE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Alapfunkciók inicializálása
    nav();
    setupHome();
    renderRecipes();
    renderInventory();
    renderShopping();
    loadRecipe();
    setupAuth();


    // Receptkeresés
    document.querySelector("#recipeSearch")?.addEventListener(
        "input",
        renderRecipes
    );


    // Kategóriaszűrők
    document.querySelectorAll(".filter").forEach(button => {
        button.addEventListener("click", () => {

            document.querySelectorAll(".filter").forEach(filter => {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            renderRecipes();
        });
    });


    // Sötét téma kapcsoló
    document.querySelector("#themeBtn")?.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        toast("Téma váltva");
    });

});