"use client"

import * as React from "react"
import { MotionConfig } from "framer-motion"
import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    return (
        <NextThemesProvider {...props}>
            {/* Respect the OS "reduce motion" setting for every Framer animation. */}
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </NextThemesProvider>
    )
}
