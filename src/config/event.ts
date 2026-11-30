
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
        time: "09:30 Uhr",
        price: "40 €",
        location: "Fohlenweide 1",
        address: "36145 Hofbieber, Deutschland",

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
        phone: "Telefonnummer",
        age: "Alter *",
        church: "Gemeinde / Jugendgruppe *",
        city: "Stadt *",
        country: "Land *",

        firstNamePlaceholder: "Dein Vorname",
        lastNamePlaceholder: "Dein Nachname",
        emailPlaceholder: "name@example.com",
        phonePlaceholder: "+49 123 456789 (optional)",
        agePlaceholder: "18",
        churchPlaceholder: "Deine Gemeinde",
        cityPlaceholder: "Deine Stadt",
        countryPlaceholder: "Dein Land",

        submitButton: "Jetzt anmelden →",
        formNotice:
            "Teilnahmebeitrag: 40 € pro Person. Bitte bis zum 15.12.2026 bezahlen.",

        successTitle: "Vielen Dank! 🎉",
        successDescription:
            "Deine Anmeldung wurde erfolgreich gespeichert. Wir freuen uns auf dich!",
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
        time: "9:30 AM",
        price: "€40",
        location: "Fohlenweide 1",
        address: "36145 Hofbieber, Deutschland",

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
        phone: "Phone number",
        age: "Age *",
        church: "Church / Youth group *",
        city: "City *",
        country: "Country *",

        firstNamePlaceholder: "Your first name",
        lastNamePlaceholder: "Your last name",
        emailPlaceholder: "name@example.com",
        phonePlaceholder: "+44 123 456789 (optional)",
        agePlaceholder: "18",
        churchPlaceholder: "Your church",
        cityPlaceholder: "Your city",
        countryPlaceholder: "Your country",

        submitButton: "Register now →",
        formNotice:
            "Participation fee: €40 per person. Please pay by 15 December 2026.",

        successTitle: "Thank you! 🎉",
        successDescription:
            "Your registration has been successfully saved. We look forward to seeing you!",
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
        time: "09:30",
        price: "40 €",
        location: "Fohlenweide 1",
        address: "36145 Hofbieber, Deutschland",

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
        phone: "Телефон",
        age: "Возраст *",
        church: "Церковь / Молодёжная группа *",
        city: "Город *",
        country: "Страна *",

        firstNamePlaceholder: "Твоё имя",
        lastNamePlaceholder: "Твоя фамилия",
        emailPlaceholder: "name@example.com",
        phonePlaceholder: "+49 123 456789 (необязательно)",
        agePlaceholder: "18",
        churchPlaceholder: "Название церкви",
        cityPlaceholder: "Твой город",
        countryPlaceholder: "Твоя страна",

        submitButton: "Зарегистрироваться →",
        formNotice:
            "Взнос за участие — 40 € с человека. Просьба оплатить до 15.12.2026.",

        successTitle: "Спасибо! 🎉",
        successDescription:
            "Твоя регистрация успешно сохранена. Будем рады видеть тебя!",
        backToForm: "Назад к форме",

        scrollText: "ПРОКРУТИ ВНИЗ ↓",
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
        time: "09:30",
        price: "40 €",
        location: "Fohlenweide 1",
        address: "36145 Hofbieber, Deutschland",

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
        phonePlaceholder: "+380 98 123 4567 (необов'язково)",
        agePlaceholder: "18",
        churchPlaceholder: "Назва церкви",
        cityPlaceholder: "Твоє місто",
        countryPlaceholder: "Твоя країна",

        submitButton: "Зареєструватися →",
        formNotice:
            "Внесок за участь — 40 € з особи. Просимо сплатити до 15.12.2026.",

        successTitle: "Дякуємо! 🎉",
        successDescription:
            "Твою реєстрацію успішно збережено. З нетерпінням чекаємо на тебе!",
        backToForm: "Повернутися до форми",

        scrollText: "ГОРТАЙ НИЖЧЕ ↓",
    },
};

// ==========================================
// CHRISTMAS EVENT SCHEDULE
// ==========================================

export type ScheduleItem = {
    time: string;
    title: string;
};

export const eventSchedule: Record<Language, ScheduleItem[]> = {
    de: [
        {
            time: "09:30",
            title: "Ankunft der Jugendlichen",
        },
        {
            time: "10:00",
            title: "Frühstück und allgemeine Informationen",
        },
        {
            time: "11:00",
            title: "Weihnachtlicher Jugendgottesdienst",
        },
        {
            time: "14:30",
            title: "Mittagessen und Gemeinschaft",
        },
        {
            time: "16:00",
            title: "Festliches Programm und Gemeinschaft",
        },
        {
            time: "18:30",
            title: "Rückblick, Dank an Gott und Abschlussgebet",
        },
        {
            time: "19:00",
            title: "Festliches Abendessen und Abreise",
        },
    ],

    en: [
        {
            time: "09:30",
            title: "Youth arrival and gathering",
        },
        {
            time: "10:00",
            title: "Breakfast and general information",
        },
        {
            time: "11:00",
            title: "Christmas youth service",
        },
        {
            time: "14:30",
            title: "Lunch and fellowship",
        },
        {
            time: "16:00",
            title: "Festive program and fellowship",
        },
        {
            time: "18:30",
            title: "Closing reflections, thanksgiving to God and final prayer",
        },
        {
            time: "19:00",
            title: "Festive dinner and departure",
        },
    ],

    ru: [
        {
            time: "09:30",
            title: "Сбор молодёжи",
        },
        {
            time: "10:00",
            title: "Завтрак и общая информация",
        },
        {
            time: "11:00",
            title: "Рождественское молодёжное служение",
        },
        {
            time: "14:30",
            title: "Обед и общение",
        },
        {
            time: "16:00",
            title: "Праздничная программа и общение",
        },
        {
            time: "18:30",
            title: "Подведение итогов, благодарение Богу и заключительная молитва",
        },
        {
            time: "19:00",
            title: "Праздничный ужин и отъезд молодёжи",
        },
    ],

    uk: [
        {
            time: "09:30",
            title: "Збір молоді",
        },
        {
            time: "10:00",
            title: "Сніданок та загальна інформація",
        },
        {
            time: "11:00",
            title: "Різдвяне молодіжне служіння",
        },
        {
            time: "14:30",
            title: "Обід та спілкування",
        },
        {
            time: "16:00",
            title: "Святкова програма, спілкування",
        },
        {
            time: "18:30",
            title: "Підведення підсумків, подяка Богові та завершальна молитва",
        },
        {
            time: "19:00",
            title: "Святкова вечеря та від'їзд молоді",
        },
    ],
};
