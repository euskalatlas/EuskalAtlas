
(() => {
    "use strict";

    const GA_ID = "G-YXFT0LE5D5";
    const STORAGE_KEY = "euskalatlas_consentimiento";

    let analyticsLoaded = false;

    const translations = {
        es: {
            title: "Tu privacidad importa",
            message: "EuskalAtlas utiliza cookies de analítica para conocer el número general de visitas y mejorar el proyecto. Google Analytics solo se activará si das tu consentimiento. No registramos las búsquedas, los municipios consultados ni los filtros utilizados.",
            accept: "Aceptar",
            reject: "Rechazar",
            configure: "Configurar",
            settingsTitle: "Configuración de cookies",
            settingsMessage: "Puedes elegir si permites el uso de cookies de analítica.",
            analytics: "Cookies de analítica",
            analyticsDescription: "Permiten conocer estadísticas generales de visitas mediante Google Analytics.",
            save: "Guardar preferencias",
            back: "Volver",
            change: "Configurar cookies"
        },
        eu: {
            title: "Zure pribatutasuna garrantzitsua da",
            message: "EuskalAtlasek analisi-cookieak erabiltzen ditu bisiten kopuru orokorra ezagutzeko eta proiektua hobetzeko. Google Analytics zure baimena ematen baduzu soilik aktibatuko da. Ez ditugu bilaketak, kontsultatutako udalerriak edo erabilitako iragazkiak erregistratzen.",
            accept: "Onartu",
            reject: "Baztertu",
            configure: "Konfiguratu",
            settingsTitle: "Cookie-en ezarpenak",
            settingsMessage: "Analisi-cookieak erabiltzea baimendu nahi duzun aukeratu dezakezu.",
            analytics: "Analisi-cookieak",
            analyticsDescription: "Google Analytics bidez bisiten estatistika orokorrak ezagutzeko aukera ematen dute.",
            save: "Hobespenak gorde",
            back: "Itzuli",
            change: "Cookie-ak konfiguratu"
        },
        en: {
            title: "Your privacy matters",
            message: "EuskalAtlas uses analytics cookies to understand overall visitor numbers and improve the project. Google Analytics will only be activated if you give your consent. We do not record searches, visited municipalities or selected filters.",
            accept: "Accept",
            reject: "Reject",
            configure: "Settings",
            settingsTitle: "Cookie settings",
            settingsMessage: "You can choose whether to allow analytics cookies.",
            analytics: "Analytics cookies",
            analyticsDescription: "They allow us to understand general visitor statistics through Google Analytics.",
            save: "Save preferences",
            back: "Back",
            change: "Cookie settings"
        },
        fr: {
            title: "Votre vie privée est importante",
            message: "EuskalAtlas utilise des cookies analytiques pour connaître le nombre général de visites et améliorer le projet. Google Analytics ne sera activé que si vous donnez votre consentement. Nous n'enregistrons pas les recherches, les communes consultées ni les filtres utilisés.",
            accept: "Accepter",
            reject: "Refuser",
            configure: "Configurer",
            settingsTitle: "Paramètres des cookies",
            settingsMessage: "Vous pouvez choisir d'autoriser ou non les cookies analytiques.",
            analytics: "Cookies analytiques",
            analyticsDescription: "Ils permettent de connaître les statistiques générales de visites grâce à Google Analytics.",
            save: "Enregistrer mes préférences",
            back: "Retour",
            change: "Configurer les cookies"
        }
    };

    function getLanguage() {
        const lang = (
            document.documentElement.lang ||
            localStorage.getItem("idioma") ||
            "eu"
        ).toLowerCase().substring(0, 2);

        return translations[lang] ? lang : "eu";
    }

    function getTexts() {
        return translations[getLanguage()];
    }

    function getConsent() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : null;
        } catch (error) {
            return null;
        }
    }

    function saveConsent(analytics) {
        const consent = {
            analytics: Boolean(analytics),
            updatedAt: new Date().toISOString()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));

        if (consent.analytics) {
            enableAnalytics();
        } else {
            disableAnalytics();
        }

        renderInterface();
    }

    function enableAnalytics() {
        window["ga-disable-" + GA_ID] = false;

        if (analyticsLoaded) {
            if (typeof window.gtag === "function") {
                window.gtag("consent", "update", {
                    analytics_storage: "granted"
                });
                window.gtag("event", "page_view");
            }
            return;
        }

        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        window.gtag("js", new Date());

        window.gtag("consent", "default", {
            analytics_storage: "granted"
        });

        window.gtag("config", GA_ID);

        const script = document.createElement("script");
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;

        document.head.appendChild(script);

        analyticsLoaded = true;
    }

    function disableAnalytics() {
        window["ga-disable-" + GA_ID] = true;

        if (analyticsLoaded && typeof window.gtag === "function") {
            window.gtag("consent", "update", {
                analytics_storage: "denied"
            });
        }
    }

    function createInterface() {
        if (document.getElementById("ea-consent-container")) return;

        const container = document.createElement("div");
        container.id = "ea-consent-container";

        container.innerHTML = `
            <section id="ea-consent-banner" class="ea-consent-panel" role="dialog" aria-modal="true" aria-labelledby="ea-consent-title" hidden>
                <h2 id="ea-consent-title"></h2>
                <p id="ea-consent-message"></p>
                <div class="ea-consent-actions">
                    <button type="button" id="ea-consent-accept" class="ea-consent-button ea-consent-primary"></button>
                    <button type="button" id="ea-consent-reject" class="ea-consent-button ea-consent-secondary"></button>
                    <button type="button" id="ea-consent-configure" class="ea-consent-link"></button>
                </div>
            </section>

            <section id="ea-consent-settings" class="ea-consent-panel" role="dialog" aria-modal="true" aria-labelledby="ea-settings-title" hidden>
                <h2 id="ea-settings-title"></h2>
                <p id="ea-settings-message"></p>

                <div class="ea-consent-option">
                    <div>
                        <strong id="ea-analytics-title"></strong>
                        <p id="ea-analytics-description"></p>
                    </div>
                    <label class="ea-consent-switch">
                        <input type="checkbox" id="ea-analytics-toggle">
                        <span class="ea-consent-slider"></span>
                    </label>
                </div>

                <div class="ea-consent-actions">
                    <button type="button" id="ea-consent-save" class="ea-consent-button ea-consent-primary"></button>
                    <button type="button" id="ea-consent-back" class="ea-consent-button ea-consent-secondary"></button>
                </div>
            </section>

            <button type="button" id="ea-consent-change" class="ea-consent-change"></button>
        `;

        document.body.appendChild(container);

        document.getElementById("ea-consent-accept")
            .addEventListener("click", () => saveConsent(true));

        document.getElementById("ea-consent-reject")
            .addEventListener("click", () => saveConsent(false));

        document.getElementById("ea-consent-configure")
            .addEventListener("click", openSettings);

        document.getElementById("ea-consent-save")
            .addEventListener("click", () => {
                const enabled = document.getElementById("ea-analytics-toggle").checked;
                saveConsent(enabled);
            });

        document.getElementById("ea-consent-back")
            .addEventListener("click", () => {
                const consent = getConsent();

                if (consent) {
                    closePanels();
                } else {
                    showBanner();
                }
            });

        document.getElementById("ea-consent-change")
            .addEventListener("click", openSettings);
    }

    function closePanels() {
        document.getElementById("ea-consent-banner").hidden = true;
        document.getElementById("ea-consent-settings").hidden = true;
    }

    function showBanner() {
        document.getElementById("ea-consent-banner").hidden = false;
        document.getElementById("ea-consent-settings").hidden = true;
    }

    function openSettings() {
        const consent = getConsent();

        document.getElementById("ea-analytics-toggle").checked =
            consent ? Boolean(consent.analytics) : false;

        document.getElementById("ea-consent-banner").hidden = true;
        document.getElementById("ea-consent-settings").hidden = false;
    }

    function renderInterface() {
        const texts = getTexts();
        const consent = getConsent();

        document.getElementById("ea-consent-title").textContent = texts.title;
        document.getElementById("ea-consent-message").textContent = texts.message;

        document.getElementById("ea-consent-accept").textContent = texts.accept;
        document.getElementById("ea-consent-reject").textContent = texts.reject;
        document.getElementById("ea-consent-configure").textContent = texts.configure;

        document.getElementById("ea-settings-title").textContent = texts.settingsTitle;
        document.getElementById("ea-settings-message").textContent = texts.settingsMessage;
        document.getElementById("ea-analytics-title").textContent = texts.analytics;
        document.getElementById("ea-analytics-description").textContent = texts.analyticsDescription;

        document.getElementById("ea-consent-save").textContent = texts.save;
        document.getElementById("ea-consent-back").textContent = texts.back;
        document.getElementById("ea-consent-change").textContent = texts.change;

        document.getElementById("ea-consent-change").hidden = !consent;

        if (!consent) {
            showBanner();
        } else {
            closePanels();
        }
    }

    function init() {
        createInterface();

        const consent = getConsent();

        if (consent && consent.analytics === true) {
            enableAnalytics();
        } else {
            disableAnalytics();
        }

        renderInterface();
    }

    // Permite actualizar los textos al cambiar el idioma.
    window.actualizarAvisoConsentimiento = function () {
        if (document.getElementById("ea-consent-container")) {
            renderInterface();
        }
    };

    // Detecta cambios en el idioma del documento.
    const languageObserver = new MutationObserver(() => {
        window.actualizarAvisoConsentimiento();
    });

    languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
