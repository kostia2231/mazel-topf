import type { RouteKey, Language } from "./config";
import { giftCardUrl, orderOnlineUrl, reservationUrl } from "../data/restaurant";

export type NavItem =
    | { route: RouteKey; label: string }
    | { url: string; label: string };

export const isExternal = (
    item: NavItem,
): item is { url: string; label: string } => "url" in item;

interface UiText {
    htmlLang: string;
    navigation: NavItem[];
    secondaryNavigation: NavItem[];
    drawerNavigation: NavItem[];
    drawerOrderOnline: { url: string; label: string };
    footerLinks: NavItem[];
    legalLinks: NavItem[];
    header: {
        mainNavigation: string;
        navigation: string;
        openMenu: string;
        closeMenu: string;
        toHome: string;
        reservation: string;
        hideReservation: string;
        switchLanguage: string;
        extras: string;
    };
    footer: {
        openingHours: string;
        directions: string;
        links: string;
        newsletter: string;
        emailPlaceholder: string;
        emailLabel: string;
        submit: string;
        successText: string;
        errorText: string;
    };
    cookies: {
        settings: string;
        text: string;
        moreInfo: string;
        necessary: string;
        statistics: string;
        marketing: string;
        acceptAll: string;
        save: string;
        reject: string;
    };
    banner: { home: string };
    menu: {
        title: string;
        description: string;
        lunchSpecial: string;
        lunchHours: string;
        vegetarian: string;
        addOn: string;
    };
    contact: {
        title: string;
        description: string;
        address: string;
        openingHours: string;
        name: string;
        email: string;
        message: string;
        submit: string;
        map: string;
        successTitle: string;
        successText: string;
        errorText: string;
    };
    eventBooking: {
        title: string;
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        message: string;
        submit: string;
        close: string;
        successTitle: string;
        successText: string;
        errorText: string;
    };
    reviews: {
        previous: string;
        next: string;
        show: (position: number) => string;
        stars: (count: number) => string;
    };
    dishes: {
        viewOnMenu: (name: string) => string;
        previous: string;
        next: string;
    };
    images: {
        hero: string;
        dishesFromAbove: string;
        facade: string;
        challah: string;
        terrace: string;
        tableWithBeer: string;
        laidTable: string;
        interiorLamp: string;
        tableMezze: string;
        chickenRisotto: string;
        falafelPlate: string;
        aubergineBeetroot: string;
        pitaInPaper: string;
        tableWithMatzo: string;
        cateringBanner: string;
        cocktail: string;
        cateringFormats: [string, string, string];
        salmonSalad: string;
        aubergineCouscous: string;
        ribsSalsa: string;
        seaBream: string;
        banner: (page: string) => string;
        dish: (position: number) => string;
        tiles: [string, string, string, string, string];
    };
    notFound: {
        title: string;
        text: string;
        cta: string;
    };
    pageTitles: {
        home: string;
        about: string;
        aboutDescription: string;
        catering: string;
        cateringDescription: string;
    };
}

export const ui: Record<Language, UiText> = {
    de: {
        htmlLang: "de",
        navigation: [
            { url: orderOnlineUrl, label: "Bestellen" },
            { route: "menu", label: "Speisekarte" },
            { route: "catering", label: "Catering" },
        ],
        secondaryNavigation: [
            { url: giftCardUrl, label: "Gutschein" },
            { route: "about", label: "Über Uns" },
            { route: "contact", label: "Kontakt" },
        ],
        drawerNavigation: [
            { route: "menu", label: "Speisekarte" },
            { route: "catering", label: "Catering" },
            { route: "about", label: "Über Uns" },
            { route: "contact", label: "Kontakt" },
            { url: giftCardUrl, label: "Gutschein" },
        ],
        drawerOrderOnline: { url: orderOnlineUrl, label: "Bestellen" },
        footerLinks: [
            { url: reservationUrl("de"), label: "Tisch reservieren" },
            { url: orderOnlineUrl, label: "Wolt Bestellen" },
            { url: giftCardUrl, label: "Gutschein" },
            { route: "catering", label: "Catering" },
            { route: "contact", label: "Kontakt" },
        ],
        legalLinks: [
            { route: "privacy", label: "Datenschutzhinweise" },
            { route: "imprint", label: "Impressum" },
        ],
        header: {
            mainNavigation: "Hauptnavigation",
            navigation: "Navigation",
            openMenu: "Menü öffnen",
            closeMenu: "Menü schließen",
            toHome: "Zur Startseite",
            reservation: "Tisch reservieren",
            hideReservation: "Reservierung ausblenden",
            switchLanguage: "Sprache wechseln",
            extras: "Weitere Angebote",
        },
        footer: {
            openingHours: "Öffnungszeiten",
            directions: "So finden Sie uns",
            links: "Links",
            newsletter: "Aktuelles & Veranstaltungen",
            emailPlaceholder: "Email",
            emailLabel: "E-Mail-Adresse",
            submit: "Subscribe",
            successText:
                "Danke! Bitte bestätigen Sie die Anmeldung per E-Mail.",
            errorText:
                "Die Anmeldung hat nicht geklappt. Bitte versuchen Sie es erneut.",
        },
        cookies: {
            settings: "Cookies",
            text:
                "Diese Website benutzt Cookies, die für den technischen Betrieb der Website " +
                "erforderlich sind und stets gesetzt werden. Andere Cookies, um Inhalte und " +
                "Anzeigen zu personalisieren und die Zugriffe auf unsere Website zu " +
                "analysieren, werden nur mit Ihrer Zustimmung gesetzt. Außerdem geben wir " +
                "Informationen zu Ihrer Verwendung unserer Website an unsere Partner für " +
                "soziale Medien, Werbung und Analysen weiter.",
            moreInfo: "Mehr Infos",
            necessary: "Notwendig",
            statistics: "Statistiken",
            marketing: "Marketing",
            acceptAll: "Alle akzeptieren",
            save: "Speichern",
            reject: "Ablehnen",
        },
        banner: { home: "Startseite" },
        menu: {
            title: "Speisekarte",
            description:
                "Unsere aktuelle Speise- und Getränkekarte – moderne israelische Küche in Berlin.",
            lunchSpecial: "Mittagsspecial",
            lunchHours: "Mo – Fr 12:00 – 16:00",
            vegetarian: "vegetarisch",
            addOn: "wahlweise mit",
        },
        contact: {
            title: "Kontakt",
            description:
                "Kontakt, Anfahrt und Öffnungszeiten von Masel Topf in Berlin.",
            address: "Adresse",
            openingHours: "Öffnungszeiten",
            name: "Name",
            email: "Email",
            message: "Your message",
            submit: "Send a message",
            map: "Karte: Rykestraße 2, 10405 Berlin",
            successTitle: "Vielen Dank\nfür Ihre Nachricht",
            successText: "Wir werden uns in Kürze bei Ihnen melden.",
            errorText:
                "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es " +
                "erneut oder rufen Sie uns an.",
        },
        eventBooking: {
            title: "Buchen Sie Ihre Veranstaltung",
            firstName: "Vorname",
            lastName: "Name",
            email: "Email",
            phone: "Phone",
            message: "Your message",
            submit: "Senden",
            close: "Schließen",
            successTitle: "Vielen Dank\nfür Ihre Anfrage",
            successText: "Wir werden uns in Kürze bei Ihnen melden.",
            errorText:
                "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es " +
                "erneut oder rufen Sie uns an.",
        },
        reviews: {
            previous: "Vorherige Bewertung",
            next: "Nächste Bewertung",
            show: (position) => `Bewertung ${position} anzeigen`,
            stars: (count) => `${count} von 5 Sternen`,
        },
        dishes: {
            viewOnMenu: (name) => `${name} in der Speisekarte ansehen`,
            previous: "Voriges Gericht",
            next: "Nächstes Gericht",
        },
        images: {
            hero: "Koch würzt gegrilltes Fleisch in Gusseisenpfannen",
            dishesFromAbove: "Mezze und Vorspeisen von oben aufgenommen",
            facade: "Terrasse und Fassade des Restaurants in der Rykestraße",
            challah: "Frisch gebackene Challah mit Sesam auf einem Leinentuch",
            terrace:
                "Die Terrasse von Masel Topf in der Rykestraße, gedeckte Tische unter der Markise",
            tableWithBeer: "Tisch mit Bier und Grillteller",
            laidTable: "Gedeckter Tisch im Restaurant",
            interiorLamp:
                "Gastraum am Fenster mit Tischlampen, Mustertapete und gedecktem Tisch",
            tableMezze:
                "Gedeckter Tisch von oben: Mezze in der Fladenbrotschale, Getränke und Speisekarte",
            chickenRisotto:
                "Teller mit Hähnchen, Bulgur und Kräutern auf einem Holztisch",
            falafelPlate: "Falafel-Teller",
            aubergineBeetroot:
                "Gegrillte Auberginen mit Rote-Bete-Sauce und Koriander",
            pitaInPaper: "Pita mit Hähnchen und Harissa, in Papier gewickelt",
            tableWithMatzo: "Gäste am gedeckten Tisch, Matze wird gebrochen",
            cateringBanner:
                "Dessert auf mit Beerensauce bemaltem Teller, daneben Matze und Spieße",
            cocktail:
                "Cocktail mit Zitronenscheibe und Minze auf dem Tresen der Bar",
            cateringFormats: [
                "Kellner deckt den Tisch für eine Veranstaltung ein",
                "Festlich eingedeckte Tafel unter Kronleuchtern im Zelt",
                "Wunderkerzen bei einer Feier am Abend",
            ],
            salmonSalad:
                "Salat mit Ziegenkäse und Granatapfel, daneben geräucherter Lachs und marinierte Auberginen",
            aubergineCouscous:
                "Geschmorte Auberginen in Sauce mit Couscous und Koriander",
            ribsSalsa:
                "Glasierte Short Ribs mit Tomatensalsa und Fladenbrot-Chips",
            seaBream: "Gebratene Dorade mit Kräuteröl und Kartoffelpüree",
            banner: (page) => `Bannerbild ${page}`,
            dish: (position) => `Gericht ${position}`,
            tiles: [
                "Gedeckter Tisch mit Saft, Zeitschrift und Grillspieß",
                "Pastrami Latkes mit gebeiztem Lachs",
                "Pita in Papier serviert",
                "Abend auf der Terrasse mit Dessert",
                "Mezze-Schale mit Grillgemüse bei Kerzenlicht",
            ],
        },
        notFound: {
            title: "Seite nicht gefunden",
            text: "Die Seite, die Sie suchen, gibt es nicht oder sie ist umgezogen.",
            cta: "Zur Startseite",
        },
        pageTitles: {
            home: "Israelisches Restaurant in Berlin",
            about: "Über Uns",
            aboutDescription:
                "Das Team von Masel Topf: Hände, die Traditionen in neue Geschmäcker verwandeln.",
            catering: "Catering",
            cateringDescription:
                "Catering von Masel Topf – vom privaten Abendessen bis zur Veranstaltung mit Hunderten von Gästen.",
        },
    },

    en: {
        htmlLang: "en",
        navigation: [
            { url: orderOnlineUrl, label: "Order online" },
            { route: "menu", label: "Menu" },
            { route: "catering", label: "Catering" },
        ],
        secondaryNavigation: [
            { url: giftCardUrl, label: "Gift card" },
            { route: "about", label: "About Us" },
            { route: "contact", label: "Contact" },
        ],
        drawerNavigation: [
            { route: "menu", label: "Menu" },
            { route: "catering", label: "Catering" },
            { route: "about", label: "About Us" },
            { route: "contact", label: "Contact" },
            { url: giftCardUrl, label: "Gift card" },
        ],
        drawerOrderOnline: { url: orderOnlineUrl, label: "Order online" },
        footerLinks: [
            { url: reservationUrl("en"), label: "Book a table" },
            { url: orderOnlineUrl, label: "Order on Wolt" },
            { url: giftCardUrl, label: "Gift card" },
            { route: "catering", label: "Catering" },
            { route: "contact", label: "Contact" },
        ],
        legalLinks: [
            { route: "privacy", label: "Privacy notice" },
            { route: "imprint", label: "Imprint" },
        ],
        header: {
            mainNavigation: "Main navigation",
            navigation: "Navigation",
            openMenu: "Open menu",
            closeMenu: "Close menu",
            toHome: "Go to homepage",
            reservation: "Reservation online",
            hideReservation: "Hide reservation",
            switchLanguage: "Change language",
            extras: "More offers",
        },
        footer: {
            openingHours: "Opening hours",
            directions: "How to find us",
            links: "Links",
            newsletter: "News & events",
            emailPlaceholder: "Email",
            emailLabel: "Email address",
            submit: "Subscribe",
            successText: "Thanks! Please confirm your subscription by email.",
            errorText: "The subscription did not go through. Please try again.",
        },
        cookies: {
            settings: "Cookies",
            text:
                "This website uses cookies that are required for it to work and are always " +
                "set. Other cookies, used to personalise content and ads and to analyse " +
                "traffic to our website, are only set with your consent. We also share " +
                "information about your use of our website with our partners for social " +
                "media, advertising and analytics.",
            moreInfo: "More information",
            necessary: "Necessary",
            statistics: "Statistics",
            marketing: "Marketing",
            acceptAll: "Accept all",
            save: "Save",
            reject: "Reject",
        },
        banner: { home: "Home" },
        menu: {
            title: "Menu",
            description:
                "Our current food and drinks menu – modern Israeli cuisine in Berlin.",
            lunchSpecial: "Lunch special",
            lunchHours: "Mon–Fri 12:00 – 16:00",
            vegetarian: "vegetarian",
            addOn: "add on",
        },
        contact: {
            title: "Contact",
            description:
                "Contact details, directions and opening hours of Masel Topf in Berlin.",
            address: "Address",
            openingHours: "Opening hours",
            name: "Name",
            email: "Email",
            message: "Your message",
            submit: "Send a message",
            map: "Map: Rykestraße 2, 10405 Berlin",
            successTitle: "Thank you\nfor your message",
            successText: "We will get back to you shortly.",
            errorText:
                "The message could not be sent. Please try again or give us a call.",
        },
        eventBooking: {
            title: "Book your event",
            firstName: "First name",
            lastName: "Name",
            email: "Email",
            phone: "Phone",
            message: "Your message",
            submit: "Send",
            close: "Close",
            successTitle: "Thank you\nfor your enquiry",
            successText: "We will get back to you shortly.",
            errorText:
                "The enquiry could not be sent. Please try again or give us a call.",
        },
        reviews: {
            previous: "Previous review",
            next: "Next review",
            show: (position) => `Show review ${position}`,
            stars: (count) => `${count} out of 5 stars`,
        },
        dishes: {
            viewOnMenu: (name) => `View ${name} on the menu`,
            previous: "Previous dish",
            next: "Next dish",
        },
        images: {
            hero: "Chef seasoning grilled meat in cast-iron pans",
            dishesFromAbove: "Mezze and starters shot from above",
            facade: "Terrace and facade of the restaurant on Rykestraße",
            challah: "Freshly baked sesame challah on a linen cloth",
            terrace:
                "The Masel Topf terrace on Rykestraße, tables laid under the awning",
            tableWithBeer: "Table with beer and a grill platter",
            laidTable: "Laid table in the restaurant",
            interiorLamp:
                "Dining room by the window with table lamps, patterned wallpaper and a laid table",
            tableMezze:
                "Laid table from above: mezze in a flatbread bowl, drinks and the menu",
            chickenRisotto:
                "Plate of chicken, bulgur and herbs on a wooden table",
            falafelPlate: "Falafel plate",
            aubergineBeetroot:
                "Grilled aubergines with beetroot sauce and coriander",
            pitaInPaper: "Pita with chicken and harissa, wrapped in paper",
            tableWithMatzo: "Guests at the laid table, breaking matzo",
            cateringBanner:
                "Dessert on a plate painted with berry sauce, matzo and skewers alongside",
            cocktail: "Cocktail with a lemon slice and mint on the bar counter",
            cateringFormats: [
                "A waiter setting the table for an event",
                "Festively laid table under chandeliers in a marquee",
                "Sparklers at an evening celebration",
            ],
            salmonSalad:
                "Salad with goat cheese and pomegranate, smoked salmon and marinated aubergines alongside",
            aubergineCouscous:
                "Braised aubergines in sauce with couscous and coriander",
            ribsSalsa:
                "Glazed short ribs with tomato salsa and flatbread crisps",
            seaBream: "Pan-fried sea bream with herb oil and potato purée",
            banner: (page) => `Banner image ${page}`,
            dish: (position) => `Dish ${position}`,
            tiles: [
                "Laid table with juice, a magazine and a grilled skewer",
                "Pastrami latkes with cured salmon",
                "Pita served in paper",
                "An evening on the terrace with dessert",
                "Mezze bowl with grilled vegetables by candlelight",
            ],
        },
        notFound: {
            title: "Page not found",
            text: "The page you are looking for does not exist or has moved.",
            cta: "Go to homepage",
        },
        pageTitles: {
            home: "Israeli restaurant in Berlin",
            about: "About Us",
            aboutDescription:
                "The Masel Topf team: hands that turn traditions into new flavours.",
            catering: "Catering",
            cateringDescription:
                "Catering by Masel Topf – from a private dinner to an event with hundreds of guests.",
        },
    },
};
