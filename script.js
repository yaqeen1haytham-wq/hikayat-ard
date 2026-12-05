/* =========================
   معلومات الوجهات السياحية
========================= */

const places = {
    petra: {
        title: "البتراء - المدينة الوردية",
        description: "في جنوب الأردن، وبين الجبال الصخرية الوردية، تختبئ مدينة البتراء التي كانت عاصمة مملكة الأنباط. لم تكن مجرد مدينة قديمة، بل مركزًا تجاريًا وحضاريًا مهمًا. ستأخذك ممرات السيق الضيقة إلى مشاهد مذهلة، أبرزها الخزنة الشهيرة والدير الضخم، حيث تروي النقوش والواجهات المنحوتة حكايات حضارة أبدعت في العمارة والهندسة. وقد أدرجت البتراء على قائمة التراث العالمي لليونسكو، وأصبحت من أشهر المعالم السياحية في العالم."
    },

    rum: {
        title: "وادي رم - وادي القمر",
        description: "في جنوب الأردن تمتد صحراء وادي رم بمساحاتها الواسعة وجبالها الرملية وتكويناتها الصخرية التي صنعتها الطبيعة عبر آلاف السنين. يُعرف المكان باسم وادي القمر بسبب تشابه تضاريسه مع بعض المناظر القمرية. ويمكن للزائر الاستمتاع بمشاهدة النقوش القديمة والتعرف على الثقافة البدوية وقضاء أوقات مميزة تحت سماء مليئة بالنجوم. وقد أدرج وادي رم على قائمة التراث العالمي لما يجمعه من قيمة طبيعية وثقافية."
    },

    ajloun: {
        title: "عجلون - سحر الطبيعة والتاريخ",
        description: "تقع عجلون في شمال الأردن، وتشتهر بتلالها الخضراء وغاباتها الواسعة وأجوائها الطبيعية الجميلة. وتضم قلعة عجلون التاريخية التي بُنيت في العصر الأيوبي، وكانت تؤدي دورًا دفاعيًا مهمًا في المنطقة. كما توفر محمية غابات عجلون مسارات طبيعية تتيح للزوار اكتشاف الأشجار والنباتات والحياة البرية. إنها وجهة تجمع بين جمال الطبيعة وعمق التاريخ في مكان واحد."
    },

    jerash: {
        title: "جرش - مدينة الأعمدة",
        description: "تُعد جرش واحدة من أبرز المدن الأثرية في الأردن، وتحتفظ بآثار رومانية مدهشة تعكس عظمة الحياة العمرانية في العصور القديمة. عند التجول بين شوارعها الحجرية، ستشاهد الساحة البيضاوية وشارع الأعمدة والمسارح والمعابد والبوابات الأثرية. وما يميز جرش أن كثيرًا من معالمها ما زال قائمًا حتى اليوم، ليمنح الزائر فرصة للتعرف على تاريخ المدينة وحضارتها."
    },

    deadsea: {
        title: "البحر الميت - تجربة طبيعية فريدة",
        description: "يقع البحر الميت في أخفض منطقة على سطح اليابسة، ويتميز بارتفاع ملوحة مياهه مقارنة بالبحار الأخرى. وتمنح هذه الملوحة العالية المياه خصائص تجعل الطفو على سطحها تجربة معروفة لدى الزوار. تحيط به الجبال والمناظر الطبيعية الهادئة، كما تشتهر المنطقة بالمنتجعات والمواقع الطبيعية. إنه مكان يجمع بين الظواهر الجغرافية المميزة والاسترخاء والاستمتاع بجمال الطبيعة."
    },

    ummqais: {
        title: "أم قيس - جدارا القديمة",
        description: "في شمال الأردن، وعلى مرتفعات تطل على بحيرة طبريا ووادي الأردن، تقع أم قيس التي كانت تُعرف قديمًا باسم جدارا. وتضم المدينة آثارًا تعود إلى العصور اليونانية والرومانية، مثل الشوارع الحجرية والمدرجات والمباني الأثرية. وتمتاز المنطقة بمزيج جميل من التاريخ والطبيعة، إذ يستطيع الزائر استكشاف الآثار والاستمتاع بإطلالات واسعة على المناطق المحيطة."
    }
};


/* =========================
   فيديوهات الوجهات السياحية
========================= */

const placeVideos = {
    petra: {
        type: "local",
        src: "videos/petra.mp4"
    },

    rum: {
        type: "youtube",
        id: "I2theVibR-g"
    },

    ajloun: {
        type: "youtube",
        id: "WUsgN_tHv3o"
    },

    jerash: {
        type: "youtube",
        id: "1r831FdSqkI"
    },

    deadsea: {
        type: "local",
        src: "videos/deadsea.mp4"
    },

    ummqais: {
        type: "youtube",
        id: "l1AvSQNZrK4"
    }
};

let activeInfoPlace = null;


/* =========================
   عرض معلومات الوجهات
========================= */

function showInfo(place) {
    const selectedPlace = places[place];

    if (!selectedPlace) return;

    const title = document.getElementById("placeTitle");
    const description = document.getElementById("placeDescription");
    const infoBox = document.getElementById("infoBox");

    if (!title || !description || !infoBox) return;

    // إيقاف أي فيديو سابق
    stopPlaceIntroVideo();

    activeInfoPlace = place;

    // عرض اسم الوجهة والوصف أولًا
    title.textContent = selectedPlace.title;
    description.textContent = selectedPlace.description;

    // إظهار زر الفيديو
    const videoButton = document.getElementById("placeVideoToggle");

    if (videoButton) {
        videoButton.textContent = "شاهد الفيديو التعريفي ▶";
        videoButton.style.display = "inline-block";
    }

    // إظهار النافذة
    infoBox.style.display = "block";
infoBox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}


/* =========================
   تشغيل وإيقاف فيديو الوجهة
========================= */

function togglePlaceVideo() {
    const videoFrame = document.getElementById("placeVideoFrame");
    const videoButton = document.getElementById("placeVideoToggle");

    if (!videoFrame || !videoButton || !activeInfoPlace) return;

    // إذا كان الفيديو ظاهرًا، نخفيه عند الضغط مرة ثانية
    if (!videoFrame.hidden) {
        stopPlaceIntroVideo();
        return;
    }

    const video = placeVideos[activeInfoPlace];

    if (!video) return;

    videoFrame.innerHTML = "";
    videoFrame.hidden = false;

    // فيديوهات البتراء والبحر الميت من ملفات الجهاز
    if (video.type === "local") {
        const videoElement = document.createElement("video");

        videoElement.controls = true;
        videoElement.autoplay = true;
        videoElement.playsInline = true;
        videoElement.preload = "metadata";

        videoElement.src = video.src;

        videoElement.setAttribute("aria-label", "الفيديو التعريفي للوجهة");

        videoFrame.appendChild(videoElement);

        videoElement.play().catch(function() {
            // يمكن للزائر تشغيل الفيديو يدويًا إذا منع المتصفح التشغيل التلقائي
        });
    }

    // فيديوهات الوجهات الأخرى من يوتيوب داخل النافذة نفسها
    else if (video.type === "youtube") {
        const iframe = document.createElement("iframe");

        iframe.src =
            "https://www.youtube-nocookie.com/embed/" +
            video.id +
            "?autoplay=1&rel=0";

        iframe.title = "الفيديو التعريفي للوجهة";

        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

        iframe.allowFullscreen = true;

        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        videoFrame.appendChild(iframe);
    }

    videoButton.textContent = "إخفاء الفيديو ▲";
}


/* =========================
   إيقاف الفيديو وإخفاؤه
========================= */

function stopPlaceIntroVideo() {
    const videoFrame = document.getElementById("placeVideoFrame");
    const videoButton = document.getElementById("placeVideoToggle");

    if (videoFrame) {
        const videoElement = videoFrame.querySelector("video");

        if (videoElement) {
            videoElement.pause();
            videoElement.removeAttribute("src");
            videoElement.load();
        }

        // إزالة الفيديو أو إطار يوتيوب لإيقاف تشغيله تمامًا
        videoFrame.innerHTML = "";
        videoFrame.hidden = true;
    }

    if (videoButton) {
        videoButton.textContent = "شاهد الفيديو التعريفي ▶";
    }
}


/* =========================
   إغلاق نافذة معلومات الوجهة
========================= */

function closeInfo() {
    const infoBox = document.getElementById("infoBox");

    stopPlaceIntroVideo();

    activeInfoPlace = null;

    if (infoBox) {
        infoBox.style.display = "none";
infoBox.setAttribute("aria-hidden", "true");
    }

    document.body.style.overflow = "";
}


/* =========================
   القائمة الرئيسية
========================= */

function toggleMenu() {
    const nav = document.getElementById("mainNav");

    if (nav) {
        nav.classList.toggle("active");
    }
}

function closeMenu() {
    const nav = document.getElementById("mainNav");

    if (nav) {
        nav.classList.remove("active");
    }
}


/* =========================
   النوافذ التفاعلية
========================= */

function openExperience(type) {
    closeExperience();

    const modal = document.getElementById(type + "Experience");

    if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeExperience() {
    document.querySelectorAll(".experience-modal").forEach(function(modal) {
        modal.classList.remove("active");
    });

    document.body.style.overflow = "";
}

function closeExperienceOutside(event) {
    if (event.target.classList.contains("experience-modal")) {
        closeExperience();
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeExperience();
    }
});


/* =========================
   محطات رحلة البتراء
========================= */

const historyScenes = [
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Petra%2C_Siq%2C_Canyon%2C_Jordan.jpg",
        text: "السيق هو ممر صخري طبيعي طويل يقود إلى مدينة البتراء. تحيط به جدران صخرية شاهقة تشكلت بفعل العوامل الطبيعية، وكان المدخل الرئيسي إلى المدينة النبطية. وكلما تقدمت فيه اقتربت من واحدة من أشهر الواجهات الأثرية في العالم."
    },
    {
        image: "https://www.khaberni.com/upload/news/thumb/news_model/2026/05/6a016eaaca30c.webp",
        text: "الخزنة من أشهر معالم البتراء ورمزها المعروف عالميًا. نحتها الأنباط في واجهة صخرية ضخمة، وتتميز بتفاصيل معمارية دقيقة تجمع بين التأثيرات الفنية المختلفة. ويُعتقد أنها استُخدمت في الأصل ضريحًا ملكيًا."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Petra_Monastery.jpg",
        text: "الدير من أكبر الواجهات الأثرية في البتراء، ويقع في منطقة مرتفعة يمكن الوصول إليها عبر طريق جبلي. يتميز بحجمه الكبير وتفاصيله المنحوتة في الصخر، ويمنح زواره مشهدًا مميزًا يعكس براعة الأنباط في البناء."
    }
];

function changeHistoryScene(index) {
    const scene = historyScenes[index];

    if (!scene) return;

    const image = document.getElementById("historyImage");
    const result = document.getElementById("historyResult");

    if (image) {
        image.src = scene.image;
        image.alt = "معلم تاريخي في مدينة البتراء";
    }

    if (result) {
        result.textContent = scene.text;
    }
}


/* =========================
   محطات الطبيعة الأردنية
========================= */

const natureScenes = [
    {
        image: "https://img.rezdy.com/PRODUCT_IMAGE/198709/Ajloun_Forest_Reserve_e1551353632193.jpg",
        text: "تتميز غابات عجلون بأشجارها الكثيفة وتلالها الخضراء، وتُعد من أبرز المناطق الطبيعية في شمال الأردن. وتمنح هذه الغابات الزوار فرصة للاستمتاع بالهدوء والمشي بين الأشجار واكتشاف تنوع الطبيعة."
    },
    {
        image: "https://iresizer.devops.arabiaweather.com/resize?force_webp=1&size=800x450&url=https%3A%2F%2Fadminassets.devops.arabiaweather.com%2Fsites%2Fdefault%2Ffiles%2Ffield%2Fimage%2Fp1fdn9uioa1u9ujuq1b4p108mjk24.jpg",
        text: "تضم محمية غابات عجلون مساحات طبيعية غنية بالأشجار والنباتات والحياة البرية. وتوفر مسارات مخصصة للتجول والتعرف على البيئة المحلية، مما يجعلها وجهة مناسبة لمحبي الطبيعة والاستكشاف."
    },
    {
        image: "https://www.petra.gov.jo/upload/1760093641586.jpg",
        text: "تتنوع المناظر الطبيعية في شمال الأردن بين الوديان والتلال والمرتفعات الخضراء. ويظهر هذا التنوع جمال البيئة الأردنية واختلاف طبيعتها من منطقة إلى أخرى."
    }
];

function changeNatureScene(index) {
    const scene = natureScenes[index];

    if (!scene) return;

    const image = document.getElementById("natureImage");
    const result = document.getElementById("natureResult");

    if (image) {
        image.src = scene.image;
        image.alt = "منظر طبيعي من شمال الأردن";
    }

    if (result) {
        result.textContent = scene.text;
    }
}


/* =========================
   رسائل الإجابات
========================= */

const correctMessages = [
    "يا سلام عليك! جبتها صح! 🥳",
    "برافووو! واضح إنك مستكشف شاطر! 🎉",
    "كفو عليك! معلومة بمحلها! 🌟",
    "هيك المستكشفين ولا بلاش! 😎",
    "إجابة صحيحة! تستاهل التصفيق! 👏"
];

const wrongMessages = [
    "ههههه لا يا مستكشف، مش هي! جرّب كمان مرة 😂",
    "أعتقد إنك استعجلت شوي! ارجع حاول 😅",
    "يا ساتر! شكلك ضيّعت الطريق 😂 جرّب مرة ثانية!",
    "مش مشكلة، حتى البوصلة بتتلخبط أحيانًا! 🤣",
    "لسه في أمل! حاول مرة ثانية 😂"
];


/* =========================
   نظام الأصوات
========================= */

function playSound(fileName) {
    try {
        const audio = new Audio("sounds/" + fileName);
        audio.volume = 0.85;

        audio.play().catch(function() {
            // قد يمنع المتصفح تشغيل الصوت تلقائيًا
        });
    } catch (error) {
        // يستمر الموقع بالعمل حتى لو تعذر تشغيل الصوت
    }
}


/* =========================
   مؤثرات الاحتفال والمرح
========================= */

function addEffectStyles() {
    if (document.getElementById("floatingEffectsStyles")) return;

    const style = document.createElement("style");
    style.id = "floatingEffectsStyles";

    style.textContent = `
        .floating-effects-layer {
            position: fixed;
            inset: 0;
            z-index: 99999;
            pointer-events: none;
            overflow: hidden;
        }

        .floating-effect-item {
            position: absolute;
            bottom: -100px;
            animation: floatEffectUp var(--duration) ease-out forwards;
            animation-delay: var(--delay);
            user-select: none;
            white-space: nowrap;
        }

        .success-balloon,
        .success-confetti,
        .wrong-emoji {
            font-size: var(--size);
        }

        .wrong-title {
            position: absolute;
            top: 42%;
            left: 50%;
            transform: translate(-50%, -50%) scale(.4);
            color: #E53935;
            font-family: Arial, sans-serif;
            font-weight: 1000;
            font-size: clamp(42px, 9vw, 90px);
            text-shadow: 3px 4px 0 white, 0 8px 18px #00000030;
            white-space: nowrap;
            animation: loserPop 1.9s ease forwards;
        }

        .wrong-title.second-wrong {
            color: #7B3FA1;
            animation: bruhPop 1.9s ease forwards;
        }

        .floating-effects-message {
            position: absolute;
            top: 55%;
            left: 50%;
            transform: translateX(-50%);
            background: #F3F8F4;
            color: #173F32;
            border: 2px solid #D6AD68;
            border-radius: 30px;
            padding: 12px 22px;
            font-family: Arial, sans-serif;
            font-weight: bold;
            font-size: clamp(14px, 3vw, 19px);
            text-align: center;
            box-shadow: 0 8px 25px #00000020;
            max-width: 90%;
            animation: messagePop 2.5s ease forwards;
        }

        .floating-effects-message.wrong-message {
            color: #C62828;
            border-color: #E57373;
        }

        .next-destination-button {
            background: #1D5144;
            color: white;
            border: 2px solid #D6AD68;
            border-radius: 10px;
            padding: 12px 22px;
            margin: 6px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: .25s ease;
        }

        .next-destination-button:hover {
            background: #D6AD68;
            color: #24352D;
            transform: translateY(-3px);
        }

        @keyframes floatEffectUp {
            0% {
                transform: translateY(0) rotate(0deg) scale(.7);
                opacity: 0;
            }

            12% {
                opacity: 1;
                transform: translateY(-12vh) rotate(12deg) scale(1);
            }

            50% {
                transform: translateY(-55vh) rotate(-15deg) scale(1.08);
                opacity: 1;
            }

            100% {
                transform: translateY(-115vh) rotate(25deg) scale(.8);
                opacity: 0;
            }
        }

        @keyframes loserPop {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(.3) rotate(-15deg);
            }

            18% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.2) rotate(8deg);
            }

            30% {
                transform: translate(-50%, -50%) scale(1) rotate(-5deg);
            }

            75% {
                opacity: 1;
                transform: translate(-50%, -65%) scale(1) rotate(4deg);
            }

            100% {
                opacity: 0;
                transform: translate(-50%, -100%) scale(.8) rotate(12deg);
            }
        }

        @keyframes bruhPop {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(.2) rotate(18deg);
            }

            20% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.25) rotate(-10deg);
            }

            40% {
                transform: translate(-50%, -50%) scale(.95) rotate(8deg);
            }

            75% {
                opacity: 1;
                transform: translate(-50%, -65%) scale(1.05) rotate(-5deg);
            }

            100% {
                opacity: 0;
                transform: translate(-50%, -100%) scale(.7) rotate(15deg);
            }
        }

        @keyframes messagePop {
            0% {
                opacity: 0;
                margin-top: 25px;
            }

            15%, 75% {
                opacity: 1;
                margin-top: 0;
            }

            100% {
                opacity: 0;
                margin-top: -35px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .floating-effect-item,
            .wrong-title,
            .floating-effects-message {
                animation-duration: .5s !important;
            }
        }
    `;

    document.head.appendChild(style);
}


function getEffectsLayer() {
    let layer = document.querySelector(".floating-effects-layer");

    if (!layer) {
        layer = document.createElement("div");
        layer.className = "floating-effects-layer";
        document.body.appendChild(layer);
    }

    return layer;
}


function createFloatingItem(layer, content, className, left, size, duration, delay) {
    const item = document.createElement("div");

    item.className = "floating-effect-item " + className;
    item.textContent = content;

    item.style.left = left + "%";
    item.style.setProperty("--size", size + "px");
    item.style.setProperty("--duration", duration + "s");
    item.style.setProperty("--delay", delay + "s");

    layer.appendChild(item);

    setTimeout(function() {
        item.remove();
    }, (duration + delay) * 1000 + 500);
}


function showFloatingMessage(layer, message, isWrong) {
    const box = document.createElement("div");

    box.className = "floating-effects-message";

    if (isWrong) {
        box.classList.add("wrong-message");
    }

    box.textContent = message;
    layer.appendChild(box);

    setTimeout(function() {
        box.remove();
    }, 2700);
}


/* =========================
   احتفال الإجابة الصحيحة
========================= */

let lastCelebrationType = -1;

function celebrateCorrectAnswer(message) {
    addEffectStyles();
    playSound("applause.mp3");

    const layer = getEffectsLayer();

    const celebrationTypes = [
        ["🎈", "🎈", "🎈", "🎉", "✨", "🥳", "🎊"],
        ["⭐", "🌟", "✨", "💫", "🌠", "⭐", "✨"],
        ["🎉", "🎊", "🥳", "🎁", "🎉", "🎊", "👏"],
        ["💚", "💛", "💖", "✨", "💚", "💛", "🌟"],
        ["🎆", "🎇", "✨", "🎆", "🌟", "🎇", "💫"]
    ];

    let selectedType = Math.floor(Math.random() * celebrationTypes.length);

    if (selectedType === lastCelebrationType) {
        selectedType = (selectedType + 1) % celebrationTypes.length;
    }

    lastCelebrationType = selectedType;

    celebrationTypes[selectedType].forEach(function(item) {
        createFloatingItem(
            layer,
            item,
            "success-confetti",
            Math.random() * 92 + 3,
            Math.random() * 22 + 25,
            Math.random() * 2 + 3.5,
            Math.random() * 0.7
        );
    });

    showFloatingMessage(layer, message, false);
}


/* =========================
   مؤثر الإجابة الخاطئة
========================= */

function showWrongEffect(message, attemptNumber) {
    addEffectStyles();

    const layer = getEffectsLayer();

    const title = document.createElement("div");
    title.className = "wrong-title";

    if (attemptNumber === 1) {
        title.textContent = "BRUH!😭";
        playSound("bruh.mp3");
    } else {
        title.textContent = "OOF! 🥲";
        title.classList.add("second-wrong");
        playSound("oof.mp3");
    }

    layer.appendChild(title);

    setTimeout(function() {
        title.remove();
    }, 2200);

    const emojis = attemptNumber === 1
        ? ["👎🏻", "Noooo", "👎🏻", "😂", "🙂🙂", "💀"]
        : ["🤦🏻‍♀️", "😒", "🙃", "👎🏻", "wrong", "💀"];

    emojis.forEach(function(emoji) {
        createFloatingItem(
            layer,
            emoji,
            "wrong-emoji",
            Math.random() * 85 + 5,
            Math.random() * 18 + 28,
            Math.random() * 1.5 + 3,
            Math.random() * 0.5
        );
    });

    showFloatingMessage(layer, message, true);
}


/* =========================
   بيانات الجولات السياحية
========================= */

const destinations = {
    petra: {
        name: "البتراء",
        scenes: [
            {
                title: "السيق",
                subtitle: "الطريق إلى قلب المدينة الوردية",
                image: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Petra%2C_Siq%2C_Canyon%2C_Jordan.jpg",
                alt: "السيق في مدينة البتراء",
                question: "ما الذي يميّز السيق؟",
                options: ["ممر صخري ضيق", "بحيرة طبيعية", "قلعة مرتفعة"],
                correct: 0,
                explanation: "السيق ممر صخري طويل يؤدي إلى قلب البتراء وكان المدخل الرئيسي للمدينة."
            },
            {
                title: "الخزنة",
                subtitle: "تحفة معمارية منحوتة في الصخر",
                image: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Treasury_(Al_Khazneh),_Petra.jpg?width=1600",
                alt: "الخزنة في البتراء",
                question: "كيف شُيّدت واجهة الخزنة؟",
                options: ["بُنيت من الخشب", "نُحتت في الصخر", "شُيّدت فوق الماء"],
                correct: 1,
                explanation: "الخزنة واجهة ضخمة نحتها الأنباط في الصخر، وتعد من أشهر معالم البتراء."
            },
            {
                title: "الدير",
                subtitle: "روعة البناء النبطي في أعالي الجبال",
                image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ad_Deir,_Petra.jpg?width=1600",
                alt: "الدير الأثري في البتراء",
                question: "بماذا يتميّز الدير؟",
                options: ["بواجهته الصخرية الضخمة", "بأبراجه الزجاجية", "بشلالاته الطبيعية"],
                correct: 0,
                explanation: "الدير من أكبر معالم البتراء، ويتميز بواجهته الضخمة المنحوتة في الصخر."
            }
        ]
    },

    rum: {
        name: "وادي رم",
        scenes: [
            {
                title: "جبال وادي رم",
                subtitle: "تكوينات صخرية تحكي حكاية الصحراء",
                image: "https://images.squarespace-cdn.com/content/v1/57429fbf3c44d80a9c383454/1558261754044-B9LDVJ2BA36CFHNFQINW/SWA_3237col.jpg",
                alt: "الجبال والتكوينات الصخرية في وادي رم",
                question: "بماذا يشتهر وادي رم؟",
                options: ["جباله وتكويناته الصخرية", "غاباته الكثيفة", "شوارعه الرومانية"],
                correct: 0,
                explanation: "أحسنت! يشتهر وادي رم بجباله الرملية وتكويناته الصخرية المميزة."
            },
            {
                title: "وادي القمر",
                subtitle: "سماء واسعة وصحراء لا تشبه غيرها",
                image: "https://images.squarespace-cdn.com/content/v1/57429fbf3c44d80a9c383454/1558261754044-B9LDVJ2BA36CFHNFQINW/SWA_3237col.jpg",
                alt: "مشهد صحراوي من وادي رم",
                question: "ما اللقب الشائع لوادي رم؟",
                options: ["المدينة الوردية", "وادي القمر", "مدينة الأعمدة"],
                correct: 1,
                explanation: "صحيح! يُعرف وادي رم أيضًا باسم وادي القمر بسبب مناظره الطبيعية الفريدة."
            }
        ]
    },

    ajloun: {
        name: "عجلون",
        scenes: [
            {
                title: "قلعة عجلون",
                subtitle: "شاهد على التاريخ الأيوبي",
                image: "https://www.ammanjo.co/image.php?c=8711823&size=&token=ac45152394c42db47b4134c8c52dbf84",
                alt: "قلعة عجلون التاريخية",
                question: "إلى أي عصر تعود قلعة عجلون؟",
                options: ["العصر الأيوبي", "العصر الحديث", "العصر الفرعوني"],
                correct: 0,
                explanation: "إجابة رائعة! تعود قلعة عجلون إلى العصر الأيوبي."
            },
            {
                title: "غابات عجلون",
                subtitle: "مساحات خضراء وطبيعة هادئة",
                image: "https://img.rezdy.com/PRODUCT_IMAGE/198709/Ajloun_Forest_Reserve_e1551353632193.jpg",
                alt: "الطبيعة والغابات في عجلون",
                question: "بماذا تشتهر طبيعة عجلون؟",
                options: ["الكثبان الرملية", "الغابات والمساحات الخضراء", "الشواطئ المالحة"],
                correct: 1,
                explanation: "ممتاز! عجلون من المناطق الأردنية المعروفة بغاباتها وطبيعتها الخضراء."
            }
        ]
    },

    jerash: {
        name: "جرش",
        scenes: [
            {
                title: "الساحة البيضاوية",
                subtitle: "معلم روماني بارز في قلب جرش",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Oval_plaza_in_Jerash.jpg/1280px-Oval_plaza_in_Jerash.jpg",
                alt: "الساحة البيضاوية في جرش",
                question: "ما الحضارة التي تشتهر بها آثار جرش؟",
                options: ["الحضارة الرومانية", "الحضارة الصينية", "حضارة المايا"],
                correct: 0,
                explanation: "صحيح! تضم جرش آثارًا رومانية مميزة ما زالت شاهدة على تاريخها."
            },
            {
                title: "شارع الأعمدة",
                subtitle: "طريق أثري بين أعمدة التاريخ",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Oval_plaza_in_Jerash.jpg/1280px-Oval_plaza_in_Jerash.jpg",
                alt: "الآثار والأعمدة الرومانية في جرش",
                question: "أي معلم أثري تشتهر به جرش؟",
                options: ["شارع الأعمدة", "برج إيفل", "الأهرامات"],
                correct: 0,
                explanation: "يا سلام! شارع الأعمدة من أشهر معالم جرش الأثرية."
            }
        ]
    },

    deadsea: {
        name: "البحر الميت",
        scenes: [
            {
                title: "مياه البحر الميت",
                subtitle: "ظاهرة طبيعية مميزة",
                image: "https://cdn.kimkim.com/files/a/images/d2ba354452e5bdfd92f5649314b11f12c4cbbb63/big-79d0ca317edffdd24baadc33a06262fa.jpg",
                alt: "البحر الميت في الأردن",
                question: "ما الذي يميز مياه البحر الميت؟",
                options: ["انخفاض نسبة الأملاح", "ارتفاع نسبة الملوحة", "أنها مياه عذبة"],
                correct: 1,
                explanation: "إجابة صحيحة! يتميز البحر الميت بارتفاع نسبة الأملاح في مياهه."
            },
            {
                title: "أخفض منطقة",
                subtitle: "موقع جغرافي فريد",
                image: "https://cdn.kimkim.com/files/a/images/d2ba354452e5bdfd92f5649314b11f12c4cbbb63/big-79d0ca317edffdd24baadc33a06262fa.jpg",
                alt: "منظر طبيعي للبحر الميت",
                question: "بماذا يُعرف موقع البحر الميت جغرافيًا؟",
                options: ["من أخفض المناطق على سطح اليابسة", "أعلى قمة جبلية", "أكبر غابة في الأردن"],
                correct: 0,
                explanation: "ممتاز! يقع البحر الميت في أخفض منطقة على سطح اليابسة."
            }
        ]
    },

    ummqais: {
        name: "أم قيس",
        scenes: [
            {
                title: "جدارا القديمة",
                subtitle: "حكاية مدينة أثرية في شمال الأردن",
                image: "https://imgy.pro/jordannews/993x560/1220222111119441821475.jpg",
                alt: "الآثار القديمة في أم قيس",
                question: "ما الاسم التاريخي المرتبط بأم قيس؟",
                options: ["جدارا", "تدمر", "بابل"],
                correct: 0,
                explanation: "أحسنت! أم قيس هي الموقع الذي يضم آثار مدينة جدارا القديمة."
            },
            {
                title: "إطلالة أم قيس",
                subtitle: "آثار قديمة ومناظر طبيعية واسعة",
                image: "https://imgy.pro/jordannews/993x560/1220222111119441821475.jpg",
                alt: "إطلالة أم قيس الطبيعية",
                question: "في أي جزء من الأردن تقع أم قيس؟",
                options: ["جنوب الأردن", "شمال الأردن", "وسط الصحراء الجنوبية"],
                correct: 1,
                explanation: "رائع! تقع أم قيس في شمال الأردن وتتميز بإطلالاتها الطبيعية الجميلة."
            }
        ]
    }
};


/* =========================
   حالة الجولات والتقدم
========================= */

let currentDestination = "petra";
let currentSceneIndex = 0;

const destinationOrder = [
    "petra",
    "rum",
    "ajloun",
    "jerash",
    "deadsea",
    "ummqais"
];

const destinationProgress = {};
const wrongAttempts = {};

Object.keys(destinations).forEach(function(key) {
    destinationProgress[key] =
        new Array(destinations[key].scenes.length).fill(null);

    wrongAttempts[key] =
        new Array(destinations[key].scenes.length).fill(0);
});


/* =========================
   زر الوجهة التالية
========================= */

function setupNextDestinationButton() {
    const completeBox = document.getElementById("tourComplete");

    if (!completeBox) return;

    let nextButton = document.getElementById("nextDestinationButton");

    if (!nextButton) {
        nextButton = document.createElement("button");
        nextButton.id = "nextDestinationButton";
        nextButton.type = "button";
        nextButton.textContent = "الوجهة التالية ←";
        nextButton.className = "next-destination-button";

        const restartButton =
            completeBox.querySelector('[onclick*="restartDestination"]') ||
            Array.from(completeBox.querySelectorAll("button")).find(function(button) {
                return button.textContent.includes("إعادة الجولة");
            });

        if (restartButton) {
            restartButton.insertAdjacentElement("afterend", nextButton);
        } else {
            completeBox.appendChild(nextButton);
        }
    }

    nextButton.onclick = goToNextDestination;
}


function updateNextDestinationButton() {
    const nextButton = document.getElementById("nextDestinationButton");

    if (!nextButton) return;

    const currentIndex = destinationOrder.indexOf(currentDestination);

    nextButton.style.display =
        currentIndex < destinationOrder.length - 1 ? "inline-block" : "none";
}


function goToNextDestination() {
    const currentIndex = destinationOrder.indexOf(currentDestination);

    if (currentIndex === -1) return;

    const nextDestination = destinationOrder[currentIndex + 1];

    if (!nextDestination) return;

    selectDestination(nextDestination);

    const journeySection = document.getElementById("journey");

    if (journeySection) {
        journeySection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


/* =========================
   اختيار وجهة سياحية
========================= */

function selectDestination(destination, button) {
    if (!destinations[destination]) return;

    currentDestination = destination;
    currentSceneIndex = 0;

    document.querySelectorAll(".destination-button").forEach(function(item) {
        item.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    } else {
        const selectedButton = document.querySelector(
            '.destination-button[onclick*="' + destination + '"]'
        );

        if (selectedButton) {
            selectedButton.classList.add("active");
        }
    }

    const completeBox = document.getElementById("tourComplete");

    if (completeBox) {
        completeBox.classList.remove("show");
    }

    updateTourScene();
}


/* =========================
   عرض المحطة الحالية
========================= */

function updateTourScene() {
    const destination = destinations[currentDestination];

    if (!destination) return;

    const scene = destination.scenes[currentSceneIndex];

    if (!scene) return;

    const tourImage = document.getElementById("tourImage");

    if (tourImage) {
        tourImage.style.opacity = "0.3";

        tourImage.onload = function() {
            tourImage.style.opacity = "1";
        };

        tourImage.onerror = function() {
            tourImage.style.opacity = "1";
            tourImage.alt = "تعذر تحميل الصورة. تحقق من اتصال الإنترنت.";
        };

        tourImage.src = scene.image;
        tourImage.alt = scene.alt;
    }

    const tourTitle = document.getElementById("tourTitle");
    const tourSubtitle = document.getElementById("tourSubtitle");
    const tourStep = document.getElementById("tourStep");
    const challengeQuestion = document.getElementById("challengeQuestion");

    if (tourTitle) tourTitle.textContent = scene.title;
    if (tourSubtitle) tourSubtitle.textContent = scene.subtitle;

    if (tourStep) {
        tourStep.textContent =
            "المحطة " + (currentSceneIndex + 1) +
            " من " + destination.scenes.length;
    }

    if (challengeQuestion) {
        challengeQuestion.textContent = scene.question;
    }

    renderTourOptions();
    updateTourRoute();
    updateTourProgress();
    updateTourControls();
}


/* =========================
   عرض خيارات السؤال
========================= */

function renderTourOptions() {
    const scene = destinations[currentDestination].scenes[currentSceneIndex];
    const answer = destinationProgress[currentDestination][currentSceneIndex];
    const optionsContainer = document.getElementById("challengeOptions");

    if (!optionsContainer) return;

    optionsContainer.innerHTML = "";

    scene.options.forEach(function(option, index) {
        const button = document.createElement("button");

        button.className = "challenge-option";
        button.textContent = option;

        button.onclick = function() {
            checkTourAnswer(index);
        };

        if (answer !== null) {
            button.disabled = true;

            if (index === scene.correct) {
                button.classList.add("correct");
            }

            if (index === answer && answer !== scene.correct) {
                button.classList.add("wrong");
            }
        }

        optionsContainer.appendChild(button);
    });

    const feedback = document.getElementById("challengeFeedback");

    if (feedback) {
        if (answer !== null) {
            feedback.textContent = scene.explanation + " 🎉";
            feedback.className = "challenge-feedback success";
        } else {
            feedback.textContent = "اختر إجابتك واكتشف إذا كنت مستكشفًا بارعًا!";
            feedback.className = "challenge-feedback";
        }
    }
}


/* =========================
   التحقق من الإجابة
========================= */

function checkTourAnswer(selectedAnswer) {
    const scene = destinations[currentDestination].scenes[currentSceneIndex];
    const progress = destinationProgress[currentDestination];

    if (progress[currentSceneIndex] !== null) return;

    const feedback = document.getElementById("challengeFeedback");
    const buttons = document.querySelectorAll(".challenge-option");

    buttons.forEach(function(button) {
        button.classList.remove("wrong");
    });

    if (selectedAnswer === scene.correct) {
        progress[currentSceneIndex] = selectedAnswer;

        buttons[selectedAnswer].classList.add("correct");

        buttons.forEach(function(button) {
            button.disabled = true;
        });

        const randomMessage =
            correctMessages[Math.floor(Math.random() * correctMessages.length)];

        if (feedback) {
            feedback.textContent = randomMessage + " " + scene.explanation;
            feedback.className = "challenge-feedback success";
        }

        celebrateCorrectAnswer(randomMessage);

        updateTourProgress();
        updateTourRoute();
        updateTourControls();

    } else {
        buttons[selectedAnswer].classList.add("wrong");

        wrongAttempts[currentDestination][currentSceneIndex]++;

        const attemptNumber =
            wrongAttempts[currentDestination][currentSceneIndex];

        const randomMessage =
            wrongMessages[Math.floor(Math.random() * wrongMessages.length)];

        if (feedback) {
            feedback.textContent = randomMessage;
            feedback.className = "challenge-feedback error";
        }

        showWrongEffect(randomMessage, attemptNumber);
    }
}


/* =========================
   تحديث مسار الجولة
========================= */

function updateTourRoute() {
    const destination = destinations[currentDestination];
    const route = document.getElementById("tourRoute");

    if (!route) return;

    route.innerHTML = "";

    destination.scenes.forEach(function(scene, index) {
        const stop = document.createElement("div");

        stop.className = "route-stop";

        if (index === currentSceneIndex) {
            stop.classList.add("active");
        }

        if (destinationProgress[currentDestination][index] !== null) {
            stop.classList.add("completed");
        }

        const number = document.createElement("span");
        number.textContent = index + 1;

        const name = document.createElement("p");
        name.textContent = scene.title;

        stop.appendChild(number);
        stop.appendChild(name);

        route.appendChild(stop);

        if (index < destination.scenes.length - 1) {
            const line = document.createElement("div");
            line.className = "route-line";
            route.appendChild(line);
        }
    });
}


/* =========================
   تحديث شريط التقدم
========================= */

function updateTourProgress() {
    const progress = destinationProgress[currentDestination];

    const completedCount =
        progress.filter(answer => answer !== null).length;

    const total = destinations[currentDestination].scenes.length;
    const percentage = (completedCount / total) * 100;

    const progressFill = document.getElementById("tourProgressFill");
    const progressText = document.getElementById("tourProgressText");

    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }

    if (progressText) {
        progressText.textContent =
            "أنجزت " + completedCount + " من " + total + " محطات";
    }
}


/* =========================
   أزرار التنقل
========================= */

function updateTourControls() {
    const progress = destinationProgress[currentDestination];
    const total = destinations[currentDestination].scenes.length;
    const isAnswered = progress[currentSceneIndex] !== null;

    const previousButton = document.getElementById("tourPrevious");
    const nextButton = document.getElementById("tourNext");

    if (previousButton) {
        previousButton.disabled = currentSceneIndex === 0;
    }

    if (nextButton) {
        nextButton.disabled = !isAnswered;

        nextButton.textContent =
            currentSceneIndex === total - 1 ? "إنهاء الجولة" : "المحطة التالية";
    }
}


/* =========================
   الانتقال بين المحطات
========================= */

function changeTourScene(direction) {
    const destination = destinations[currentDestination];
    const progress = destinationProgress[currentDestination];
    const total = destination.scenes.length;

    if (direction > 0 && progress[currentSceneIndex] === null) return;

    const nextIndex = currentSceneIndex + direction;

    if (nextIndex < 0) return;

    if (nextIndex >= total) {
        if (progress.every(answer => answer !== null)) {
            showTourComplete();
        }

        return;
    }

    currentSceneIndex = nextIndex;

    const completeBox = document.getElementById("tourComplete");

    if (completeBox) {
        completeBox.classList.remove("show");
    }

    updateTourScene();
}


/* =========================
   شاشة إكمال الجولة
========================= */

function showTourComplete() {
    const destination = destinations[currentDestination];

    const completeTitle = document.getElementById("completeTitle");
    const completeDescription = document.getElementById("completeDescription");
    const completeBox = document.getElementById("tourComplete");

    if (completeTitle) {
        completeTitle.textContent =
            "أحسنت! اكتشفت " + destination.name;
    }

    if (completeDescription) {
        completeDescription.textContent =
            "أنهيت جميع محطات " + destination.name +
            " بنجاح! استمر في اكتشاف باقي كنوز الأردن.";
    }

    setupNextDestinationButton();
    updateNextDestinationButton();

    if (completeBox) {
        completeBox.classList.add("show");
    }

    celebrateCorrectAnswer("يا سلام! أنهيت الجولة كاملة! 🏆");
}


/* =========================
   إعادة الجولة الحالية
========================= */

function restartDestination() {
    destinationProgress[currentDestination] =
        new Array(destinations[currentDestination].scenes.length).fill(null);

    wrongAttempts[currentDestination] =
        new Array(destinations[currentDestination].scenes.length).fill(0);

    currentSceneIndex = 0;

    const completeBox = document.getElementById("tourComplete");

    if (completeBox) {
        completeBox.classList.remove("show");
    }

    updateTourScene();
}


/* =========================
   تهيئة الموقع
========================= */

document.addEventListener("DOMContentLoaded", function() {
    addEffectStyles();
    setupNextDestinationButton();
    selectDestination("petra");
});
