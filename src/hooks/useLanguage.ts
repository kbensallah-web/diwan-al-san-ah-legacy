import { useState, useCallback, useEffect } from "react";

export type Lang = "ar" | "fr" | "en";

export const useLanguage = () => {
    const [lang, setLang] = useState<Lang>(() => {
        return (localStorage.getItem("lang") as Lang) || "ar";
    });

    const [translations, setTranslations] = useState<Record<string, string>>({});

    useEffect(() => {
        localStorage.setItem("lang", lang);
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lang;

        // In a real app, we'd fetch JSON. Here we use the embedded map for speed/reliability.
        import(`../i18n/${lang}.json`).then(module => {
            setTranslations(module.default);
        }).catch(() => {
            console.warn(`Could not load ${lang}.json`);
        });
    }, [lang]);

    const toggleLang = useCallback((newLang: Lang) => {
        setLang(newLang);
    }, []);

    const t = (key: string) => translations[key] || key;

    return { lang, toggleLang, t, isRtl: lang === "ar" };
};
