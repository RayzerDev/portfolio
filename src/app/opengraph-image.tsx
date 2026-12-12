import {ImageResponse} from "next/og";
import {promises as fs} from "fs";
import path from "path";
import en from "@/data/locales/en/common.json";

export const alt = en.meta.title;
export const size = {width: 1200, height: 630};
export const contentType = "image/png";

export default async function OpengraphImage() {
    const photo = await fs.readFile(path.join(process.cwd(), "public", "images", "profile.jpg"));

    return new ImageResponse(
        (
            <div style={{width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 80, background: "#f5f7fd"}}>
                <div style={{display: "flex", flexDirection: "column", width: 660}}>
                    <div style={{fontSize: 76, fontWeight: 700, color: "#172044", lineHeight: 1.1}}>Louis Karamucki</div>
                    <div style={{width: 110, height: 8, borderRadius: 4, background: "#385fdc", marginTop: 28}}/>
                    <div style={{fontSize: 36, color: "#172044", marginTop: 32}}>Software engineering student, IMT Nord Europe</div>
                    <div style={{fontSize: 30, color: "#385fdc", marginTop: 24}}>{en.home.internship}</div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    alt=""
                    src={`data:image/jpeg;base64,${photo.toString("base64")}`}
                    width={320}
                    height={320}
                    style={{borderRadius: 160, border: "8px solid #385fdc", objectFit: "cover"}}
                />
            </div>
        ),
        size,
    );
}
