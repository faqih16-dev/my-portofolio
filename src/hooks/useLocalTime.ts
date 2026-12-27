import { useEffect, useState } from "react"

export function useLocalTime(timeZone: string) {
  const [time, setTime] = useState("")

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone,
        }).format(new Date()),
      )
    update()
    const id = window.setInterval(update, 30000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return time
}
