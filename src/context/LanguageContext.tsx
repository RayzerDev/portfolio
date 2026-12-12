"use client";

import React, {createContext, useContext} from "react";
import {useRouter} from "next/navigation";
import type {Lang} from "@/lib/lang";

interface LanguageContextType {
    lang: Lang;
    setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextType>({
    lang: "fr",
    setLang: () => {
    },
});

export function LanguageProvider({lang, children}: { lang: Lang; children: React.ReactNode }) {
    const router = useRouter();

    // The server renders texts and data in the saved language, so a refresh switches everything at once
    const setLang = (newLang: Lang) => {
        document.cookie = `lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
        router.refresh();
    };

    return (
        <LanguageContext.Provider value={{lang, setLang}}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
