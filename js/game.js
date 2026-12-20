

// ===================================
// LIKEALLFIRE - GAME SYSTEM
// ===================================

// Store information about the player
const player = {
    name: ""
};

// Find the game elements
const nameInput = document.getElementById("playerName");
const continueButton = document.getElementById("continueButton");
const storyContent = document.getElementById("storyContent");

// CHECK THAT ALL GAME BACKGROUNDS EXIST
[
    "forestBackground",
    "streamBackground",
    "honeyfallBackground",
    "treeBackground",
    "careersBackground",
    "catoBackground",
    "caveBackground",
    "starsBackground"
].forEach(id => {
    console.log(id, document.getElementById(id));
});

// Track the current scene
let currentScene = "reaping";

// Create the next button once, so all functions can access it
const nextButton = document.createElement("button");
nextButton.textContent = "CONTINUE";
nextButton.id = "nextButton";

function attachWeaponChoiceListeners() {

    const weaponButtons = storyContent.querySelectorAll(".weapon-button[data-weapon]");

    weaponButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            player.weapon = button.dataset.weapon;

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER TWO</p>
                <h1>YOUR CHOICE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You reach for the ${player.weapon.toLowerCase()}.

                    <br><br>

                    Haymitch watches you carefully.

                    <br><br>

                    "Well," he mutters. "Let's hope you know
                    what you're doing."

                    <br><br>

                    The weapon feels surprisingly natural in
                    your hands. For the first time since arriving
                    in the Capitol, you feel a little more prepared.

                    <br><br>

                    <strong>You have chosen: ${player.weapon.toUpperCase()}</strong>
                </p>
            `;

            nextButton.textContent = "CONTINUE TRAINING";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);

            saveGame();
        });
    });
}

// ===================================
// SAVE GAME PROGRESS
// ===================================
function saveGame() {
    localStorage.setItem("likeAllFirePlayer", JSON.stringify(player));
    localStorage.setItem("likeAllFireScene", currentScene);
    localStorage.setItem("likeAllFireContent", storyContent.innerHTML);
    localStorage.setItem("likeAllFireButtonText", nextButton.textContent);
    localStorage.setItem("likeAllFireButtonDisplay", nextButton.style.display);

    const backgrounds = {};

    document.querySelectorAll('[id$="Background"]').forEach(background => {
        backgrounds[background.id] = background.style.opacity;
    });

    localStorage.setItem("likeAllFireBackgrounds", JSON.stringify(backgrounds));
}


// ===================================
// RESTORE GAME PROGRESS
// ===================================


function loadGame() {
    const savedPlayer = localStorage.getItem("likeAllFirePlayer");
    const savedScene = localStorage.getItem("likeAllFireScene");
    const savedContent = localStorage.getItem("likeAllFireContent");

    if (!savedPlayer || !savedScene || savedContent === null) {
        return false;
    }

    Object.assign(player, JSON.parse(savedPlayer));
    currentScene = savedScene;

    // Restore the story text
    storyContent.innerHTML = savedContent;

    // Find an existing saved button, if one exists
    const existingButton = storyContent.querySelector("#nextButton");

    if (existingButton) {
        existingButton.remove();
    }

    // Restore the existing game button exactly once
    nextButton.textContent =
        localStorage.getItem("likeAllFireButtonText") || "CONTINUE";

    nextButton.style.display =
        localStorage.getItem("likeAllFireButtonDisplay") || "block";

    storyContent.appendChild(nextButton);
    attachWeaponChoiceListeners();
    // Restore backgrounds
    const savedBackgrounds = JSON.parse(
        localStorage.getItem("likeAllFireBackgrounds") || "{}"
    );

    Object.keys(savedBackgrounds).forEach(id => {
        const background = document.getElementById(id);

        if (background) {
            background.style.opacity = savedBackgrounds[id];
        }
    });

    nameInput.style.display = "none";
    continueButton.style.display = "none";

    const namePrompt = document.getElementById("namePrompt");

    if (namePrompt) {
        namePrompt.style.display = "none";
    }

    return true;
}


// ===================================
// RESTART GAME
// ===================================

function restartGame() {
    localStorage.removeItem("likeAllFirePlayer");
    localStorage.removeItem("likeAllFireScene");
    localStorage.removeItem("likeAllFireContent");
    localStorage.removeItem("likeAllFireButtonText");
    localStorage.removeItem("likeAllFireButtonDisplay");
    localStorage.removeItem("likeAllFireBackgrounds");

    location.reload();
}


// ===================================
// OPENING SCREEN
// ===================================

continueButton.addEventListener("click", function () {

    const enteredName = nameInput.value.trim();

    if (enteredName === "") {
        alert("Please enter your name before continuing.");
        return;
    }

    player.name = enteredName;
    currentScene = "reaping";

    storyContent.innerHTML = `
        <p class="story-prompt">
            Welcome, ${player.name}.
        </p>

        <p class="story-text">
            The square falls silent as the Capitol escort steps onto the stage.
            <br><br>
            Hundreds of faces stare ahead. Some look frightened.
            Others have already accepted their fate.
            <br><br>
            You stand among the other young people of District 4,
            the cold coastal wind tugging at your clothes.
            <br><br>
        </p>
    `;

    nameInput.style.display = "none";
    continueButton.style.display = "none";
    document.getElementById("namePrompt").style.display = "none";

    storyContent.appendChild(nextButton);

});

    // One listener controls all future story transitions
    nextButton.addEventListener("click", function () {

        

        // SCENE 1: THE TRAIN
        if (currentScene === "reaping") {

            currentScene = "train";

            storyContent.innerHTML = `
                <p class="story-prompt">
                    THE JOURNEY TO THE CAPITOL
                </p>

                <p class="story-text">
                    The Reaping passes in a blur. A cold sweat and a
                    sickening feeling of doom in your gut engulfs you.
                    <br><br>
                    One moment, you're standing beneath the grey skies
                    of District 4. The next, you're being escorted
                    towards the train that will carry you hundreds
                    of miles from everything you've ever known.
                    <br><br>
                    The doors close instantly behind you with a
                    heavy mechanical thud.
                    <br><br>
                    Inside, everything is indescribably luxurious.
                    Polished marble floors, soft velvet interiors
                    and more food than you've seen in months.
                    Yet none of it makes you feel any less like a prisoner.
                    <br><br>
                    Through the window, the coastline slowly disappears.
                    You don't dare let anyone see the lone tear
                    roll down your cheek.
                    <br><br>
                    You settle into the sofa as the Capitol's official
                    broadcast begins playing on the television.
                    <br><br>
                    The reapings from the other districts are being shown.
                </p>
            `;

            nextButton.textContent = "WATCH THE BROADCAST";
        }

        // SCENE 2: DISTRICT 3 BROADCAST
        else if (currentScene === "train") {

            currentScene = "district3";

            storyContent.innerHTML = `
                <p class="story-prompt">
                    DISTRICT 3 — REAPING BROADCAST
                </p>

                <p class="story-text">
                    The broadcast cuts to District 3.
                    <br><br>
                    Rows of young people stand in the central square,
                    their faces pale and drained beneath the harsh
                    afternoon light.
                    <br><br>
                    The camera sweeps across the crowd as the Capitol
                    escort approaches the glass bowl.
                    <br><br>
                    Then, for a fleeting moment, the camera catches
                    a girl standing towards the back.
                    <br><br>
                    Your breath catches.
                    <br><br>
                    Eve.
                    <br><br>
                    She's standing beside another girl, whose trembling
                    hands are clasped tightly in front of her.
                    Eve looks composed, brave, almost expressionless.
                    <br><br>
                    A name is drawn.
                    <br><br>
                    The trembling girl beside her.
                    <br><br>
                    Her face drains of colour as the crowd parts
                    around her. Peacekeepers begin escorting her
                    towards the stage.
                    <br><br>
                    Eve remains where she is. You catch a small,
                    hidden shiver shoot through her body.
                    <br><br>
                    The broadcast cuts away to the next district.
                    <br><br>
                    Nobody in the carriage seems to notice
                    anything unusual.
                    <br><br>
                    But you haven't heard a word they've said since.
                </p>
            `;

            nextButton.textContent = "A FAMILIAR MEMORY";
        }

        // SCENE 3: THE INTERNSHIP MEMORY
        else if (currentScene === "district3") {

            currentScene = "memory";

            storyContent.innerHTML = `
                <p class="story-prompt">
                    THREE MONTHS EARLIER — DISTRICT 4
                </p>

                <p class="story-text">
                    You remember the first time you met Eve.
                    <br><br>
                    Three weeks. That was all the time the Capitol
                    had given a group of District 3's brightest
                    tech students to help modernise the
                    fishing fleet's radar systems.
                    <br><br>
                    Your father had been assigned one of the brightest
                    (and most attractive) apprentices.
                    <br><br>
                    Eve.
                    <br><br>
                    She was clever, stubborn and far too confident
                    for someone who had never spent a proper morning
                    out at sea.
                    <br><br>
                    You were supposed to help her understand your
                    father's boat, its equipment and the unpredictable
                    waters of District 4.
                    <br><br>
                    At first, you argued about everything.
                    She insisted the radar could be improved.
                    You insisted she had no idea what she was talking
                    about.
                    <br><br>
                    Somewhere between the early mornings, the saltwater
                    and the long afternoons working side by side,
                    the arguments became laughter.
                    <br><br>
                    Then came the little things.
                    The way she always stayed late to help secure
                    the boat in the evening.
                    The way you caught her looking at you when she
                    thought you weren't paying attention.
                    The flirty winks and her impressive ability
                    to always wind you up.
                    The way three weeks suddenly seemed impossibly short.
                    <br><br>
                    Neither of you ever said it aloud.
                    Not until the last evening.
                </p>
            `;

            nextButton.textContent = "THE LAST EVENING";
        }

        
       
        // SCENE 4 — THE LAST EVENING
        else if (currentScene === "memory") {

            currentScene = "lastEvening";

            storyContent.innerHTML = `
                <p class="chapter-label">THE LAST EVENING — DISTRICT 4</p>

                <div class="gold-divider"></div>

                <p class="story-text">
                    The rain begins just as the sun disappears beneath the horizon.

                    You are standing aboard your father's boat, watching the water roll against the harbour wall. The familiar smell of salt and damp wood fills the air.

                    <br><br>

                    Behind you, the radar equipment hums quietly.

                    Tomorrow, Eve will return to District 3.

                    Three weeks. That was all the time you were supposed to have together. Three weeks of arguments over faulty equipment, stolen moments between shifts, and conversations that somehow always lasted longer than either of you intended.

                    <br><br>

                    You hear footsteps behind you.

                    "You're going to catch a cold out here. Again." Eve chuckles.

                    You turn to find her leaning in the doorway, tattooed forearms folded across her chest. Her hair lightly waved from the salt water and rain. She has that familiar smirk on her face — the one that usually means she's about to say something designed to annoy you.

                    <br><br>

                    You roll your eyes. "You sound like my father."

                    <br><br>

                    "And am I wrong?"

                    <br><br>

                    You laugh, but it fades quickly. Neither of you mentions tomorrow.

                    Eve steps closer, looking out towards the dark water. After a long, but comfortable silence, you hear Eve, no louder than a whisper.

                    "I don't want to go."

                    For once, she doesn't try to hide what she's feeling behind a clever remark.

                    <br><br>

                    You look at her, wishing you could find something to say that might make the situation different. But District 3 is waiting for her. Your life is here. And neither of you has any say in where you are allowed to belong.

                    You drop your hand down by your side, heart thumping in your ears when your fingers graze hers. Neither of you dare to look anywhere but forward.

                    <br><br>

                    Her fingers slip between yours as the rain grows heavier, drumming against the deck and running down the bridge of your nose.

                    <br><br>

                    "I'll write," she whispers.

                    <br><br>

                    "You'd better."

                    <br><br>

                    "And you'll write back?"

                    <br><br>

                    "Every time."

                    <br><br>

                    She turns towards you. For a moment, neither of you moves. Then she reaches up, brushing a drop of rain from your cheek.

                    You stand frozen, heart racing as you feel her hand tuck a strand of wet hair behind your ear.

                    <br><br>

                    The kiss is gentle at first, almost hesitant. There's a brief pause, before you crash your lips back against hers, needing it more than you need your next breath.

                    You pull her closer, knowing that when you let go, the evening will be over and tomorrow will come.

                    <br><br>

                    The rain falls around you, hiding the tears neither of you wants the other to see.

                    When you finally separate, Eve rests her forehead against yours.

                    <br><br>

                    "Whatever happens," she whispers, "don't forget me."

                    You hold her hand a little tighter.

                    As if you ever could.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
        }

        // SCENE 5 — ARRIVAL AT THE CAPITOL
        else if (currentScene === "lastEvening") {
            currentScene = "capitol";

            // Switch from District 4 rain to the Capitol image
document.getElementById("gameBackground").style.opacity = "0";
document.getElementById("capitolBackground").style.opacity = "1";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER TWO</p>
                <h1>THE CAPITOL</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The train begins to slow.

                    <br><br>

                    After what feels like an eternity, the coastline eventually transforms
                    into hills. The world outside your window transforms into
                    something you barely recognise.

                    <br><br>

                    Towering buildings rise above the horizon, their glass walls
                    illuminating the afternoon sun. Giant screens flash images of the
                    Capitol's most extravagant citizens. Crowds gather along the
                    railway, cheering as the tribute train approaches.

                    <br><br>

                    The Capitol.

                    <br><br>

                    You have seen it on television countless times. But nothing could
                    have prepared you for seeing it with your own eyes.

                    <br><br>

                    The train glides into an enormous station. Music erupts from
                    hidden speakers. Hundreds of people wave and cheer and cameras
                    flash from every direction.

                    <br><br>

                    You catch sight of the other tributes stepping onto the platform.
                    Some look terrified. Others seem almost excited.

                    <br><br>

                    You pull your jacket tighter around yourself.

                    Somewhere beyond the crowds, your new life is waiting.
                </p>
            `;

            nextButton.textContent = "STEP INTO THE CAPITOL";
        }


        // SCENE 6 — MEETING HAYMITCH
        else if (currentScene === "capitol") {

            currentScene = "haymitch";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER TWO</p>
                <h1>YOUR MENTOR</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The noise of the crowd englufs you as you make your way through
                    the station.

                    <br><br>

                    An armed peacekeeper leads you away from the other tributes and
                    into a private carriage. Its vibrant walls and golden
                    detailing feel almost offensively lavish.

                    <br><br>

                    A man is waiting inside.

                    <br><br>

                    He is slouched in an armchair, one hand wrapped around
                    a whiskey glass. His expression suggests that he would rather
                    be absolutely anywhere else.

                    <br><br>

                    He looks you up and down.

                    <br><br>

                    "District Four," he says. "Career district. Fish,
                    traps, and an unhealthy amount of confidence."

                    <br><br>

                    He takes another drink.

                    <br><br>

                    "Haymitch Abernathy. Unfortunately for both of us,
                    I'm your mentor."

                    <br><br>

                    You stare at him blankly, unsure what to say.

                    <br><br>

                    "Listen," he continues, leaning forward.
                    "The Capitol loves a good story. They love a pretty
                    face, a tragic past, and someone who knows how to
                    make an audience care."

                    <br><br>

                    His expression becomes more serious.

                    <br><br>

                    "But once those arena doors open, none of that
                    matters unless you know how to survive."

                    <br><br>

                    He gestures towards the lift.

                    "Come on. Let's see what you're capable of."
                </p>
            `;

            nextButton.textContent = "BEGIN TRAINING";
        }


        // SCENE 7 — WEAPON SELECTION
        else if (currentScene === "haymitch") {

            currentScene = "weaponChoice";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER TWO</p>
                <h1>THE TRAINING CENTRE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The lift doors slide open.

                    <br><br>

                    Beyond them lies an enormous training centre.
                    Weapons line the walls. Targets stand at the far end
                    of the room, while tributes from every district
                    practise under the watchful eyes of the peacekeepers.

                    <br><br>

                    Haymitch gestures towards the weapons.

                    "Choose something you know how to use. Or something
                    you think you can learn quickly."

                    <br><br>

                    You look across the collection. Four weapons catch
                    your attention.

                    <br><br>

                    <strong>What will you choose?</strong>
                </p>

                <div class="weapon-options">
                    <button class="weapon-button" data-weapon="Trident">
                        TRIDENT
                        <span>Master the weapon of the sea.</span>
                    </button>

                    <button class="weapon-button" data-weapon="Bow">
                        BOW
                        <span>Strike with precision from a distance.</span>
                    </button>

                    <button class="weapon-button" data-weapon="Axe">
                        AXE
                        <span>Use strength and devastating force.</span>
                    </button>

                    <button class="weapon-button" data-weapon="Knife">
                        KNIFE
                        <span>Rely on speed and close combat.</span>
                    </button>
                </div>
            `;

            nextButton.style.display = "none";

            // Save the weapon selected by the player
            attachWeaponChoiceListeners();
           
        }


        // SCENE 8 — TRAINING WITH FINNICK
        else if (currentScene === "weaponChoice") {

            currentScene = "finnick";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER TWO</p>
                <h1>THE FISHER'S SON</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The training centre is alive with activity.

                    <br><br>

                    Across the room, tributes practise with swords,
                    spears and bows. The sound of metal striking metal
                    echoes through the enormous hall.

                    <br><br>

                    You're examining your chosen weapon when a familiar
                    voice interrupts you.

                    <br><br>

                    "Not a bad choice."

                    <br><br>

                    You turn to find a young man leaning casually
                    against the training station.

                    <br><br>

                    Finnick Odair.

                    <br><br>

                    His reputation precedes him. Another District Four
                    victor. Charming, confident, and almost annoyingly
                    handsome.

                    <br><br>

                    He glances at your weapon.

                    "Haymitch finally letting you have some fun?"

                    <br><br>

                    Before you can answer, he picks up a training
                    weapon of his own.

                    "Come on. Show me what you've got."

                    <br><br>

                    He gives you a playful grin.

                    "Don't worry. I'll try not to embarrass you."
                </p>
            `;

            nextButton.textContent = "ACCEPT THE CHALLENGE";
        }


        // SCENE 9 — FINNICK'S TRAINING CHALLENGE
        else if (currentScene === "finnick") {

            currentScene = "trainingResult";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER TWO</p>
                <h1>PROVE YOURSELF</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    Finnick steps back and gestures towards the training
                    area.

                    <br><br>

                    "Let's see what you've got District Four."

                    <br><br>

                    You take your position and steady your grip on your
                    ${player.weapon.toLowerCase()}. You release your nerves in one shaky breath, knowing there are eyes everywhere.

                    <br><br>

                    ${player.weapon === "Trident"
                        ? `You move with the confidence of someone who has
                        spent years around the sea. The trident feels
                        natural in your hands. You strike the target
                        cleanly, sending it spinning backwards.`
                        : player.weapon === "Bow"
                        ? `You draw the bowstring carefully, steady your
                        breathing and release. The arrow lands close
                        to the centre of the target.`
                        : player.weapon === "Axe"
                        ? `You grip the axe firmly and bring it down
                        with force. The blade strikes the training
                        target with a heavy thud.`
                        : `You move quickly between the targets,
                        demonstrating speed and precision. Your knife
                        strikes exactly where you intended.`}

                    <br><br>

                    For a moment, Finnick says nothing, expressionless.

                    <br><br>

                    Then he smiles.

                    "Well. Perhaps you're not going to be completely
                    hopeless after all."

                    <br><br>

                    He lowers his training weapon.

                    "Remember something. The strongest tribute isn't
                    always the one who wins. Sometimes it's the one
                    nobody sees coming."

                    <br><br>

                    Across the training centre, you notice several
                    tributes watching you.

                    <br><br>

                    Word is beginning to spread. Like fire.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
        }


        // SCENE 10 — MEETING PEETA
        else if (currentScene === "trainingResult") {

            currentScene = "peeta";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER TWO</p>
                <h1>AN UNEXPECTED ALLY?</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The training session begins to wind down.

                    <br><br>

                    As you collect yourself, you notice a boy
                    standing off to your left. He has been
                    watching the training stations.

                    <br><br>

                    "You did well back there."

                    <br><br>

                    You turn. Peeta Mellark stands at a safe distance,
                    offering a small, genuine smile.

                    <br><br>

                    "Finnick doesn't usually give compliments
                    that easily."

                    <br><br>

                    He glances around the training centre before
                    lowering his voice.

                    <br><br>

                    "This place is full of people pretending
                    they're not frightened. I think most of us
                    are just trying to work out who we can trust."

                    <br><br>

                    He looks back at you.

                    "A friend of mine likes to remind me of who the real enemy is in all this.
                    What do you think? Are we all just
                    rabid kids fighting against each other for our lives, or are you
                    open to some alliance, four?"
                </p>

                <p class="story-prompt">
                    How do you respond?
                </p>

                <div class="weapon-options">
                    <button class="weapon-button" id="trustPeeta">
                        OFFER YOUR TRUST
                        <span>Perhaps surviving together is possible.</span>
                    </button>

                    <button class="weapon-button" id="distrustPeeta">
                        KEEP YOUR DISTANCE
                        <span>Trust is dangerous in the Games.</span>
                    </button>
                </div>
            `;

            nextButton.style.display = "none";

            document.getElementById("trustPeeta").addEventListener("click", function() {

                player.trust = (player.trust || 0) + 1;
                player.peetaTrust = true;

                showPeetaResponse("trust");
            });

            document.getElementById("distrustPeeta").addEventListener("click", function() {

                player.peetaTrust = false;

                showPeetaResponse("distance");
            });

            function showPeetaResponse(choice) {

                if (choice === "trust") {

                    storyContent.innerHTML = `
                        <p class="chapter-label">CHAPTER TWO</p>
                        <h1>A SMALL ALLIANCE</h1>
                        <div class="gold-divider"></div>

                        <p class="story-text">
                            You consider his words before answering.

                            <br><br>

                            "Well, I suppose a bit of trust might come in handy."

                            <br><br>

                            Peeta seems relieved.

                            <br><br>

                            "I'm glad you think so."

                            <br><br>

                            He offers his hand, and you shake it.

                            <br><br>

                            It isn't much. Just a small promise
                            between two tributes in an environment run on fear and violence.

                            <br><br>

                            Perhaps that's where something
                            important begins.
                        </p>
                    `;

                } else {

                    storyContent.innerHTML = `
                        <p class="chapter-label">CHAPTER TWO</p>
                        <h1>CAUTIOUS DISTANCE</h1>
                        <div class="gold-divider"></div>

                        <p class="story-text">
                            You study him carefully.

                            <br><br>

                            "I think trusting people in here
                            is a good way to get yourself killed."

                            <br><br>

                            Peeta nods slowly.

                            <br><br>

                            "Fair enough. I suppose I can't
                            blame you for that."

                            <br><br>

                            He gives you a polite smile before
                            walking away.

                            <br><br>

                            You watch him disappear into the crowd.
                            Perhaps keeping your distance is safer.
                        </p>
                    `;
                }

                nextButton.textContent = "CONTINUE";
                nextButton.style.display = "block";
                storyContent.appendChild(nextButton);
                attachWeaponChoiceListeners();
            }
        }



        // SCENE 11 — CINNA'S PREPARATION ROOM
        else if (currentScene === "peeta") {

            currentScene = "cinna";

            // Switch to Cinna's preparation room
            document.getElementById("capitolBackground").style.opacity = "0";
            document.getElementById("cinnaBackground").style.opacity = "1";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER THREE</p>
                <h1>THE GIRL FROM THE SEA</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The following morning, the Capitol awakens
                    beneath a thousand flashing screens.

                    <br><br>

                    Today, the tributes will be presented to the
                    entire nation.

                    <br><br>

                    An attendant leads you into a private preparation
                    room. Inside, a man stands examining a collection
                    of sketches and fabric samples.

                    <br><br>

                    He looks up as you enter.

                    <br><br>

                    "You must be ${player.name}. I'm Cinna."

                    <br><br>

                    Unlike most people you've encountered in the
                    Capitol, he doesn't look at you as though
                    you're an object on display.

                    <br><br>

                    He studies you thoughtfully.

                    "District Four. The sea. The fishing villages.
                    There's something powerful in that."

                    <br><br>

                    He gestures towards a covered clothing rail.

                    "I don't want to dress you as another tribute.
                    I want the Capitol to remember you."

                    <br><br>

                    He pulls back the covering.

                    <br><br>

                    The outfit beneath catches the light like
                    sunlight moving across deep water. Its details
                    shimmer in shades of ocean blue and antique gold.

                    <br><br>

                    "What do you think?" he asks.

                    <br><br>

                    For the first time since arriving, you feel
                    as though someone is trying to help you
                    rather than prepare you for your death.
                </p>
            `;

            nextButton.textContent = "PREPARE FOR THE INTERVIEW";
        }


       
        // SCENE 12 — WAITING BACKSTAGE
        else if (currentScene === "cinna") {

            currentScene = "interview";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER THREE</p>
                <h1>THE CAPITOL'S FAVOURITE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The preparations pass in a blur of movement.

                    <br><br>

                    Cinna adjusts the final details of your outfit,
                    stepping back to examine his work.

                    <br><br>

                    "Remember," he says quietly. "They may be
                    watching you, but that doesn't mean they
                    know you."

                    <br><br>

                    Before you can respond, an attendant appears
                    at the doorway.

                    "Five minutes, ${player.name}."

                    <br><br>

                    Your stomach tightens.
                </p>
            `;

            nextButton.style.display = "block";
            nextButton.textContent = "CONTINUE";
        }

        // SCENE 13 — THE INTERVIEW STAGE
        else if (currentScene === "interview") {

            currentScene = "interviewStage";

            document.getElementById("cinnaBackground").style.opacity = "0";
            document.getElementById("interviewBackground").style.opacity = "1";

            storyContent.innerHTML = `
                <p class="story-text">
                    Moments later, you stand behind the stage
                    curtains. Beyond them, the Capitol audience
                    roars with excitement.

                    <br><br>

                    One by one, the tributes are introduced.

                    <br><br>

                    Then you hear it.

                    <br><br>

                    "And now, representing District Four...
                    ${player.name}!"

                    <br><br>

                    The curtains open.

                    <br><br>

                    Blinding lights. Applause. Thousands of
                    unfamiliar faces.

                    <br><br>

                    Caesar Flickerman rises from his chair,
                    his brilliant smile fixed upon you.

                    "Well, aren't you a sight! Come and sit
                    with me, darling."

                    <br><br>

                    You take your seat.

                    <br><br>

                    "Tell me," Caesar begins, leaning forward.
                    "What is life like for you back in District Four?
                    Do you  enjoy coming from a fishing family?"

                    <br><br>

                    You realise that every word you say tonight
                    will be broadcast across Panem.
                </p>
            `;

            nextButton.style.display = "block";
            nextButton.textContent = "ANSWER CAESAR";
        }

        // SCENE 14 — CAESAR'S QUESTION
        else if (currentScene === "interviewStage") {

            currentScene = "interviewChoices";

                        // Temporarily remove the Next button
            nextButton.remove();

            storyContent.insertAdjacentHTML("beforeend", `
                <div class="choice-container">
                    <button class="choice-button" id="honestAnswer">
                        "Yes. My family has raised me by the sea."
                    </button>

                    <button class="choice-button" id="guardedAnswer">
                        "I suppose it's much like what any other tribute would answer. It's home."
                    </button>

                    <button class="choice-button" id="playfulAnswer">
                        "Only when the fish agree to cooperate."
                    </button>
                </div>
            `);

            nextButton.style.display = "none";

            document.getElementById("honestAnswer").addEventListener("click", () => {
                player.interviewStyle = "honest";

                storyContent.insertAdjacentHTML("beforeend", `
                    <p class="story-text">
                        Caesar's expression softens.

                        <br><br>

                        "A family of fishermen! How wonderful.
                        You must be a thousand stories about that."

                        <br><br>

                        You smile, thinking of home. The salt in
                        the air, the familiar sound of the waves,
                        your friends and family.

                        <br><br>

                        For a moment, home has never felt so far away.
                    </p>
                `);

                document.querySelector(".choice-container").remove();
                currentScene = "interviewResponse";
                storyContent.appendChild(nextButton);
                nextButton.style.display = "block";
                nextButton.textContent = "CONTINUE";
            });

            document.getElementById("guardedAnswer").addEventListener("click", () => {
                player.interviewStyle = "guarded";

                storyContent.insertAdjacentHTML("beforeend", `
                    <p class="story-text">
                        Caesar tilts his head, clearly hoping
                        for something more.

                        <br><br>

                        "Oh, don't be shy! I'm sure there's more
                        to District Four than that."

                        <br><br>

                        You offer him a polite smile, giving
                        nothing else away.

                        <br><br>

                        Some things belong to you. Not the Capitol.
                    </p>
                `);

                document.querySelector(".choice-container").remove();
                currentScene = "interviewResponse";
                storyContent.appendChild(nextButton);
                nextButton.style.display = "block";
                nextButton.textContent = "CONTINUE";
            });

            document.getElementById("playfulAnswer").addEventListener("click", () => {
                player.interviewStyle = "playful";

                storyContent.insertAdjacentHTML("beforeend", `
                    <p class="story-text">
                        Caesar bursts into laughter.

                        <br><br>

                        "Oh, I like you! A sense of humour.
                        How refreshing!"

                        <br><br>

                        The audience laughs along with him.
                        You catch a few approving smiles in
                        the front rows. You try to hide the cold sweat
                        accompanying your nerves.

                        <br><br>

                        Perhaps, if you keep this up, winning them over won't be
                        quite as difficult as you imagined.
                    </p>
                `);

                document.querySelector(".choice-container").remove();
                currentScene = "interviewResponse";
                storyContent.appendChild(nextButton);
                nextButton.style.display = "block";
                nextButton.textContent = "CONTINUE";
            });
        }

                // SCENE 15 — AFTER THE INTERVIEW
        else if (currentScene === "interviewResponse") {

            currentScene = "secretMessage";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER THREE</p>
                <h1>AFTER THE APPLAUSE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The interview comes to an end beneath
                    a final wave of applause.

                    <br><br>

                    Caesar takes your hand and gives it
                    a theatrical squeeze.

                    "A pleasure, darling. The Capitol
                    adores a girl with a little mystery."

                    <br><br>

                    You smile for the cameras, but your
                    thoughts have already drifted elsewhere.

                    <br><br>

                    Somewhere beyond these glittering walls,
                    Eve is waiting.

                   
                </p>
            `;

            nextButton.style.display = "block";
            nextButton.textContent = "CONTINUE";
        }


        
        // SCENE 15 — AFTER THE INTERVIEW
        else if (currentScene === "interviewResponse") {

            currentScene = "secretMessage";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER THREE</p>
                <h1>AFTER THE APPLAUSE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The interview comes to an end beneath
                    a final wave of applause.

                    <br><br>

                    Caesar takes your hand and gives it
                    a theatrical squeeze.

                    "A pleasure, darling. The Capitol
                    adores a girl with a little mystery."

                    <br><br>

                    You smile for the cameras, but your
                    thoughts have already drifted elsewhere.

                    <br><br>

                    Somewhere beyond these glittering walls,
                    Your father is watching. Eve is watching.

                  
                </p>
            `;

            nextButton.style.display = "block";
            nextButton.textContent = "CONTINUE";
        }

        
        // SCENE 16 — THE NIGHT BEFORE
        else if (currentScene === "secretMessage") {

            currentScene = "arenaOutfit";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER FOUR</p>
                <h1>THE NIGHT BEFORE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    Eventually, the evening draws to a close.

                    <br><br>

                    You are escorted back to your quarters,
                    where the Capitol has prepared everything
                    for your final night before the Games.

                    <br><br>

                    Sleep does not come easily.

                    <br><br>

                    You lie awake for hours, staring at the
                    unfamiliar ceiling. Tomorrow, you will
                    enter the arena. Tomorrow, everything
                    changes.

                    <br><br>

                    Eventually, exhaustion takes over.

                    <br><br>

                    Morning arrives far too quickly.

                    <br><br>

                    A peacekeeper wakes you and begins the final
                    preparations. Your arena outfit is laid
                    out carefully, ready for the journey
                    to the launch room.

                    <br><br>

                    Every movement feels pre planned.
                    Every passing minute brings you closer to impending doom.

                    <br><br>

                    Just before you are due to leave,
                    Cinna appears at the doorway.

                    "There's something I want you to see
                    before you go."
                </p>
            `;

            nextButton.style.display = "block";
            nextButton.textContent = "SEE WHAT CINNA HAS TO SHOW YOU";
        }

        // SCENE 17 — A MESSAGE FROM HOME
        else if (currentScene === "arenaOutfit") {

            currentScene = "arenaMessage";
            // Switch to the launch room background
            document.getElementById("gameBackground").style.opacity = "0";
            document.getElementById("capitolBackground").style.opacity = "0";
            document.getElementById("cinnaBackground").style.opacity = "0";
            document.getElementById("interviewBackground").style.opacity = "0";
            document.getElementById("launchroomBackground").style.opacity = "1";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER FOUR</p>
                <h1>LIKE ALL-FIRE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    Cinna waits until the attendants have
                    left before carefully turning back
                    the sleeve of your arena outfit.

                    <br><br>

                    "I had a little something added,"
                    he says quietly.

                    <br><br>

                    At first, you see nothing unusual.

                    <br><br>

                    Then Cinna gently turns your wrist
                    and draws your attention to the
                    bottom of the sleeve, just below
                    the cuff.

                    <br><br>

                    There, stitched delicately across
                    your wrist, a fine line of reflective
                    thread catches the light at just
                    the right angle.

                    <br><br>

                    The tiny inscription reads:

                    <br><br>

                    <p class="eve-inscription">I love you like All-Fire. ~E</p>

                    <br><br>

                    You stare blankly at the inscription for a moment.

                    <br><br>

                    Eve...?

                    <br><br>

                    Cinna explains that a trusted
                    Peacekeeper helped him get the message
                    through, away from the Capitol's
                    usual channels.

                    <br><br>

                    "I thought you should have something
                    of your own to take in there," he says.

                    <br><br>

                    Your fingers trace the tiny letters. You feel
                    fresh tears welling in your tired eyes.

                    <br><br>

                    You don't know how Eve managed it.
                    You don't know what risks were taken
                    to get those words to you.

                    <br><br>

                    But you know what they mean.

                    <br><br>

                    Whatever happens in that arena,
                    you won't be going in entirely alone.
                </p>
            `;

                        nextButton.style.display = "block";
            nextButton.textContent = "I'M READY";
        }

        
        // SCENE 18 — ENTERING THE ARENA
        else if (currentScene === "arenaMessage") {
            document.getElementById("cornucopiaBackground").style.opacity = "1";
            document.getElementById("launchroomBackground").style.opacity = "0";

            currentScene = "arenaEntry";

            storyContent.innerHTML = `
                <p class="chapter-label">CHAPTER FIVE</p>
                <h1>THE ARENA</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The floor beneath your feet begins to vibrate.

                    <br><br>

                    A mechanical voice announces that the
                    launch is beginning.

                    <br><br>

                    You step onto the circular metal platform.
                    The doors close around you, sealing you
                    inside the launch tube.

                    <br><br>

                    For a moment, everything is silent.

                    <br><br>

                    "Remember, do whatever it takes to survive.
                    Use the skills and insticts to your advantage, and 
                    do not step off the platform too early. 
                    You have got this. Best of luck, ${player.name}."

                    Then the platform begins to rise.

                    <br><br>

                    Your heart pounds in your ears as the light grows
                    brighter overhead.

                    <br><br>

                    You emerge into the open air. The fresh breeze snaps 
                    everything into reality in this very moment.
            

                    <br><br>

                    The arena stretches out before you:
                    vast lands surrounded by distant
                    mountains, dense woodlands as far as you can see
                     and a lake that shimmers under the blinding sun.

                    <br><br>

                    At the centre stands the Cornucopia,
                    surrounded by supplies.

                    <br><br>

                    You turn slowly, taking everything in.

                    The forest. The water. The other tributes.
                    

                    <br><br>

                    Everything has become real in this moment.
                    This truly is life or death.
                </p>
            `;

            nextButton.style.display = "block";
            nextButton.textContent = "TAKE YOUR POSITION";
        }

        // SCENE 19 — THE COUNTDOWN
        else if (currentScene === "arenaEntry") {

            currentScene = "arenaCountdown";

            storyContent.innerHTML = `
                <p class="chapter-label">THE HUNGER GAMES</p>
                <h1>THE COUNTDOWN</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You stand on your metal platform.

                    <br><br>

                    Around the Cornucopia, the other tributes
                    wait in anticipation.

                    <br><br>

                    Some lock their eyes on the Cornucopia.
                    Others watch one another.

                    <br><br>

                    You notice the weapons scattered between the
                    cornucopia and the tree line. They're not as strong
                    as the one's at the Cornucopia, but they might be enough to 
                    survive the first hour.

                    <br><br>

                    A voice begins the countdown.

                    <br><br>

                    TEN.

                    <br><br>

                    You steady your breathing.

                    <br><br>

                    NINE.

                    <br><br>

                    Your eyes move across your surroundings.

                    <br><br>

                    EIGHT.

                    <br><br>

                    You choose your direction.

                    <br><br>

                    THREE.

                    <br><br>

                    TWO.

                    <br><br>

                    ONE.
                </p>

                <p class="story-text">
                    **The Games have begun.**
                </p>
            `;

            nextButton.style.display = "block";
            nextButton.textContent = "RUN";
        }


        // SCENE 20 — THE FIRST ARENA DECISION
        else if (currentScene === "arenaCountdown") {

            currentScene = "arenaDecision";

            storyContent.innerHTML = `
                <p class="chapter-label">THE HUNGER GAMES</p>
                <h1>THE GAMES HAVE BEGUN</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The platform drops beneath your feet.

                    <br><br>

                    All around you, the arena erupts into chaos.
                    Tributes sprint towards the Cornucopia.
                    Others turn and run for the tree line.

                    <br><br>

                    You have only seconds to decide what to do.

                    <br><br>

                    <strong>What's your move?</strong>
                </p>

                <div class="weapon-options">

                    <button class="weapon-button" data-arena-choice="cornucopia">
                        RUSH THE CORNUCOPIA
                        <span>Take the risk. The best supplies are at the centre.</span>
                    </button>

                    <button class="weapon-button" data-arena-choice="weapon">
                        GRAB A NEARBY WEAPON
                        <span>Secure something useful before heading for safety.</span>
                    </button>

                    <button class="weapon-button" data-arena-choice="forest">
                        RUN FOR THE FOREST
                        <span>Avoid the immediate fighting and get away from the others.</span>
                    </button>

                </div>
            `;

            nextButton.style.display = "none";

            const arenaButtons = storyContent.querySelectorAll("[data-arena-choice]");

            arenaButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    player.arenaChoice = button.dataset.arenaChoice;
                    currentScene = "arenaOutcome";

                    
                    if (player.arenaChoice === "cornucopia") {

                        player.inventory = [
                            "Backpack",
                            player.weapon,
                            player.weapon,
                            "Rain jacket",
                            "Food",
                            "Empty water canister",

                        ];

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE BLOODBATH</p>
                            <h1>THE RISK PAYS OFF</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You launch yourself towards the Cornucopia.

                                <br><br>

                                The ground shakes beneath the feet of
                                the charging tributes. Cries and
                                shouting fill the air.

                                <br><br>

                                You reach the supplies and spot
                                a backpack lying beside a collection
                                of weapons.

                                <br><br>

                                You grab the backpack and quickly
                                secure two ${player.weapon.toLowerCase()}s.

                                <br><br>

                                Someone is closing in on you.
                                You have what you came for.
                                Now you need to get out.

                                <br><br>

                                <strong>YOU HAVE RECEIVED:</strong>
                                <br>
                                1 Backpack
                                <br>
                                2 ${player.weapon}s
                                <br>
                                
                            </p>
                        `;

                    } else if (player.arenaChoice === "weapon") {

                        player.inventory = [
                            "Small pouch",
                            "Knife",
                            "Waterproof jacket"
                        ];

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE FIRST MOVE</p>
                            <h1>A SMALL BUT USEFUL HAUL</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You move quickly towards the weapons
                                scattered between the Cornucopia
                                and the tree line.

                                <br><br>

                                You spot a small pouch lying
                                half-hidden beneath some supplies.
                                Beside it is a folded jacket.

                                <br><br>

                                You grab both and quickly move
                                away from the centre.

                                <br><br>

                                Inside the pouch, you discover
                                a single dagger. The jacket is
                                waterproof — something that could
                                prove useful in the arena.

                                <br><br>

                                You haven't taken much, but
                                every little advantage counts.

                                <br><br>

                                <strong>YOU HAVE RECEIVED:</strong>
                                <br>
                                1 Small pouch
                                <br>
                                1 Knife
                                <br>
                                1 Waterproof jacket
                            </p>
                        `;

                    } else {

                        player.inventory = [
                            "small pack",
                            "Knife",
                            "Rain jacket",

                        ];

                        storyContent.innerHTML = `
                            <p class="chapter-label">INTO THE WILDERNESS</p>
                            <h1>DISAPPEAR</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You turn away from the Cornucopia
                                and sprint towards the forest.

                                <br><br>

                                Behind you, the arena descends
                                into chaos. You hear shouting,
                                running footsteps and the clash
                                of metal.

                                <br><br>

                                You don't look back.

                                <br><br>

                                The trees swallow you as you
                                push deeper into the woods.

                                <br><br>

                                You have no idea
                                who might be following you.
                                But for now, you've escaped
                                the worst of the fighting.

                                <br><br>

                                When you finally feel youve run far 
                                enough, you slow under a tree to catch your
                                breath. You notice a small pack hanging from
                                a branch.

                                <br><br>

                                The pack contains a small dagger 
                                and a thin rain jacket.

                            </p>
                        `;
                    }


                    nextButton.textContent = "CONTINUE";
                    nextButton.style.display = "block";
                    storyContent.appendChild(nextButton);

                    saveGame();
                });
            });
        }

                // SCENE 21 — THE FIRST NIGHT
        else if (currentScene === "arenaOutcome") {

            currentScene = "firstNight";
            document.getElementById("cornucopiaBackground").style.opacity = "0";
document.getElementById("forestBackground").style.opacity = "1";


            storyContent.innerHTML = `
                <p class="chapter-label">THE HUNGER GAMES</p>
                <h1>THE FIRST NIGHT</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You finally slow down.

                    <br><br>

                    The sounds of the bloodbath have faded
                    behind you. Your lungs burn, your legs
                    ache, and your hands are still shaking.

                    <br><br>

                    You look around. The arena is enormous,
                    stretching into the distance beneath
                    the fading evening light.

                    <br><br>

                    You check what you've managed to bring
                    with you.

                    <br><br>

                    <strong>YOUR INVENTORY:</strong>
                    <br>
                    ${player.inventory.length ? player.inventory.join("<br>") : "No supplies"}

                    <br><br>

                    You need somewhere safe to spend the night.
                    
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }



        // SCENE 22 — CHOOSING A PLACE TO SLEEP
        else if (currentScene === "firstNight") {

            currentScene = "nightChoice";

            storyContent.innerHTML = `
                <p class="chapter-label">THE HUNGER GAMES</p>
                <h1>WHERE WILL YOU HIDE?</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    Darkness is beginning to fall.

                    <br><br>

                    You know you cannot keep wandering
                    through the arena all night. You need
                    somewhere to rest, but choosing the
                    wrong place could leave you exposed.

                    <br><br>

                    <strong>Where will you spend the night?</strong>
                </p>

                <div class="weapon-options">

                    <button class="weapon-button" data-night-choice="tree">
                        CLIMB A TREE
                        <span>Get above the ground and stay out of sight.</span>
                    </button>

                    <button class="weapon-button" data-night-choice="shelter">
                        FIND SHELTER
                        <span>Look for somewhere hidden among the rocks and trees.</span>
                    </button>

                    <button class="weapon-button" data-night-choice="move">
                        KEEP MOVING
                        <span>Put more distance between yourself and the others.</span>
                    </button>

                </div>
            `;

            nextButton.style.display = "none";

            const nightButtons = storyContent.querySelectorAll("[data-night-choice]");

            nightButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    player.nightChoice = button.dataset.nightChoice;
                    currentScene = "nightOutcome";

                    if (player.nightChoice === "tree") {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE FIRST NIGHT</p>
                            <h1>ABOVE THE GROUND</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You find a sturdy tree with thick
                                branches and begin to climb.

                                <br><br>

                                From above, you can see the
                                surrounding forest. The fading
                                sunlight makes it difficult to spot
                                anything moving below.

                                <br><br>

                                You settle onto a broad branch,
                                keeping your belongings close.

                                <br><br>

                                It won't be comfortable, but
                                at least nothing can approach
                                without you hearing it.
                            </p>
                        `;

                    } else if (player.nightChoice === "shelter") {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE FIRST NIGHT</p>
                            <h1>A PLACE TO HIDE</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You search until you find a narrow
                                gap in a cluster of rocks and tree roots, not quite a cave,
                                but enough to slip into.

                                <br><br>

                                It's cramped, but hidden from
                                anyone passing nearby.

                                <br><br>

                                You gather a few branches and
                                leaves to make the entrance
                                less obvious.

                                <br><br>

                                It isn't much of a shelter,
                                but it will have to do.
                            </p>
                        `;

                    } else {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE FIRST NIGHT</p>
                            <h1>NO TIME TO REST</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You decide that staying in one
                                place is too dangerous.

                                <br><br>

                                You keep moving through the
                                forest, following the darkest
                                patches of trees.

                                <br><br>

                                Every sound makes you stop.
                                Every shadow seems to move.

                                <br><br>

                                Your legs are growing heavy,
                                but you keep going until you
                                find a place where you can
                                finally feel far enough from danger.
                            </p>
                        `;
                    }

                    nextButton.textContent = "CONTINUE";
                    nextButton.style.display = "block";
                    storyContent.appendChild(nextButton);

                    saveGame();
                });
            });
        }



        // SCENE 23 — SOMETHING IN THE DARKNESS
        else if (currentScene === "nightOutcome") {

            currentScene = "nightEncounter";

            storyContent.innerHTML = `
                <p class="chapter-label">THE FIRST NIGHT</p>
                <h1>SOMETHING IN THE DARKNESS</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    Night settles over the arena.

                    <br><br>

                    You try to relax, listening to the
                    sounds of the forest around you. 
                    <br><br>

                    Your eyes just start to flutter closed
                    when you hear it.

                    <br><br>

                    A faint rustling.

                    <br><br>

                    You hold your breath.

                    <br><br>

                    Something is moving nearby.

                    <br><br>

                    ${
                        player.nightChoice === "tree"
                        ? "From your branch, you peek down through the leaves, careful not to lose balance. A faint figure is prowling between the trees below you."
                        : player.nightChoice === "shelter"
                        ? "You peer through a gap in your makeshift shelter. A figure is creeping slowly between the trees."
                        : "You stop immediately. Ahead of you, a figure moves between the trees, seemingly unaware of your presence."
                    }

                    <br><br>

                    You cannot tell who it is.

                    <br><br>

                    They stop.

                    <br><br>

                    For a moment, neither of you dares to move a muscle.

                    <br><br>

                    <strong>What do you do?</strong>
                </p>

                <div class="weapon-options">

                    <button class="weapon-button" data-encounter-choice="hide">
                        STAY HIDDEN
                        <span>Don't make a sound. Hope they move on.</span>
                    </button>

                    <button class="weapon-button" data-encounter-choice="watch">
                        WATCH THEM
                        <span>Try to work out who they are and what they're doing.</span>
                    </button>

                    <button class="weapon-button" data-encounter-choice="leave">
                        GET OUT OF THERE
                        <span>Move away before they discover you.</span>
                    </button>

                </div>
            `;

            nextButton.style.display = "none";

            const encounterButtons = storyContent.querySelectorAll("[data-encounter-choice]");

            encounterButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    player.encounterChoice = button.dataset.encounterChoice;
                    currentScene = "encounterOutcome";

                    if (player.encounterChoice === "hide") {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE FIRST NIGHT</p>
                            <h1>HOLD YOUR BREATH</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You stay completely still, not daring to look.

                                <br><br>

                                Your heart pounds as the
                                footsteps draw closer.

                                <br><br>

                                They are so close you can hear their shallow, laboured breaths.

                                <br><br>

                                You squeeze your eyes shut,
                                barely daring to breathe.

                                <br><br>

                                After what feels like an
                                eternity, the footsteps fade.

                                <br><br>

                                Whoever it was, they haven't
                                found you.

                                <br><br>

                                At least, not tonight.
                            </p>
                        `;

                    } else if (player.encounterChoice === "watch") {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE FIRST NIGHT</p>
                            <h1>A FAMILIAR FACE?</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You carefully follow the figure
                                with your eyes.

                                <br><br>

                                They move into a patch of
                                moonlight.

                                <br><br>

                                For a brief moment, you study them, 
                                paying attention to their height and build.

                                <br><br>

                                It's hard to tell, however they seem to be 
                                a little taller and stocky, probably an older male tribute.

                                <br><br>

                                They pause, looking around,
                                before disappearing into
                                the darkness.

                                <br><br>

                                You now know you're not alone
                                out here. And neither is anyone
                                else.
                            </p>
                        `;

                    } else {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE FIRST NIGHT</p>
                            <h1>VANISH INTO THE NIGHT</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                You move away as quietly as
                                you can.

                                <br><br>

                                Every branch and fallen leaf
                                threatens to give you away.

                                <br><br>

                                Behind you, the figure turns.

                                <br><br>

                                You feel their eyes scanning the area.

                                <br><br>

                                Then, taking your chance,
                                you slip between the trees, your back against
                                a thick tree trunk, disappearing into the darkness.

                                <br><br>

                                You don't move a muscle until
                                after you hear the footsteps receding.
                            </p>
                        `;
                    }

                    nextButton.textContent = "CONTINUE";
                    nextButton.style.display = "block";
                    storyContent.appendChild(nextButton);

                    saveGame();
                });
            });
        }

        
        // SCENE 24 — DAWN BREAKS
        else if (currentScene === "encounterOutcome") {

            currentScene = "dawn";

            storyContent.innerHTML = `
                <p class="chapter-label">THE SECOND DAY</p>
                <h1>DAWN BREAKS</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The first light of dawn slowly creeps
                    through the trees.

                    <br><br>

                    You have barely slept.

                    <br><br>

                    Whether you spent the night hidden,
                    watching your surroundings, or moving
                    through the forest, exhaustion is
                    beginning to catch up with you.

                    <br><br>

                    Then, suddenly—

                    <br><br>

                    <strong>BOOM.</strong>

                    <br><br>

                    A cannon echoes across the arena.

                    <br><br>

                    You freeze.

                    <br><br>

                    Another tribute has died.

                    <br><br>

                    Somewhere beyond that limetless sky, the
                    Gamemakers are already preparing
                    the next part of the spectacle. 
                    The Capitol is watching. Panem is watching.

                    <br><br>

                    You need to decide what to do next.
                </p>
            `;


            storyContent.innerHTML += `
                <p class="story-text">
                    <strong>What will you do?</strong>
                </p>

                <div class="weapon-options">

                    <button class="weapon-button" data-dawn-choice="stay">
                        STAY WHERE YOU ARE
                        <span>Keep hidden and conserve your energy.</span>
                    </button>

                    <button class="weapon-button" data-dawn-choice="search">
                        SEARCH THE AREA
                        <span>Look for food, water, or anything useful.</span>
                    </button>

                    <button class="weapon-button" data-dawn-choice="move">
                        MOVE DEEPER INTO THE FOREST
                        <span>Put some distance between yourself and the other tributes.</span>
                    </button>

                </div>
            `;

            nextButton.style.display = "none";

            const dawnButtons = storyContent.querySelectorAll("[data-dawn-choice]");

            dawnButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    player.dawnChoice = button.dataset.dawnChoice;
                    currentScene = "dawnOutcome";

                    saveGame();

                    storyContent.innerHTML = `
                        <p class="chapter-label">THE SECOND DAY</p>
                        <h1>YOUR NEXT MOVE</h1>
                        <div class="gold-divider"></div>

                        <p class="story-text">
                            ${
                                player.dawnChoice === "stay"
                                ? "You decide that staying hidden is the safest option. You settle into your hiding place, keeping your eyes and ears open."
                                : player.dawnChoice === "search"
                                ? "You carefully leave your hiding place and begin searching the surrounding area. Every sound makes you stop in your tracks."
                                : "You gather your belongings and move deeper into the forest. The further you travel, the less familiar your surroundings become."
                            }

                            <br><br>

                            The arena is quiet for now.

                            <br><br>

                            But you know that won't last forever.
                        </p>
                    `;

                    nextButton.textContent = "CONTINUE";
                    nextButton.style.display = "block";
                    storyContent.appendChild(nextButton);

                    saveGame();
                });
            });

        }

                // SCENE 25 — THE STREAM
        else if (currentScene === "dawnOutcome") {
            
            document.getElementById("forestBackground").style.opacity = "0";
document.getElementById("streamBackground").style.opacity = "1";
document.getElementById("honeyfallBackground").style.opacity = "0";
            
            currentScene = "honeyfall";

            storyContent.innerHTML = `
                <p class="chapter-label">THE SECOND DAY</p>
                <h1>A MOMENT OF PEACE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">

                    Your body aches from the uncomfortable night.
                    Every muscle feels stiff, and your eyes burn
                    with exhaustion.

                    <br><br>

                    You push yourself to your feet, brushing
                    leaves and dirt from your clothes.

                    <br><br>

                    Somewhere nearby, you hear the faint sound
                    of running water.

                    <br><br>

                    You follow it through the undergrowth,
                    pushing aside branches until you discover
                    a narrow stream winding between the trees.

                    <br><br>

                    The water is clear, moving gently over
                    smooth stones.

                    <br><br>

                    You kneel beside it, cupping your hands
                    beneath the surface. The cold water sends
                    a shiver through your fingers.

                    <br><br>

                    You drink slowly, allowing yourself
                    to rehydrate before splashing some
                    across your face.

                    <br><br>

                    For the first time since entering the arena,
                    you feel a little more human.

                    <br><br>

                    Nearby, some overgrown shrubbery offers a small
                    pocket of shelter. You squeeze beneath
                    its branches, settling against the earth.

                    <br><br>

                    The sound of the stream is gentle.
                    Almost familiar. It reminds you of home.

                    <br><br>

                    You close your eyes for just a moment.

                    <br><br>

                    And before you know it, you're asleep.
                </p>

                                <p class="story-text">
                    The sound of running water follows you
                    into your dreams.

                    <br><br>

                    You're somewhere else now.

                    <br><br>

                    Somewhere warm.

                    <br><br>


                    Eve is sitting beside you, her shoes
                    abandoned in the grass and her feet
                    dangling in the cool stream.

                    <br><br>

                    Sunlight dances across the water,
                    and the air smells of fresh grass
                    and summer flowers.

                    <br><br>

                    She laughs as she scoops up a handful
                    of water and flicks it in your direction.

                    <br><br>

                    "Come on! It's freezing!"

                    <br><br>

                    You laugh, shaking your head.

                    <br><br>

                    For a little while, there are no cameras.
                    No arena. No fear of what might happen next.

                    <br><br>

                    Just the two of you, sitting by
                    the water, with nowhere else you need
                    to be.

                    <br><br>

                    You wish you could stay here.

                    <br><br>

                    But somewhere in the distance,
                    a sound begins to pull you away.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


        // SCENE 26 — THE HONEYFALL
        else if (currentScene === "honeyfall") {

            document.getElementById("streamBackground").style.opacity = "0";
document.getElementById("honeyfallBackground").style.opacity = "1";

            currentScene = "honeyfallOutcome";

            storyContent.innerHTML = `
                <p class="chapter-label">THE SECOND DAY</p>
                <h1>THE HONEYFALL</h1>
                <div class="gold-divider"></div>

                

                <p class="story-text">
                    The sound of distant bird song fills your ears 
                    as you continue through the forest.

                    <br><br>

                    The dryness of your mouth and the grumble of your stomach
                    distract you from the journey. You almost think
                    you must be day dreaming when you notice it.

                    <br><br>

                    A sweet smell drifts through the trees.
                    Almost like honey, ripe peaches and
                    freshly picked flowers.

                    <br><br>

                    It makes you feel warm inside. You follow it.

                    <br><br>

                    Ahead, delicate golden vines hang
                    from the branches of a cluster of large oak trees. 
                    Small translucent pods dangle from them, glistening
                    in the sunlight.

                    <br><br>

                    They are beautiful.

                    <br><br>

                    Tiny droplets of golden liquid gather
                    at their tips. The scent becomes
                    stronger as you approach.

                    <br><br>

                    You haven't eaten properly in over
                    a day. Whatever these things are,
                    probably fruit, smell absolutely incredible.

                    <br><br>

                    As you get closer, the hunger in your stomach groans
                    at you to stuff a vine into your mouth. As you reach
                    out your hand, you pause, noticing how light headed
                    you have become? Is the hunger making you disoriented?
                    Somethings not right.

                    <br><br>

                    That's when you hear a voice.

                    <br><br>

                    "They smell just like the marmalade
                    mama used to make."

                    <br><br>

                    You turn.

                    <br><br>

                    A young boy stands a short distance
                    away, beyond the trees. He can't be more than thirteen.

                    <br><br>

                    His oversized jacket hangs loosely
                    around his skinny wrists. His long brown hair
                    is messy, and his face is covered
                    in dirt.

                    <br><br>

                    You recognise the number on his
                    uniform.

                    <br><br>

                    District 11.

                    <br><br>

                    He looks at the golden pods, 
                    and then he spots you.

                    <br><br>

                    He doesn't seem afraid of you. Only slightly 
                    startled by the presence of another. 
                    Although he stands far away, the innocence
                    in his young eyes strikes you to your core.

                    <br><br>

                    "Do you think they're safe to eat?"
                </p>

                <p class="story-text">
                    <strong>What do you do?</strong>
                </p>

                <div class="weapon-options">

                    <button class="weapon-button" data-honeyfall-choice="warn">
                        WARN HIM
                        <span>Tell him to stay away from the pods.</span>
                    </button>

                    <button class="weapon-button" data-honeyfall-choice="escape">
                        SAVE YOURSELF
                        <span>Get away from the strange plants before anything happens.</span>
                    </button>

                    <button class="weapon-button" data-honeyfall-choice="supplies">
                        TAKE THE OPPORTUNITY
                        <span>Grab a nearby supply pouch while the boy is distracted.</span>
                    </button>

                </div>
            `;

            nextButton.style.display = "none";

            const honeyfallButtons = storyContent.querySelectorAll("[data-honeyfall-choice]");

            honeyfallButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    player.honeyfallChoice = button.dataset.honeyfallChoice;
                    currentScene = "honeyfallOutcome";

                    if (player.honeyfallChoice === "supplies") {

                        if (!player.inventory) {
                            player.inventory = [];
                        }

                        if (player.inventory.includes("Rain jacket")) {
                            player.inventory.push("Empty water canister");
                        } else {
                            player.inventory.push("Rain jacket");
                        }
                    }

                    if (player.honeyfallChoice === "warn") {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE SECOND DAY</p>
                            <h1>TOO LATE</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                "Don't touch them!"

                                <br><br>

                                Your voice cuts through the
                                quiet forest. You realise its the first
                                time you have spoken since entering the arena.

                               
                                <br><br>

                                The boy jumps, turning sharply
                                towards you.

                                <br><br>

                                His shoulder catches one of
                                the hanging vines.

                                <br><br>

                                A tiny popping sound breaks
                                the silence.

                                <br><br>

                                Then another.

                                <br><br>

                                The golden pods begin to
                                rupture all around you.

                                <br><br>

                                "RUN!"

                                <br><br>

                                You turn and sprint as a
                                thick golden cloud spills
                                through the trees.

                                <br><br>

                                Behind you, the boy screams.

                                <br><br>

                                You want to turn back.

                                <br><br>

                                But the cloud is already
                                swallowing the trees around you.
                            </p>
                        `;

                    } else if (player.honeyfallChoice === "escape") {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE SECOND DAY</p>
                            <h1>EVERYONE FOR THEMSELVES</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                Something about the plants
                                doesn't feel right.

                                <br><br>

                                You slowly begin backing away.

                                <br><br>

                                The boy is still watching
                                the golden glittering liquid swirling
                                inside the pods.

                                <br><br>

                                You turn to leave.

                                <br><br>

                                A branch catches your shoulder.
                                You stumble, pulling against
                                the hanging vines.

                                <br><br>

                                A sharp popping sound echoes
                                through the clearing.

                                <br><br>

                                Then the pods begin to burst.

                                <br><br>

                                A thick golden cloud rolls
                                between the trees.

                                <br><br>

                                You run.

                                <br><br>

                                Behind you, the boy calls
                                out for help.

                                <br><br>

                                The guilt consumes you instantly, but there is no time.
                                You don't look back.
                            </p>
                        `;

                    } else {

                        storyContent.innerHTML = `
                            <p class="chapter-label">THE SECOND DAY</p>
                            <h1>A TERRIBLE DISTRACTION</h1>
                            <div class="gold-divider"></div>

                            <p class="story-text">
                                While the boy studies the
                                golden pods, you notice
                                something beneath a nearby
                                tree.

                                <br><br>

                                A small supply pouch.

                                <br><br>

                                You glance towards him.

                                <br><br>

                                He's completely distracted
                                by the hypnotic golden plants.

                                <br><br>

                                You make your move, snatching
                                the pouch from the forest floor.

                                <br><br>

                                As you pull away, your foot
                                catches a hanging vine.

                                <br><br>

                                A sharp popping sound
                                echoes through the clearing.

                                <br><br>

                                The golden pods begin
                                rupturing one after another.

                                <br><br>

                                You sprint into the trees.

                                <br><br>

                                Behind you, the boy cries
                                out as the golden cloud
                                spreads through the surrounding trees.
                            </p>
                        `;
                    }

                    nextButton.textContent = "CONTINUE";
                    nextButton.style.display = "block";
                    storyContent.appendChild(nextButton);

                    saveGame();
                });
            });
        }

        
// SCENE 27 — THE THIRD DAY
else if (currentScene === "honeyfallOutcome") {

    document.getElementById("honeyfallBackground").style.opacity = "0";
document.getElementById("treeBackground").style.opacity = "1";
console.log("TREE CHECK:", document.getElementById("treeBackground").style.opacity);

    currentScene = "thirdDay";

    storyContent.innerHTML = `
        <p class="chapter-label">THE SECOND DAY</p>
        <h1>FINDING SHELTER</h1>
        <div class="gold-divider"></div>

        <p class="story-text">
            You don't stop running.

            <br><br>

            Your legs carry you further into the forest,
            branches swatting at your clothes as you
            push through the overgrowth.

            <br><br>

            The sweet fumes still linger in your head.
            Your thoughts feel muddled, and the trees
            seem to sway even when there is no wind.

            <br><br>

            You stumble more than once, struggling
            to keep your balance.

            <br><br>

            Eventually, you force yourself to stop.

            <br><br>

            The sun is beginning to lower. You need
            somewhere to sleep before darkness falls.

            <br><br>

            Nearby, a large tree stands above the
            surrounding undergrowth. Its thick branches
            look strong enough to support your weight.

            <br><br>

            It might be enough to keep you safe
            for the night.
        </p>

        <p class="story-text">
            You approach the trunk and begin climbing.

            <br><br>

            Your head spins.

            <br><br>

            You reach for the next branch, misjudge
            the distance, and lose your footing.

            <br><br>

            You hit the ground hard.

            <br><br>

            Pain shoots through your hip. You lie
            still for a moment, trying to catch
            your breath.

            <br><br>

            When you finally get up, you can already
            feel the bruise beginning to form.
        </p>

        <p class="story-text">
            You can't afford to stay on the ground.

            <br><br>

            Looking around, you notice several
            long vines growing between the trees.

            <br><br>

            You begin pulling them free, gathering
            as many as you can carry.

            <br><br>

            Your hands begin to work almost
            without instruction.

            <br><br>

            You separate the strands and start
            weaving them together, crossing one
            over another in a familiar pattern.

            <br><br>

            You don't really understand why you
            know what you're doing.

            <br><br>

            Your head is still foggy. Your thoughts
            keep drifting. But your fingers move
            with certainty.

            <br><br>

            You've done this before.

            <br><br>

            Back home, you watched the boats being
            secured with ropes. As a little girl,
            your father entertained you for hours by showing
            you how to twist and plait the ropes, how
            to make them strong enough to hold
            against the pull of the water.

            <br><br>

            Your hands remember, even when your
            mind struggles to keep up.

            <br><br>

            An hour passes before you're satisfied
            with the length of vine in your hands.
            The thin layer of sweat on your forehead
            has been cooled by the temperature change since
            you begun.
        </p>

        <p class="story-text">
            This time, you climb slowly.

            <br><br>

            Every movement sends a dull ache
            through your hip, but you keep going.

            <br><br>

            Once you reach a sturdy branch, you
            loop the plaited vines around it,
            securing the other end around yourself.

            <br><br>

            You test the knot carefully.

            <br><br>

            It holds.

            <br><br>

            At last, you settle against the trunk,
            high above the forest floor.

            <br><br>

            The sky begins to turn orange as the
            sun sinks behind the trees.

            <br><br>

            You think about the boy from 11.

            <br><br>

            His frightened face. His young voice.
            The strange golden vines.

            <br><br>

            You wonder whether he managed to escape.

            <br><br>

            You wonder whether he is somewhere
            out there, hiding just as you are.
        </p>

        <p class="story-text">
            Then the first cannon sounds.

            <br><br>

            You close your eyes.

            <br><br>

            Another follows.

            <br><br>

            And another.

            <br><br>

            A handful of tributes have fallen today.

            <br><br>

            You look towards the sky as the faces
            begin to appear.

            <br><br>

            One of them is familiar.

            <br><br>

            A young face. Long brown hair.
            The same frightened expression you
            remember from the clearing.

            <br><br>

            <strong>ELLIOT.</strong>

            <br><br>

            <strong>DISTRICT 11.</strong>

            <br><br>

            You stare until his image disappears.

            <br><br>

            He was only thirteen.
        </p>

        <p class="story-text">
            The forest grows quiet again. You let the noise of your head
            play it's course, waiting for everything to stop spinning.

            <br><br>

            Eventually, a small parachute drifts down through
            the branches, carrying a silver canister.

            <br><br>

            You reach out and pull it towards you.

            <br><br>

            Inside is a portion of warm soup, a bread roll
            and a small piece of paper with a name.

            <br><br>

            Finnick.

            <br><br>

            You hold the canister for a moment,
            grateful for something warm.

            <br><br>

            You eat slowly, making it last as long
            as you can.

            <br><br>

            Your hip throbs. Your head still feels
            heavy, and your eyes are struggling
            to stay open.

            <br><br>

            You secure the vines once more and
            settle against the tree.

            <br><br>

            Eventually, exhaustion wins.

            <br><br>

            You fall asleep.
        </p>
    `;

    nextButton.textContent = "CONTINUE";
    nextButton.style.display = "block";
    storyContent.appendChild(nextButton);
}


        
        // SCENE 28 — THE RAIN
        else if (currentScene === "thirdDay") {

            currentScene = "thirdDayAfterRain";


            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>A COLD WAKING</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    A cold droplet lands against your cheek.

                    <br><br>

                    You stir, barely conscious, trying to
                    settle back into the warmth of your sleep.

                    <br><br>

                    Another droplet falls.

                    <br><br>

                    Then another.

                    <br><br>

                    You open your eyes.

                    <br><br>

                    Rain.

                    <br><br>

                    It falls steadily through the branches
                    above you, soaking the leaves and
                    darkening the forest floor below.

                    <br><br>

                    You shift against the tree trunk,
                    wincing as the ache in your hip
                    reminds you of yesterday's fall.

                    <br><br>

                    You pull your rain jacket closer
                    around yourself and draw the hood
                    over your head.

                    <br><br>

                    At least you have something to
                    protect you from the worst of it.

                    <br><br>

                    A cannon echoes somewhere in
                    the distance.

                    <br><br>

                    You fall silent.

                    <br><br>

                    Another tribute gone.

                    <br><br>

                    You wonder how many of you
                    are left now.

                    <br><br>

                    You cannot stay in this tree
                    forever. Your stomach is empty,
                    and you need to find food.

                    <br><br>

                    You look down, studying the
                    branches beneath you.

                    <br><br>

                    Slowly, you begin climbing down.

                    <br><br>

                    You take your time, keeping
                    contact with the branches wherever
                    you can. The rain makes the bark
                    slippery, but you move carefully.

                    <br><br>

                    Your hip aches with every movement.

                    <br><br>

                    Finally, your boots touch
                    the forest floor.

                    <br><br>

                    You straighten up and adjust
                    your rain jacket.

                    <br><br>

                    You're cold, tired and hungry,
                    but at least you're safely down.

                    <br><br>

                    You take a moment to look
                    around the rain-soaked forest.

                    <br><br>

                    Somewhere out there, the other
                    tributes are still hunting.

                    <br><br>

                    And you need to start hunting too.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


        // SCENE 28 — THE HUNTERS
        else if (currentScene === "thirdDayAfterRain") {

            document.getElementById("treeBackground").style.opacity = "0";
            document.getElementById("careersBackground").style.opacity = "1";

            currentScene = "careerEncounter";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE HUNTERS</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The rain continues to fall.

                    <br><br>

                    You pull your jacket tighter around yourself,
                    trying to keep the cold from settling
                    into your bones.

                    <br><br>

                    Your stomach is beginning to protest.
                    You haven't eaten properly in far too long.

                    <br><br>

                    You need food.

                    <br><br>

                    You move carefully through the trees,
                    keeping your eyes open for anything
                    edible or useful.

                    <br><br>

                    Then you hear voices.

                    <br><br>

                    You stop immediately.

                    <br><br>

                    Laughter carries through the forest.
                    Several people are nearby.

                    <br><br>

                    You crouch behind a thick tree trunk
                    and peer through the wet branches.

                    <br><br>

                    Three tributes are walking through
                    the clearing.

                    <br><br>

                    Careers.

                    <br><br>

                    You recognise the uniforms.
                    Two from District 2. One from District 1.

                    <br><br>

                    The tallest is a broad, muscular boy.
                    He walks at the front, carrying himself
                    with an almost unbearable confidence.

                    <br><br>

                    Beside him is a short, strong girl.
                    She moves quickly, although something
                    about her walk catches your attention.

                    <br><br>

                    A slight limp.

                    <br><br>

                    Her left ankle.

                    <br><br>

                    The third tribute is a skinny boy,
                    constantly shifting his weight and
                    looking around.

                    <br><br>

                    He nearly trips over a fallen branch.

                    <br><br>

                    You watch them carefully.

                    <br><br>

                    They have weapons. Supplies.
                    Perhaps even somewhere to shelter.

                    <br><br>

                    If you can follow them without
                    being noticed, they might lead
                    you straight to it.

                    <br><br>

                    You wait until they move on.

                    <br><br>

                    Then you follow.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "careerEncounter") {

            currentScene = "careerChase";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE FOLLOWING</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You keep your distance.

                    <br><br>

                    The three Careers move deeper
                    into the forest, talking amongst
                    themselves as they walk.

                    <br><br>

                    You follow quietly, slipping
                    between the trees whenever
                    the ground allows.

                    <br><br>

                    You don't know where they're going,
                    but you suspect they have somewhere
                    to keep their supplies.

                    <br><br>

                    If you can find it, you might
                    finally have a chance to eat.

                    <br><br>

                    You step over a patch of wet leaves.

                    <br><br>

                    Then—

                    <br><br>

                    CRACK.

                    <br><br>

                    A rotten branch snaps beneath
                    your foot.

                    <br><br>

                    The laughter stops.

                    <br><br>

                    All three Careers turn.

                    <br><br>

                    For one terrible moment,
                    nobody moves.

                    <br><br>

                    Then the tall boy smiles.

                    <br><br>

                    "We've got company."

                    <br><br>

                    You turn and run.

                    <br><br>

                    Behind you, the Careers
                    break into a chase.

                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "careerChase") {

            currentScene = "careerSplit";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE HUNT BEGINS</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    "SHE'S GETTING AWAY!"

                    <br><br>

                    The shout tears through the forest.

                    <br><br>

                    The biggest one has stopped running.
                    Instead, he turns back towards
                    the clearing where they left
                    some of their equipment.

                    <br><br>

                    "GO! I'LL GET THE GEAR!"

                    <br><br>

                    The other two don't hesitate.

                    <br><br>

                    The short girl darts between
                    the trees, moving surprisingly
                    quickly despite her limp.

                    <br><br>

                    The scrawny boy follows,
                    stumbling over the uneven ground
                    but determined not to lose you.

                    <br><br>

                    You turn forward again.

                    <br><br>

                    Two Careers are chasing you.

                    <br><br>

                    And the biggest one is still
                    somewhere behind you.

                    <br><br>

                    You push yourself to run faster.
                    The pain is searing through your hip.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "careerSplit") {

            currentScene = "girlEncounter";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE FIRST TO CATCH UP</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    The forest blurs around you.

                    <br><br>

                    Branches catch at your jacket
                    as you force your way between
                    the trees.

                    <br><br>

                    You can hear footsteps behind you.

                    <br><br>

                    The girl is gaining.

                    <br><br>

                    You risk a glance over your shoulder.

                    <br><br>

                    She's closer than you expected,
                    her expression twisted with anger.

                    <br><br>

                    You know she is also pushing through the pain in her ankle.

                    <br><br>

                    You lock your eyes straight ahead.

                    <br><br>

                    A narrow stretch of trees
                    lies just beyond the next turn.

                    <br><br>

                    You might be able to lose her there.

                    <br><br>

                    But she's almost within reach.

                    <br><br>

                    You have seconds to react.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "girlEncounter") {

            currentScene = "girlEscape";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>A MOMENT'S ADVANTAGE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You hear her gaining on you.

                    <br><br>

                    She must be nearly within reaching distance,
                    and you're running out of steam.

                    <br><br>

                    You look frantically around, for something,
                    anything to use to your advantage.

                    <br><br>


                    Panic surges through you.

                    <br><br>

                    You vault a tree trunk, her height
                    slowing her ever so slightly. You spot a
                    fallen tree branch in the distance. 

                    <br><br>

                    Here goes nothing.

                    <br><br>

                    As you run past, you grab a hold of any
                    bit of the branch you can. You yank it
                    as fast as you can into the path behind you.

                    <br><br>

                    Her ankle catches
                    against it. A split second later would
                    have been too late.

                    <br><br>

                    She loses her footing and
                    crashes into the wet undergrowth.

                    <br><br>

                    A sharp cry escapes her.

                    <br><br>

                    You look back.

                    <br><br>

                    She's still moving, but she's
                    struggling to get back up.

                    <br><br>

                    You haven't killed her.

                    <br><br>

                    But you've bought yourself
                    a little time.

                    <br><br>

                    You turn and disappear
                    into the thicker trees.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }



                else if (currentScene === "girlEscape") {

            currentScene = "boyEncounter";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>NO PLACE TO HIDE</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You push deeper into the woodland.

                    <br><br>

                    The trees grow closer together,
                    their branches hanging low
                    and heavy with rain.

                    <br><br>

                    You slow down, trying to catch
                    your breath.

                    <br><br>

                    For a moment, you hear nothing.

                    <br><br>

                    Then—

                    <br><br>

                    Footsteps.

                    <br><br>

                    You turn.

                    <br><br>

                    The skinny boy emerges
                    between the trees.

                    <br><br>

                    His hair is damp, his breathing
                    ragged, but he's still holding
                    his spear.

                    <br><br>

                    He spots you.

                    <br><br>

                    "GET BACK HERE!"

                    <br><br>

                    You dash through the woodlands
                    before ducking behind a tree,
                    your heart pounding.

                    <br><br>

                    He's getting closer.

                    <br><br>

                    You can't outrun him forever.

                    <br><br>

                    And you certainly can't afford
                    to let him catch you with
                    that spear.

                    <br><br>

                    You need to think quickly.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "boyEncounter") {

            currentScene = "boyEscape";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>OUT OF REACH</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You press yourself against
                    the tree, barely daring
                    to breathe.

                    <br><br>

                    His footsteps grow louder. Slowly,
                    he creeps around, hunting you.

                    <br><br>

                    Then he appears around
                    the trunk.

                    <br><br>

                    For a split second,
                    you're face to face.

                    <br><br>

                    He lunges his free arm towards you.

                    <br><br>

                    You duck below him, swatting his
                    spear from his hand.

                    <br><br>

                    It slips from his grasp
                    and lands at your feet.

                    <br><br>

                    You don't give him the chance
                    to react.

                    <br><br>

                    You swoop down, grabbing the spear
                    and using the dull end to jab him in the face.
                    His nose breaks on impact.

                    <br><br>

                    The blow causes him to stumble back,
                    blinded by hot shooting pain to his face.
                    His foot catches on a root and he 
                    falls into a ditch full of thorns.

                    <br><br>

                    But you don't waste another second.
                    You run, hearing the boys roaring pained
                    threats deminish as you run.

                    <br><br>

                    He's alive; and for now, he's no longer
                    chasing you.


                    <br><br>

                    Only one remains.

                    <br><br>

                    The boy from 2.

                    <br><br>

                    You know hes coming armed. 
                    And he'll be
                    much harder to escape.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "boyEscape") {

            document.getElementById("careersBackground").style.opacity = "0";
            document.getElementById("catoBackground").style.opacity = "1";

            currentScene = "catoEncounter";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE LAST ONE STANDING</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You keep running.

                    <br><br>

                    Your lungs burn.
                    Your legs are beginning to give way.
                    You have shooting pain from your hip
                    down into your knee.

                    <br><br>

                    But you don't stop.

                    <br><br>

                    The forest grows quieter.

                    <br><br>

                    No footsteps.

                    <br><br>

                    No shouting.

                    <br><br>

                    Perhaps you've finally lost him.

                    <br><br>

                    You slow down, leaning against
                    a tree as you struggle to breathe.

                    <br><br>

                    Then a voice cuts through
                    the silence.

                    <br><br>

                    "You thought escaping would really
                    be that easy, huh?"

                    <br><br>

                    You freeze.

                    <br><br>

                    Slowly, you turn around.

                    <br><br>

    

                    Standing between the trees
                    is the tallest Career.

                    <br><br>

                    He looks relax. Unbothered, even.
                    As if the chase didn't break a sweat.

                    <br><br>

                    His sword is in his hand.
                    The rest of their equipment
                    is strapped across his back.

                    <br><br>

                    He's been catching up.

                    <br><br>

                    And now there's nowhere
                    left to run.

                    <br><br>

                    He looks you up and down,
                    then gives a small, taunting smirk.

                    <br><br>

                    "You've caused me quite
                    a bit of hassle, four."

                    <br><br>

                    He takes a step closer.

                    <br><br>

                    "You might have gotten lucky 
                    escaping the other two."

                    <br><br>

                    His smile disappears.

                    <br><br>

                    "But you're not getting away
                    from me."

                    <br><br>

                    You realise there's no one else
                    coming.

                    <br><br>

                    It's just you.

                    <br><br>

                    And him.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "catoEncounter") {

            currentScene = "catoDialogue";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>WORDS BEFORE THE FIGHT</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    He takes another step towards you.

                    <br><br>

                    "Well? Nothing to say?"

                    <br><br>

                    His eyes move over you,
                    taking in your exhaustion.

                    <br><br>

                    "You know, you look pretty pathetic
                    for someone who's caused
                    so much trouble."

                    <br><br>

                    He raises his weapon slightly.

                    <br><br>

                    "Go on. Say something."
                </p>

                <div class="choice-container">
                    <button class="choice-button" data-cato-choice="beg">
                        "Please. I don't want to die."
                    </button>

                    <button class="choice-button" data-cato-choice="challenge">
                        "Try me. I dare you."
                    </button>

                    <button class="choice-button" data-cato-choice="insult">
                        "Let's hope you're not as useless as your little buddies."
                    </button>
                </div>
            `;

            document.querySelectorAll("[data-cato-choice]").forEach(button => {
                button.addEventListener("click", () => {

                    player.catoChoice = button.dataset.catoChoice;
                    currentScene = "catoFight";

                    if (player.catoChoice === "beg") {
                        player.catoReaction = "Cato laughs at your desperation.";
                    } else if (player.catoChoice === "challenge") {
                        player.catoReaction = "Cato's expression hardens. He clearly doesn't appreciate being challenged.";
                    } else {
                        player.catoReaction = "Cato's smile vanishes. You've struck a nerve.";
                    }

                    storyContent.innerHTML = `
                        <p class="chapter-label">THE THIRD DAY</p>
                        <h1>NO TURNING BACK</h1>
                        <div class="gold-divider"></div>

                        <p class="story-text">
                            ${player.catoReaction}

                            <br><br>

                            "You're going to regret that."

                            <br><br>

                            He charges.
                        </p>
                    `;

                    nextButton.textContent = "CONTINUE";
                    nextButton.style.display = "block";
                    storyContent.appendChild(nextButton);

                    saveGame();
                });
            });
        }


                else if (currentScene === "catoFight") {

            currentScene = "catoWounded";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE FIGHT</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    He lunges at you with terrifying speed.

                    <br><br>

                    You barely have time to react.

                    <br><br>

                    You try to move aside, but he launches
                    you crashing against a tree.

                    <br><br>

                    Pain shoots through your shoulder.

                    <br><br>

                    You scramble to get away,
                    but he's already on you.

                    <br><br>

                    His sword swings.

                    <br><br>

                    A sudden, burning pain tears
                    across your side.

                    <br><br>

                    You cry out in agony.

                    <br><br>

                    Your hand flies to the wound.
                    You're bleeding. Badly.

                    <br><br>

                    "That's it?" he sneers.

                    <br><br>

                    You scramble backwards,
                    crashing to the ground.

                    <br><br>

                    Every breath is excruciating.

                    <br><br>

                    He advances again, closing in on you.
                    You are a lamb to slaughter.

                    <br><br>

                    You know you cannot keep
                    fighting him like this.

                    <br><br>

                    You need an opening.

                    <br><br>

                    And you need it now.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


                else if (currentScene === "catoWounded") {

            currentScene = "catoDeath";

            let catoEnding = "";

            if (player.weapon === "Knife") {
                catoEnding = `
                    Your fingers close around the dagger,
                    tucked in the back of your waistband.

                    <br><br>

                    As he comes towards you again,
                    you find one final moment
                    to fight back.

                    <br><br>

                    It's him or you. 

                    <br><br>

                    The struggle ends instantly.

                    <br><br>

                    He falls to his knees, body slumped against you.

                     <br><br>

                    His sword clatters off the rocky ground, as
                    blood pumps from the deep puncture your dagger
                    has made in his back. 
                `;
            }

            else if (player.weapon === "Axe") {
                catoEnding = `
                    Your hand finds your axe
                    that was discarded in the shrubs.

                    <br><br>

                    The boy approaches you,
                    sword reared back, ready to finish you off.

                    <br><br>

                    In an instant, you swing with everything
                    you have left.

                    <br><br>

                    It's over in seconds.

                    <br><br>

                    The boy collapses instantly.

                    <br><br>

                    Your axe hangs from his spraying jugular.
                
                `;
            }

            else if (player.weapon === "Trident") {
                catoEnding = `
                    In the corner of your eye, the shine
                    of your tridents handle reflects the sun.
                    It might just be within a painful reach.

                    <br><br>

                    You stretch out suddenly as he closes in on you.
                    The pain in your side is blinding.

                    <br><br>

                    There is a desperate struggle. 

                    <br><br>

                    He lunges at you, battling off your kicking feet
                    as you fight desperately to put 
                    the fatal distance needed between your bodies.

                    <br><br>

                    The next movements are entirely survival instinct.

                    <br><br>

                    With a crash, the boy falls to his knees.
                    He looks you in the eyes as blood trickles from his
                    mouth.

                    <br><br>

                    Your trident hangs from his punctured chest.

                `;
            }

            else if (player.weapon === "Bow") {
                catoEnding = `
                    You spot your bow lying
                    just beyond his reach.

                    <br><br>

                    You make a rash break away from him,
                    crawling towards it.

                    <br><br>

                    He lunges at you, but you manage
                    to get the bow into your hands.

                    <br><br>

                    You swing around as fast as possible, the 
                    pain in your side is blinding.

                    <br><br>

                    It's just enough to strike him hard
                    across the face. He stumbles back, giving
                    you just enough time to load a single arrow.

                    <br><br>

                    With one release, your last chance of survival
                    is here and now.

                    <br><br>

                    Within a second, he hits the ground.

                    <br><br>

                    You hear the blood gurgle in his throat as
                    your arrow protrudes from his chest.
                `;
            }

            else {
                catoEnding = `
                    You find your weapon
                    and summon whatever strength
                    you have left.

                    <br><br>

                    There is a final struggle.

                    <br><br>

                    Then he hits the ground.
                `;
            }

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE END OF THE FIGHT</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    ${catoEnding}

                    <br><br>

                    For a moment, everything
                    is completely silent.

                    <br><br>

                    You stare at him.

                    <br><br>

                    You wait for him to move.

                    <br><br>

                    He doesn't.

                    <br><br>

                    Somewhere above you,
                    a cannon sounds.

                    <br><br>

                    You drop your weapon.

                    <br><br>

                    You did it.


                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


        // SCENE — AFTER CATO'S DEATH
        else if (currentScene === "catoDeath") {

            currentScene = "catoAftermath";

            document.getElementById("catoBackground").style.opacity = "0";
            document.getElementById("treeBackground").style.opacity = "1";

            let medicalSupplies = "";

            if (player.peetaTrust === true) {
                medicalSupplies = `
                    A small parachute drifts down through
                    the trees.

                    <br><br>

                    You watch it land nearby before slowly
                    dragging yourself towards it.

                    <br><br>

                    Inside is a small medical kit containing
                    sterilisers, painkillers, stitches, bandages
                    and ointment.

                    <br><br>

                    You lift a small note from the parachute.

                    <br><br>

                    "Well done out there." - Peeta.

                    <br><br>

                    Trusting him might have been worth it after all.
                `;
            } else {
                medicalSupplies = `
                    A small parachute appears above the trees.

                    <br><br>

                    It drifts down towards you,
                    landing a short distance away.

                    <br><br>

                    You pull it towards you and find
                    a small wrapped bandage inside.

                    <br><br>

                    At the bottom of the parachute, there
                    is a small note.

                    <br><br>

                    "Good job, kid." - Haymitch.

                    <br><br>

                    It's not much, but it's enough
                    to Control the bleeding.
                `;
            }

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>WHAT REMAINS</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You force yourself to move.

                    <br><br>

                    Your side throbs with every breath.
                    You're light-headed, and the blood
                    soaking through your clothes
                    is becoming difficult to ignore.

                    <br><br>

                    You put some distance between yourself
                    and the body before finally sinking
                    against the base of a tree.

                    <br><br>

                    For the first time in what feels like
                    forever, you are alone.

                    <br><br>

                    Your eyes fall to the inscription
                    on your sleeve.

                    <br><br>

                    You trace the familiar words
                    with your fingertips.

                    <br><br>

                    For a moment, you remember happier days.
                    Days when the biggest thing you had to worry
                    about was what tomorrow might bring.

                    <br><br>

                    You wonder what Eve would think
                    if she could see you now.

                    <br><br>

                    You push the thought away.
                </p>

                <p class="story-text">
                    You think about your father.

                    <br><br>

                    About District Four.
                    The sea, the familiar faces,
                    and the life you left behind.

                    <br><br>

                    You wonder whether you will ever
                    see any of it again.
                </p>

                <p class="story-text">
                    Then you remember Cinna.

                    <br><br>

                    His words come back to you:
                    do whatever it takes to stay alive.

                    <br><br>

                    You wonder whether he knew
                    just how much those words would ask of you.
                </p>

                <p class="story-text">
                    You look down at your hands.

                    <br><br>

                    You killed someone.

                    <br><br>

                    There is no changing that.
                    No pretending it didn't happen.

                    <br><br>

                    You don't know exactly how
                    you're supposed to feel.

                    <br><br>

                    Part of you is frightened
                    by what you were capable of.

                    <br><br>

                    Another part knows that
                    if you hadn't fought back,
                    you wouldn't be sitting here now.

                    <br><br>

                    You are still alive.

                    <br><br>

                    For now, that has to be enough.
                </p>

                <p class="story-text">
                    ${medicalSupplies}

                    <br><br>

                    You gather what strength you have left.
                    There is still a long way to go.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }



        // SCENE — THE HIDEOUT
        else if (currentScene === "catoAftermath") {

            document.getElementById("treeBackground").style.opacity = "0";
            document.getElementById("catoBackground").style.opacity = "0";
            document.getElementById("caveBackground").style.opacity = "1";

            currentScene = "hideout";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE HIDEOUT</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You follow the uneven ground until
                    you find a small opening between
                    the rocks.

                    <br><br>

                    A cave.

                    <br><br>

                    It isn't much, but it's hidden
                    from the open forest.

                    <br><br>

                    You pull yourself inside,
                    wincing as your injured side
                    brushes against the stone.

                    <br><br>

                    Finally, you allow yourself
                    to stop.

                    <br><br>

                    Your body feels heavier than ever.
                    The adrenaline that carried you
                    through the fight has long since
                    disappeared.

                    <br><br>

                    You use what supplies you have
                    to tend to your wound as best
                    you can.

                    <br><br>

                    It isn't perfect.

                    <br><br>

                    But it will have to do.

                    <br><br>

                    You settle against the cold rock,
                    trying to find a comfortable
                    position.

                    <br><br>

                    Outside, the forest is quiet.

                    <br><br>

                    For once, nobody is chasing you.
                </p>

                <p class="story-text">
                    You close your eyes.

                    <br><br>

                    Just for a little while,
                    you tell yourself.

                    <br><br>

                    You need to recover.
                    Because somewhere out there,
                    the Games are still going on.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


// SCENE — THE FALLEN
        else if (currentScene === "hideout") {

           const cave = document.getElementById("caveBackground");
            const stars = document.getElementById("starsBackground");

            console.log("Cave background:", cave);
            console.log("Stars background:", stars);

            if (cave) cave.style.opacity = "0";
            if (stars) stars.style.opacity = "1";
            currentScene = "fallenTributes";

            storyContent.innerHTML = `
                <p class="chapter-label">THE THIRD DAY</p>
                <h1>THE FALLEN</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    A distant cannon tears through
                    the silence.

                    <br><br>

                    Your eyes open immediately.

                    <br><br>

                    You sit up, listening.

                    <br><br>

                    Another cannon sounds.

                    <br><br>

                    Then another.

                    <br><br>

                    You slowly move towards
                    the entrance of the cave,
                    looking up through the opening
                    in the trees.

                    <br><br>

                    The familiar anthem begins.

                    <br><br>

                    One by one, the faces of
                    the fallen appear across the sky.

                    <br><br>

                    You watch in silence.

                    <br><br>

                    Some faces you recognise.
                    Others belong to tributes
                    you barely had the chance
                    to notice.

                    <br><br>

                    Each one is another reminder
                    of what this place has taken.
                </p>

                <p class="story-text">
                    When the display finally ends,
                    you try to count how many
                    are still left.

                    <br><br>

                    There aren't many.

                    <br><br>

                    The Games are getting closer
                    to their end.

                    <br><br>

                    And you know that hiding
                    in this cave won't keep you
                    safe forever.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


        // SCENE — THE LAST TWO
        else if (currentScene === "fallenTributes") {

            document.getElementById("starsBackground").style.opacity = "0";
            document.getElementById("forestBackground").style.opacity = "1";

            currentScene = "lastTwo";

            storyContent.innerHTML = `
                <p class="chapter-label">THE FOURTH DAY</p>
                <h1>THE LAST TWO</h1>
                <div class="gold-divider"></div>

                <p class="story-text">
                    You can't stay hidden forever.

                    <br><br>

                    Eventually, you force yourself
                    back into the forest.

                    <br><br>

                    Your wound is still painful,
                    and every movement reminds you
                    how close you came to losing
                    everything.

                    <br><br>

                    You move slowly between the trees,
                    keeping your eyes open
                    and your footsteps quiet.

                    <br><br>

                    The arena feels different now.

                    <br><br>

                    There is less movement.
                    Less noise.

                    <br><br>

                    The forest seems almost
                    unnaturally still.

                    <br><br>

                    You know why.

                    <br><br>

                    There are only two of you left.
                </p>

                <p class="story-text">
                    You stop when you hear
                    something ahead.

                    <br><br>

                    A movement between the trees.

                    <br><br>

                    At first, you think it might
                    be an animal.

                    <br><br>

                    Then a figure steps into view.

                    <br><br>

                    Another tribute.

                    <br><br>

                    You freeze.

                    <br><br>

                    They freeze too.

                    <br><br>

                    For a moment, neither of you moves.

                    <br><br>

                    You look at each other.

                    <br><br>

                    And then your eyes meet.

                    <br><br>

                    This is it.

                    <br><br>

                    The final two.
                </p>
            `;

            nextButton.textContent = "CONTINUE";
            nextButton.style.display = "block";
            storyContent.appendChild(nextButton);
        }


// SCENE — TO BE CONTINUED
        else if (currentScene === "lastTwo") {

            document.getElementById("forestBackground").style.opacity = "0";
            document.getElementById("gameBackground").style.opacity = "0";
            document.getElementById("flameBackground").style.opacity = "1";

            currentScene = "gameContinued";

            storyContent.innerHTML = `
                <div class="gold-divider"></div>

                <h1 style="text-align: center; margin-top: 100px;">
                    TO BE CONTINUED...
                </h1>

                <div class="gold-divider"></div>

                <p class="story-text" style="text-align: center;">
                    The Hunger Games are not over.
                </p>

                <p style="text-align: center; margin-top: 60px;">
                    <em>END OF PART ONE</em>
                </p>
            `;

            nextButton.style.display = "none";
        }




        // Save the player's progress
        saveGame();
        // Keep the button underneath the new scene
        storyContent.appendChild(nextButton);

    });





// ===================================
// CHECK FOR A SAVED GAME
// ===================================

const savedPlayer = localStorage.getItem("likeAllFirePlayer");
const savedScene = localStorage.getItem("likeAllFireScene");
const savedContent = localStorage.getItem("likeAllFireContent");

if (savedPlayer && savedScene && savedContent !== null) {

    const playerData = JSON.parse(savedPlayer);

    if (playerData.name) {

        // Hide the normal opening screen
        nameInput.style.display = "none";
        continueButton.style.display = "none";

        const namePrompt = document.getElementById("namePrompt");

        if (namePrompt) {
            namePrompt.style.display = "none";
        }

        // Show the saved game choices
        storyContent.innerHTML = `
            <p class="story-prompt">
                WELCOME BACK, ${playerData.name.toUpperCase()}.
            </p>

            <p class="story-text">
                A saved game has been found.
                Would you like to continue where you left off
                or begin a new journey?
            </p>

            <button id="resumeGameButton" class="weapon-button">
                CONTINUE GAME
            </button>

            <button id="newGameButton" class="weapon-button">
                START A NEW GAME
            </button>
        `;

        // Continue the saved game
document.getElementById("resumeGameButton").addEventListener("click", function () {

    nameInput.value = playerData.name;

    loadGame();

});

        // Clear the old save and start again
        document.getElementById("newGameButton").addEventListener("click", function () {
            restartGame();
        });
    }
}
