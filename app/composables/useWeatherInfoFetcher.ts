import type {City} from "@/interfaces"


export const useWeatherInfoFetcher = (city: City) => {
  const config = useRuntimeConfig()
  const asyncData = useLazyAsyncData(
    `useWeatherInfoFetcher-${city.id}`,
    (): Promise<any> => {
      // APIからデータを取得するURLを生成
      const params:{
        lang: string
        q: string
        appid: string
      } = {
        lang: "ja",
        q: city.q,
        appid: config.public.API_KEY as string
      }
      const queryParams = new URLSearchParams(params)
      const urlFull = `${config.public.weatherInfoUrl}?${queryParams}`
      const response = $fetch(urlFull) as any
      return response
    },
    {
      transform: (data): string => {
        const weatherArray = data.weather
        const weather = weatherArray[0]
        return weather.description
      }
    }
  )
  return asyncData
}
