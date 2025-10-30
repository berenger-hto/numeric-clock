import type {City} from "@/constants/cities.ts";
import {useEffect, useState} from "react";

/**
 * Hook personnalisé pour gérer des données JSON dans localStorage pour une clé donnée.
 * Fournit des helpers pour récupérer, ajouter et réinitialiser les données.
 * @param {string} key - Clé utilisée dans localStorage
 */
export function useLocalStorage(key: string) {
    const [data, setData] = useState(localStorage.getItem(key))

    useEffect(() => {
        setData(localStorage.getItem(key))
    }, [localStorage.getItem(key)]);

    /**
     * Récupère la valeur parsée depuis `data`
     */
    const get = () => data ? (JSON.parse(data) as City[]) : null

    /**
     * Ajoute une `city` à la liste stockée si elle n'existe pas déjà.
     * Si aucune liste n'existe encore, crée un nouveau tableau contenant la city.
     */
    const set = (city: City) => {
        const data = get()
        if (data) {
            const exists = data.find(d => d.name.toLowerCase() === city.name.toLowerCase())
            if (!exists) localStorage.setItem(key, JSON.stringify([...data, city]))
        } else localStorage.setItem(key, `[${JSON.stringify(city)}]`)
    }

    return {
        set, get
    }
}