var currentPage = 0;
var currentPhoto = 0;
var loadedRecipes;
var recipes = [
    {
        "title": 'Tofu zmieniające życie',
        "ingredients": `2 kostki tofu naturalnego (2×180 g)
3 łyżki mąki ziemniaczanej

olej

3 łyżki sosu sojowego
3 łyżki syropu z agawy lub innego słodzika
1/4 – 1/3 szklanki wody
2 – 3 cm imbiru
1 – 2 ząbek czosnku
do podania: szczypiorek, czarny pieprz`,
        "instructions": `Tofu pokroić w kostkę, włożyć do woreczka, wsypać mąkę ziemniaczaną i potrząsać tak długo, aż równo obtoczy się w mące. Woreczka nie wyrzucać, wytrzepać i zostawić do obtaczania tofu w mące.
    Na dnie największej patelni jaką macie rozgrzać dużo oleju, tyle, żeby pokrywał całe dno. Spokojnie, tofu nie będzie tłuste.
    Na gorący olej delikatnie wyłożyć opanierowane kostki tofu i smażyć przez 3 – 4 minuty z jednej strony, do momentu, aż panierka będzie miała ciepły odcień i będzie krucha. Wtedy obrócić i smażyć tak samo z drugiej strony.
    W międzyczasie przygotować talerz wyłożony papierowym ręcznikiem oraz zrobić sos. Do szklanki dodać sos sojowy, syrop z agawy i wodę. Na drobnych oczkach tarki zetrzeć imbir, powinny uzbierać się około dwie łyżeczki, oraz czosnek. Dodać do składników w szklance i porządnie wymieszać.
    Nowa ulepszona wersja: Usmażone tofu odłożyć na chwilę na papierowy ręcznik. Do mniejszej patelni wlać sos i podgrzewać na największym ogniu do momentu, aż sos zacznie intensywnie bulgotać, a następnie dodać tofu. Cały czas mieszać, a kiedy tofu całe oblepi się sosem jest gotowe. Posypać szczypiorkiem i czarnym pieprzem, podawać z ryżem lub ulubionym azjatyckim makaronem. Wybitne następnego dnia w lunchboxie. Uwaga, podobno czasem znika przez noc z lodówki.`,
        "notes": `    Im mniej wody dodacie to sosu, tym bardziej tofu będzie chrupiące.
    Mąkę ziemniaczaną (skrobię) można ewentulanie zastąpić mąką kukurydzianą: da bardziej chrupiący, amerykański efekt. Lub mało popularną mąką z tapioki, która daje niemal identyczny efekt. Żadna inna mąka się nie sprawdzi w tym przepisie!
    Syrop z agawy, syrop klonowy, cukier trzcinowy, stewia, erytrol – każdy słodzik będzie dobry, byleby tofu miało odpowiednio ekscytujący, słodko–słony smak. Jeśli używacie płynnych słodzików dodajcie ich tyle co w przepisie, jeśli cukru to dajcie go trochę mniej.
    Jeśli nie lubicie myć naczyń, a macie dużo wolnego czasu to po usmażeniu tofu poczekajcie, aż olej wystygnie – uwaga, jest bardzo gorący, zajmie to kilkanaście minut! – i go wylejcie. Potem patelnie niedbale przetrzyjcie i możecie na niej przygotować drugą część potrawy.
    
    Przepis od - Jadłonomia`,
        "photos": [
            {
                "author": "Lisek",
                "src": "photos/tofu_lisek.jpg"
            },
            {
                "author": "Emer4ld",
                "src": "photos/tofu_emer4ld.jpg"
            },
            {
                "author": "Aika",
                "src": "photos/tofu_aika.jpg"
            },
            {
                "author": "Emer4ld",
                "src": "photos/tofu_emer4ld_2.jpg"
            }
        ],
        "tags": ["aika", "dinner"]
    },
    {
        "title": `Peanut Noodles`,
        "ingredients": `2 Tablespoons peanut butter (lets be real I used 3)
1 Teaspoon soy sauce 
½ Tablespoon rice vinegar 
½ teaspoon sesame oil (let's be real I used a full teaspoon like a badass)
½ teaspoon sugar (I made it once without the sugar and it was still good)
1 teaspoon of chili oil (let's be real that's exactly how much I used)
2 cloves or garlic chopped finely `,
        "instructions": `Wangjangle all of those things together 
Add 2 or 3 tablespoons of hot water which you can add now or later. I added it just after the noodles finished cooking so that the sauce would be hotter going in 

Boil 200 grams/7 ounces noodles. I used a bit less because I like my noodles drowning in sauce. That's also the reason I used more of all the other ingredients. 

Then combinate those things and then also eat them.`,
        "notes": `Przepis od - You Suck At Cooking`,
        "photos": [
            {
                "author": "You Suck At Cooking",
                "src": "photos/peanutnoodles_ysac.jpg"
            }
        ],
        "tags": ["emer4ld", "dinner"]
    },
    {
        "title": "Krzysiarzowa Bagietka",
        "ingredients": `Bagietka czosnkowa,
plastry chorizo
ser cheddar
sos sriracha
(wybrane ulubione sosy)`,
        "instructions": `w rowki w bagiecie umieszczasz chorizo i ser
i pakujesz do piekarnika az sie ser roztopi
i potem polewasz sosem`,
        "notes": `Przepis od - Krzysiarz`,
        "photos": [
            {
                "author": "Emer4ld",
                "src": "photos/krzysiarzowabagietka_emer4ld.jpg"
            }
        ],
        "tags": ["krzysiarz", "dinner"]
    },
    {
        "title": "Ciastka utrzymujące kształt",
        "ingredients": `4 cups flour 480g, sifted
▢ 1/3 cup corn starch 40g
▢ 3/4 tsp salt 4g
▢ 1 cup unsalted butter 227g
▢ 1 cup sugar 200g
▢ 2 eggs
▢ 1 tsp vanilla extract 5mL`,
        "instructions": `    Sift your the flour, corn starch and salt in a large bowl. Give it a whisk.
    In your standing mixer fitted with a paddle attachment, cream the butter and sugar together.
    Add the eggs while mixing. Scrape down sides of the bowl.
    Add 1 tsp vanilla extract.
    Pour in the flour mixture and mix until everything is well incorporated.
    Put the dough in a plastic bag, flatten it together, then chill it in the refrigerator so it firms up.
    Once the dough is chilled, place it on a rolling matt, sprinkle with flour and roll out with a rolling pin. Move the dough around so to prevent it from sticking.
    Use a circular cookie cutter to cut out your cookies. Take away extra scraps to re-roll for more cookies.
    Place them on a non-stick baking sheet and bake at 375F for 12 minutes.`,
        "notes": `I often use 1/2 cup of corn start for this recipe as if gives you LAZER sharp edges but recently reduced it to a 1/3 cup. This gives a slightly softer cookie  while still retaining almost all of the shape during baking. If you want a really soft cookie just add a 1/4 cup and you cookie dough will still be pretty manageable. 
        
        Przepis od - Preppy Kitchen`,
        "photos": [
            {
                "author": "Emer4ld",
                "src": "photos/sugarcookies_emer4ld.jpg"
            },
            {
                "author": "Emer4ld",
                "src": "photos/sugarcookies_emer4ld_2.jpg"
            }
        ],
        "tags": ["emer4ld", "dessert"]
    },
    {
        "title": `Chili`,
        "ingredients": `(na nie mam pojęcia ile porcji, dużo)
-olej
-cebula - cała
-papryka - cała
-koncentrat pomidorowy - 1 łyżeczka
-pomidory krojone - 800g / 2 puszki
-fasola - 800g / 2 puszki
-(opcjonalnie) czekolada - 1 lub 2 okienka
-przyprawy (sól, pieprz, papryka, czosnek, kmin, cokolwiek innego chcesz tam dać)`,
        "instructions": `-posmażyć na oleju cebulę i paprykę do pożądanego stopnia posmażenia
-dodać koncentrat pomidorowy, posmażyć chwilę dłużej uważając żeby się nie przypaliło
-dodać pomidory
-gotować jakiś czas
-dodać fasolę i (opcjonalnie) czekoladę
-przyprawić (prawdopodobnie dość dużo będzie trzeba, próbować co chwilę czy dobre)`,
        "notes": `-dla mnie pomidory są lepsze im dłużej są gotowane ale równocześnie nie chcę za długo gotować fasoli więc większość czasu gotowania spędzam między dodaniem tych dwóch
-zwyklę dodaję coś słodkiego jak ketchup albo sos słodki chili albo nawet cukier po prostu
-papryka może być albo ostra albo słodka`,
        "photos": [
            {
                "author": "Emer4ld",
                "src": "photos/chili_emer4ld.jpg"
            }
        ],
        "tags": ["emer4ld", "dinner"]
    },
    {
        "title": "Battery Acid Spaghetti",
        "ingredients": `-żelki paski kwaśne
        -energetyk`,
        "instructions": `-porwać paski żelków na cienkie nitki
        -zalać energetykiem`,
        "notes": "nie rób tego",
        "photos": [
            {
                "author": "Emer4ld",
                "src": "photos/batteryacidspaghetti_emer4ld.jpg"
            },
            {
                "author": "Krzysiarz",
                "src": "photos/batteryacidspaghetti_krzysiarz.jpg"
            }
        ],
        "tags": ["emer4ld", "dessert"]
    },
    {
        "title": "Strapatsada",
        "ingredients": `-olej
-czosnek - 1 lub 2 ząbki
-pomidor - 1 cały
-jajka - 2
-sól pieprz może jakieś inne przyprawy jeśli chcesz
`,
        "instructions": `-zetrzeć lub cienko pokroić czosnek oraz pomidor
-ubić jajka, doprawić
-na oleju podsmażyć chwilę czosnek
-dodać pomidor
-posmażyć do żądanego stopnia podsmażenia
-dodać jajka, gotować do gotowości`,
        "notes": `-zwykle jem na chlebie
Przepis od - KWOOWK`,
        "photos": [
            {
                "author": "KWOOWK",
                "src": "photos/strapatsada_kwoowk.png"
            }
        ],
        "tags": ["emer4ld", "breakfast"]
    }
];

function onLoad() {
    document.getElementById("tag_selector").value = "all";
    recipes.forEach(recipe => {
        recipe.title = recipe.title.replace(/(?:\r\n|\r|\n)/g, "<br/>");
        recipe.ingredients = recipe.ingredients.replace(/(?:\r\n|\r|\n)/g, "<br/>");
        recipe.instructions = recipe.instructions.replace(/(?:\r\n|\r|\n)/g, "<br/>");
        recipe.notes = recipe.notes.replace(/(?:\r\n|\r|\n)/g, "<br/>");
    });
    loadedRecipes = recipes;
    fillBook(currentPage);
}

function tagChange() {
    loadedRecipes = [];
    recipes.forEach(recipe => {
        loadedRecipes.push(recipe);
    });
    console.log(loadedRecipes);
    console.log(recipes);
    console.log(document.getElementById("tag_selector").value);
    if(document.getElementById("tag_selector").value!="all")
    {
        var i=0;
        while(i<loadedRecipes.length) {
            if(!loadedRecipes[i].tags.includes(document.getElementById("tag_selector").value)) {
                loadedRecipes.splice(i,1);
            } else {
                i++;
            }
        }
    }
    currentPage = 0;
    fillBook(currentPage);
}

function fillBook(page) {
    currentPhoto = 0;
    document.getElementById("recipe_title").innerHTML = loadedRecipes[page].title;
    document.getElementById("ingredients").innerHTML = loadedRecipes[page].ingredients;
    document.getElementById("instructions").innerHTML = loadedRecipes[page].instructions;
    if(loadedRecipes[page].notes != "")
    {
        document.getElementById("notes_title").innerHTML = "Notatki";
        document.getElementById("notes").innerHTML = loadedRecipes[page].notes;
    }
    else
    {
        document.getElementById("notes_title").innerHTML = "";
        document.getElementById("notes").innerHTML = "";
    }
    if (loadedRecipes[page].photos)
    {
        document.getElementById("photo_container").style.visibility = "visible";
        document.getElementById("photo").src = loadedRecipes[page].photos[0].src;
        document.getElementById("img_author").innerHTML = "Zdjęcie od: " + loadedRecipes[page].photos[0].author
        if (loadedRecipes[page].photos.length==1)
        {
            for(let element of document.getElementsByClassName("img_flip_arrow"))
            {
                element.style.visibility = "hidden";
            }
        }
        else
        {
            for(let element of document.getElementsByClassName("img_flip_arrow"))
            {
                element.style.visibility = "visible";
            }
        }
    }
    else
    {
        document.getElementById("photo_container").style.visibility = "hidden";
    }
}

function flipPageForward() {
    currentPage++;
    if(currentPage>=loadedRecipes.length) currentPage = 0;
    fillBook(currentPage);
}

function flipPageBack() {
    currentPage--;
    if(currentPage<0) currentPage = loadedRecipes.length-1;
    fillBook(currentPage);
}

function scrollImgForward() {
    currentPhoto++;
    if(currentPhoto>=loadedRecipes[currentPage].photos.length) currentPhoto = 0;
    document.getElementById("photo").src = loadedRecipes[currentPage].photos[currentPhoto].src;
    document.getElementById("img_author").innerHTML = "Zdjęcie od: " + loadedRecipes[currentPage].photos[currentPhoto].author
}

function scrollImgBack() {
    currentPhoto--;
    if(currentPhoto<0) currentPhoto = loadedRecipes[currentPage].photos.length-1;
    document.getElementById("photo").src = loadedRecipes[currentPage].photos[currentPhoto].src;
    document.getElementById("img_author").innerHTML = "Zdjęcie od: " + loadedRecipes[currentPage].photos[currentPhoto].author
}