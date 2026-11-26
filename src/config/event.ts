export type Language = "de" | "en" | "ru" | "uk";

type EventContent = {
    brand: string;
    cardTitle: string;
    cardSubtitle: string;

    eyebrow: string;
    title: string;
    description: string;

    registrationButton: string;

    date: string;
    time: string;
    price: string;
    location: string;
    address: string;

    aboutEyebrow: string;
    aboutTitle: string;
    aboutDescription: string;

    detailsDateLabel: string;
    detailsTimeLabel: string;
    detailsPriceLabel: string;
    detailsLocationLabel: string;

    registrationEyebrow: string;
    registrationTitle: string;
    registrationDescription: string;

    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    age: string;
    church: string;
    city: string;
    country: string;

    firstNamePlaceholder: string;
    lastNamePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    agePlaceholder: string;
    churchPlaceholder: string;
    cityPlaceholder: string;
    countryPlaceholder: string;

    submitButton: string;
    formNotice: string;

    successTitle: string;
    successDescription: string;
    backToForm: string;

    scrollText: string;
};

export const eventContent: Record<Language, EventContent> = {
    de: {
        brand: "YOUTH",
        cardTitle: "WEIHNACHTS-JUGENDTREFFEN",
        cardSubtitle: "YOU ARE INVITED",

        eyebrow: "DU BIST EINGELADEN",
        title: "Weihnachtliche Gemeinschaft für Jugendliche.",
        description:
            "Ein besonderer Tag mit Gemeinschaft, Glauben, Wärme und echter Freude. Wir freuen uns darauf, dich am 26.12.2026 zu sehen.",

        registrationButton: "Zur Anmeldung",

        date: "26.12.2026",
        time: "11:00 Uhr",
        price: "40 €",
        location: "Jugendtreffen",
        address: "",

        aboutEyebrow: "GEMEINSAM ERLEBEN",
        aboutTitle: "Ein weihnachtliches Treffen, das verbindet.",
        aboutDescription:
            "Freu dich auf eine warme Weihnachtsatmosphäre, neue Begegnungen, gemeinsame Zeit und inspirierende Gespräche.",

        detailsDateLabel: "DATUM",
        detailsTimeLabel: "UHRZEIT",
        detailsPriceLabel: "PREIS",
        detailsLocationLabel: "ORT",

        registrationEyebrow: "DEIN PLATZ WARTET AUF DICH",
        registrationTitle: "Jetzt anmelden",
        registrationDescription:
            "Wir freuen uns, dass du dabei sein möchtest!",

        firstName: "Vorname *",
        lastName: "Nachname *",
        email: "E-Mail-Adresse *",
        phone: "Telefonnummer *",
        age: "Alter *",
        church: "Gemeinde / Jugendgruppe *",
        city: "Stadt *",
        country: "Land *",

        firstNamePlaceholder: "Dein Vorname",
        lastNamePlaceholder: "Dein Nachname",
        emailPlaceholder: "name@example.com",
        phonePlaceholder: "+49 123 456789",
        agePlaceholder: "18",
        churchPlaceholder: "Deine Gemeinde",
        cityPlaceholder: "Deine Stadt",
        countryPlaceholder: "Dein Land",

        submitButton: "Jetzt anmelden →",
        formNotice:
            "Testmodus: Es werden noch keine Daten gespeichert.",

        successTitle: "Vielen Dank! 🎉",
        successDescription:
            "Das Testformular wurde ausgefüllt. Deine Anmeldung wurde noch nicht gespeichert.",
        backToForm: "Zurück zum Formular",

        scrollText: "NACH UNTEN SCROLLEN ↓",
    },

    en: {
        brand: "YOUTH",
        cardTitle: "CHRISTMAS YOUTH GATHERING",
        cardSubtitle: "YOU ARE INVITED",

        eyebrow: "YOU ARE INVITED",
        title: "A Christmas gathering for youth.",
        description:
            "A special day filled with community, faith, warmth and real joy. We are excited to see you on 26.12.2026.",

        registrationButton: "Register now",

        date: "26.12.2026",
        time: "11:00 AM",
        price: "€40",
        location: "Youth Gathering",
        address: "",

        aboutEyebrow: "EXPERIENCE TOGETHER",
        aboutTitle: "A Christmas event that brings people together.",
        aboutDescription:
            "Look forward to a warm Christmas atmosphere, new friendships, meaningful moments and inspiring conversations.",

        detailsDateLabel: "DATE",
        detailsTimeLabel: "TIME",
        detailsPriceLabel: "PRICE",
        detailsLocationLabel: "LOCATION",

        registrationEyebrow: "YOUR PLACE IS WAITING FOR YOU",
        registrationTitle: "Register now",
        registrationDescription:
            "We are happy that you want to join us!",

        firstName: "First name *",
        lastName: "Last name *",
        email: "Email address *",
        phone: "Phone number *",
        age: "Age *",
        church: "Church / Youth group *",
        city: "City *",
        country: "Country *",

        firstNamePlaceholder: "Your first name",
        lastNamePlaceholder: "Your last name",
        emailPlaceholder: "name@example.com",
        phonePlaceholder: "+44 123 456789",
        agePlaceholder: "18",
        churchPlaceholder: "Your church",
        cityPlaceholder: "Your city",
        countryPlaceholder: "Your country",

        submitButton: "Register now →",
        formNotice:
            "Test mode: No data is being saved yet.",

        successTitle: "Thank you! 🎉",
        successDescription:
            "The test form has been completed. Your registration has not been saved yet.",
        backToForm: "Back to form",

        scrollText: "SCROLL DOWN ↓",
    },

    ru: {
        brand: "YOUTH",
        cardTitle: "РОЖДЕСТВЕНСКАЯ МОЛОДЁЖНАЯ ВСТРЕЧА",
        cardSubtitle: "YOU ARE INVITED",

        eyebrow: "ТЫ ПРИГЛАШЁН",
        title: "Рождественская встреча для молодёжи.",
        description:
            "Особенный день с общением, верой, теплом и настоящей радостью. Будем рады видеть тебя 26.12.2026.",

        registrationButton: "Перейти к регистрации",

        date: "26.12.2026",
        time: "11:00",
        price: "40 €",
        location: "Молодёжная встреча",
        address: "",

        aboutEyebrow: "ПРОВЕДЁМ ВРЕМЯ ВМЕСТЕ",
        aboutTitle: "Рождественская встреча, которая объединяет.",
        aboutDescription:
            "Тебя ждёт тёплая рождественская атмосфера, новые знакомства, общение и вдохновляющие беседы.",

        detailsDateLabel: "ДАТА",
        detailsTimeLabel: "ВРЕМЯ",
        detailsPriceLabel: "СТОИМОСТЬ",
        detailsLocationLabel: "МЕСТО",

        registrationEyebrow: "ТВОЁ МЕСТО ЖДЁТ ТЕБЯ",
        registrationTitle: "Регистрация",
        registrationDescription:
            "Мы рады, что ты хочешь быть с нами!",

        firstName: "Имя *",
        lastName: "Фамилия *",
        email: "Электронная почта *",
        phone: "Телефон *",
        age: "Возраст *",
        church: "Церковь / Молодёжная группа *",
        city: "Город *",
        country: "Страна *",

        firstNamePlaceholder: "Твоё имя",
        lastNamePlaceholder: "Твоя фамилия",
        emailPlaceholder: "name@example.com",
        phonePlaceholder: "+49 123 456789",
        agePlaceholder: "18",
        churchPlaceholder: "Название церкви",
        cityPlaceholder: "Твой город",
        countryPlaceholder: "Твоя страна",

        submitButton: "Зарегистрироваться →",
        formNotice:
            "Тестовый режим: данные пока не сохраняются.",

        successTitle: "Спасибо! 🎉",
        successDescription:
            "Тестовая форма заполнена. Регистрация пока ещё не сохранена.",
        backToForm: "Назад к форме",

        scrollText: "ПРОКРУТИТЕ ВНИЗ ↓",
    },

    uk: {
        brand: "YOUTH",
        cardTitle: "НАРОДЖЕНИЙ, ЩОБ СПАСАТИ!",
        cardSubtitle: "ТИ ЗАПРОШЕНИЙ",

        eyebrow: "ТИ ЗАПРОШЕНИЙ",
        title: "Різдвяна молодіжна зустріч",
        description:
            "Особливий день спілкування, віри, тепла та справжньої радості. " +
            "Чекаємо на тебе 26 грудня 2026 року!",

        registrationButton: "Зареєструватися",

        date: "26.12.2026",
        time: "11:00",
        price: "40 €",
        location: "Молодіжна зустріч",
        address: "",

        aboutEyebrow: "РІЗДВО 2026",
        aboutTitle: "Народжений, щоб Спасати!",
        aboutDescription:
            "Запрошуємо тебе на особливу різдвяну зустріч! " +
            "На тебе чекають молодіжне служіння, святкова програма, " +
            "нові знайомства та тепле спілкування.",

        detailsDateLabel: "ДАТА",
        detailsTimeLabel: "ЧАС",
        detailsPriceLabel: "ВНЕСОК",
        detailsLocationLabel: "МІСЦЕ",

        registrationEyebrow: "ЧЕКАЄМО НА ТЕБЕ",
        registrationTitle: "Реєстрація",
        registrationDescription:
            "Ми раді, що ти хочеш бути з нами!",

        firstName: "Ім'я *",
        lastName: "Прізвище *",
        email: "Електронна пошта *",
        phone: "Номер телефону",
        age: "Вік *",
        church: "Церква / Молодіжна група *",
        city: "Місто *",
        country: "Країна *",

        firstNamePlaceholder: "Твоє ім'я",
        lastNamePlaceholder: "Твоє прізвище",
        emailPlaceholder: "name@example.com",
        phonePlaceholder: "+380 98 123 4567",
        agePlaceholder: "18",
        churchPlaceholder: "Назва церкви",
        cityPlaceholder: "Твоє місто",
        countryPlaceholder: "Твоя країна",

        submitButton: "Зареєструватися →",
        formNotice:
            "Матеріальний внесок — 40 € з особи. " +
            "Прохання передати кошти до 21.12.2026.",

        successTitle: "Дякуємо! 🎉",
        successDescription:
            "Твою заявку успішно отримано.",
        backToForm: "Повернутися до форми",

        scrollText: "ГОРТАЙ НИЖЧЕ ↓",
    },

};