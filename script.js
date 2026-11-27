var currentPage = 0;
var currentPhoto = 0;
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
                "src": "tofu_lisek.jpg"
            },
            {
                "author": "Emer4ld",
                "src": "tofu_emer4ld.jpg"
            }
        ]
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
                "src": "peanutnoodles_ysac.jpg"
            }
        ]
    }
];

function onLoad() {
    recipes.forEach(recipe => {
        recipe.title = recipe.title.replace(/(?:\r\n|\r|\n)/g, "<br/>");
        recipe.ingredients = recipe.ingredients.replace(/(?:\r\n|\r|\n)/g, "<br/>");
        recipe.instructions = recipe.instructions.replace(/(?:\r\n|\r|\n)/g, "<br/>");
        recipe.notes = recipe.notes.replace(/(?:\r\n|\r|\n)/g, "<br/>");
    });
    fillBook(currentPage);
}

function fillBook(page) {
    currentPhoto = 0;
    document.getElementById("recipe_title").innerHTML = recipes[page].title;
    document.getElementById("ingredients").innerHTML = recipes[page].ingredients;
    document.getElementById("instructions").innerHTML = recipes[page].instructions;
    if(recipes[page].notes != "")
    {
        document.getElementById("notes_title").innerHTML = "Notatki";
        document.getElementById("notes").innerHTML = recipes[page].notes;
    }
    else
    {
        document.getElementById("notes_title").innerHTML = "";
        document.getElementById("notes").innerHTML = "";
    }
    document.getElementById("photo").src = recipes[page].photos[0].src;
    document.getElementById("img_author").innerHTML = "Zdjęcie od: " + recipes[page].photos[0].author
}

function flipPageForward() {
    currentPage++;
    if(currentPage>=recipes.length) currentPage = 0;
    fillBook(currentPage);
}

function flipPageBack() {
    currentPage--;
    if(currentPage<0) currentPage = recipes.length-1;
    fillBook(currentPage);
}

function scrollImgForward() {
    currentPhoto++;
    if(currentPhoto>=recipes[currentPage].photos.length) currentPhoto = 0;
    document.getElementById("photo").src = recipes[currentPage].photos[currentPhoto].src;
    document.getElementById("img_author").innerHTML = "Zdjęcie od: " + recipes[currentPage].photos[currentPhoto].author
}

function scrollImgBack() {
    currentPhoto--;
    if(currentPhoto<0) currentPhoto = recipes[currentPage].photos.length-1;
    document.getElementById("photo").src = recipes[currentPage].photos[currentPhoto].src;
    document.getElementById("img_author").innerHTML = "Zdjęcie od: " + recipes[currentPage].photos[currentPhoto].author
}