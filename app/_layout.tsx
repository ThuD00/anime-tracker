import { Stack } from "expo-router";
import { AnimeListProvider } from "../context/AnimeListContext";

export default function RootLayout() {
  //providerin sisäl -> lapsi
  return (
    <AnimeListProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="anime/[id]"
          options={{
            title: 'Anime Details',
          }}
        />
      </Stack>
    </AnimeListProvider>
    
  )
}