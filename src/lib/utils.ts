import {type ClassValue, clsx} from "clsx"
import {twMerge} from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

// Dates use the MM/YY format of the data files
export function isFutureDate(date: string): boolean {
    const [month, year] = date.split("/").map(Number);
    return new Date(2000 + year, month - 1) > new Date();
}
