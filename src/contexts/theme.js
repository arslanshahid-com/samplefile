import { createContext, useContext } from "react";

export const ThemeContent = createContext({
    themeMode: "light"
})

export const ThemeProvider = ThemeContent.Provider


export default function useTheme(){
    return useContext(ThemeProvider)
}