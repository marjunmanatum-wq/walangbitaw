// =================================
// ENTER CHRISTMAS
// =================================

function enterChristmas() {

    document.getElementById("welcome").style.display = "none";

    document.getElementById("main").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =================================
// CHRISTMAS GROUP MESSAGE
// =================================

function showGroupMessage() {

    const message = document.getElementById("messageText");

    message.innerHTML = `

        To my wonderful circle of friends! 💜

        <br><br>

        Merry Christmas, everyone! 🎄✨

        <br><br>

        Another year has passed, bringing us
        more memories, laughter, random moments,
        and unforgettable experiences.

        <br><br>

        Thank you for making ordinary days
        more meaningful and for being part
        of this wonderful circle.

        <br><br>

        We may have different personalities,
        different dreams, and different paths,
        but I'm grateful that our paths crossed.

        <br><br>

        May this Christmas bring us happiness,
        peace, success, and countless blessings.

        <br><br>

        Here's to more adventures, more laughter,
        more memories, and more moments together!

        <br><br>

        Merry Christmas, everyone!
        Love you all! 💜🎅

    `;

    document.getElementById("messageBox").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// =================================
// GIFT SURPRISE
// =================================

let opened = false;

function unwrapGift() {

    const gift = document.getElementById("gift");

    const giftText = document.getElementById("giftText");

    if (!opened) {

        gift.innerHTML = "🎉";

        gift.style.animation = "none";

        giftText.innerHTML = `

            <h3 style="color: gold;">
                🎄 MERRY CHRISTMAS, EVERYONE! 🎄
            </h3>

            <br>

            To my wonderful circle of friends,

            <br><br>

            If there's one thing I'm thankful for
            this Christmas, it's having people
            like you in my life.

            <br><br>

            Thank you for the jokes,
            random conversations,
            crazy moments, and beautiful memories.

            <br><br>

            I hope we continue to support each other,
            celebrate each other's achievements,
            and create more unforgettable memories.

            <br><br>

            May our friendship stay strong
            no matter where life takes us.

            <br><br>

            Wishing everyone a Christmas
            filled with love, happiness,
            and endless blessings.

            <br><br>

            With love, for our little circle. 💜✨

        `;

        opened = true;

        createConfetti();

    } else {

        gift.innerHTML = "🎁";

        giftText.innerHTML = "Tap the gift to unwrap your surprise!";

        opened = false;

    }

}


// =================================
// BACK BUTTON
// =================================

function goBack() {

    document.getElementById("main").style.display = "none";

    document.getElementById("welcome").style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =================================
// FALLING SNOW
// =================================

function createSnow() {

    const snow = document.getElementById("snow");

    for (let i = 0; i < 50; i++) {

        const flake = document.createElement("div");

        flake.className = "snowflake";

        flake.innerHTML = "❄";

        flake.style.left = Math.random() * 100 + "%";

        flake.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        flake.style.animationDelay =
            Math.random() * 5 + "s";

        flake.style.fontSize =
            (Math.random() * 12 + 8) + "px";

        snow.appendChild(flake);

    }

}


// =================================
// TWINKLING STARS
// =================================

function createStars() {

    const stars = document.getElementById("stars");

    for (let i = 0; i < 35; i++) {

        const star = document.createElement("div");

        star.className = "star";

        star.innerHTML = "✦";

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 10 + 5) + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        stars.appendChild(star);

    }

}


// =================================
// CONFETTI EFFECT
// =================================

function createConfetti() {

    const symbols = ["💜", "✨", "🎄", "⭐", "❄"];

    for (let i = 0; i < 35; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-30px";

        confetti.style.fontSize = "20px";

        confetti.style.pointerEvents = "none";

        confetti.style.zIndex = "100";

        document.body.appendChild(confetti);

        const duration = Math.random() * 3000 + 2000;

        confetti.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },

                {
                    transform: `translateY(110vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(() => {
            confetti.remove();
        }, duration);

    }

}


// =================================
// INITIALIZE ANIMATIONS
// =================================

createSnow();

createStars();