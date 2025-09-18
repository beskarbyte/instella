import { twMerge } from "tailwind-merge"

type ClassValue = string | number | boolean | undefined | null | ClassValue[]

export function cn(...inputs: ClassValue[]) {
  const classes: string[] = []

  for (const input of inputs) {
    if (typeof input === "string" && input) {
      classes.push(input)
    } else if (typeof input === "object" && input !== null) {
      if (Array.isArray(input)) {
        const nested = cn(...input)
        if (nested) classes.push(nested)
      } else {
        for (const [key, value] of Object.entries(input)) {
          if (value) classes.push(key)
        }
      }
    }
  }

  return twMerge(classes.join(" "))
}
