"use client";

import Link from "next/link";
import {Button} from "@/components/ui/button";
import {useTranslation} from "@/hooks/useTranslation";

export default function NotFoundPage() {
    const {t} = useTranslation();

    return (
        <section className="container mx-auto px-4 py-24 flex flex-col items-center text-center">
            <p className="text-6xl font-bold text-primary">404</p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-secondary">{t("notFound.title")}</h1>
            <p className="mt-2 max-w-md text-muted-foreground">{t("notFound.description")}</p>
            <Button asChild size="lg" className="mt-8 rounded-lg px-6 font-semibold">
                <Link href="/">{t("notFound.back")}</Link>
            </Button>
        </section>
    );
}
