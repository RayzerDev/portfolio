import {useEffect, useRef} from "react";

/**
 * Parameters
 * open: whether the dialog is displayed.
 *
 * What it does
 * Moves keyboard focus into the dialog, keeps Tab inside it, and gives focus back to the previous element on close.
 *
 * Output
 * The ref to set on the dialog element, which needs tabIndex={-1}.
 */
export function useDialogFocus<T extends HTMLElement>(open: boolean) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!open || !dialog) return;
        const previous = document.activeElement as HTMLElement | null;
        dialog.focus({preventScroll: true});

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key !== "Tab") return;
            const items = dialog.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
                e.preventDefault();
                last?.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first?.focus();
            }
        };
        dialog.addEventListener("keydown", onKeyDown);
        return () => {
            dialog.removeEventListener("keydown", onKeyDown);
            previous?.focus({preventScroll: true});
        };
    }, [open]);

    return ref;
}
