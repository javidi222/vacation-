
// Festival Celebration Messages

function showFestival(festival) {

    if (festival === "Diwali") {

        alert("🪔 Happy Diwali! May your life shine with happiness and light!");

    }

    else if (festival === "Christmas") {

        alert("🎄 Merry Christmas! Wishing you love, joy and peace!");

    }

    else if (festival === "Ramzan") {

        alert("🌙 Ramadan Mubarak! Wishing you peace, kindness and blessings!");

    }

}


// Festival Wishes Button

function changeGreeting() {

    const wishes = [
        "🪔 Happy Diwali! May your life be filled with light and happiness!",
        "🎄 Merry Christmas! May your celebrations be full of joy!",
        "🌙 Ramadan Mubarak! May peace and kindness fill your heart!",
        "🎉 Happy Celebrations! Spread love, happiness and unity!"
    ];

    const randomNumber = Math.floor(
        Math.random() * wishes.length
    );

    document.getElementById("message").textContent =
        wishes[randomNumber];

}
