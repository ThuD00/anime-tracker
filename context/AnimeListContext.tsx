//mahollistaa saman listan jako usean sivun välil
//ilman et tietoja tarvii kuljettaa propsien kautta

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { AnimeDetails, WatchStatus, AnimeListItem } from '../types/Anime';
import AsyncStorage from "@react-native-async-storage/async-storage";

type AnimeListContextType = {
  animeList: AnimeListItem[];
  //ottaa parametrinä 1 animen ja ei palauta mitää
  addAnime: (anime: AnimeDetails) => void;
  removeAnime: (id: number) => void;
  updateAnimeStatus: (id: number, status: WatchStatus) => void;
  updateEpisodesWatched: (id: number, count: number) => void;
  updateAnimeRating: (id: number, rating: number | null) => void;
}
//undefined: yhteistä anime-listaa ei viel ennen Provider
const AnimeListContext = createContext<AnimeListContextType | undefined>(undefined);

//children: komponentin sisäl tulevaa sisältöö
//node: toinen/useampi komponentti
export function AnimeListProvider ({ children }: {children: ReactNode}) {
  const [animeList, setAnimeList] = useState<AnimeListItem[]>([]);
  //varmistaa et tallennus käynnistyy vasta ku 
  //tietojen laataaminen on päättynyt
  const [loaded, setLoaded] = useState(false);

  //ladataan tallennettu lista sovelluksen käynnistyes
  useEffect(() => {
    const loadAnimeList = async () => {
      try { 
        const savedList = await AsyncStorage.getItem('animeList')
        if (savedList !== null) {
          setAnimeList(JSON.parse(savedList));
        }
      } catch (error) {
        console.log('Error loading anime list', error);
      } finally {
        setLoaded(true);
      }
    };
    loadAnimeList();
  }, []);

  //listan tallentaminen aina ku se muuttuu
  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem('animeList', JSON.stringify(animeList))
        .catch((error) => {
          console.log('Error saving anime list: ', error);
        });
    }
  }, [animeList, loaded]);

  const addAnime = (anime: AnimeDetails) => {
    //uusinta tilaa, funktio: parametri
    //uus lista: vanhat tiedot mukaa ja uus perää
    setAnimeList((currentList) => {
      //tarkistaa onko anime jo listal
      const alreadyAdded = currentList.some(
        (item) => item.id === anime.id
      );

      if (alreadyAdded) {
        return currentList;
      }

      return [
        ...currentList, 
        {
          ...anime, 
          status: 'Plan to Watch' as WatchStatus,
          episodesWatched: 0,
          rating: null,
          updatedAt: Date.now(),
        }
      ];

    });
  };

  const removeAnime = (id: number) => {
    setAnimeList((currentList) => 
      //käy kaikki listan alkiot läpi ja palauttaa
      //kaikki paitsi poistettavan animen ID
      currentList.filter((anime) => anime.id !== id)
    );
  };

  const updateAnimeStatus = (id: number, status: WatchStatus) => {
    setAnimeList((currentList) => 
      currentList.map((anime) => 
        anime.id === id ? {...anime, status} : anime
      )
    );
  }

  const updateEpisodesWatched = (id: number, count: number) => {
    setAnimeList((currentList) => 
      currentList.map((anime) => 
        anime.id === id 
          ? {
              ...anime, 
              episodesWatched: count, 
              updatedAt: Date.now()
            } : anime
      )
    );
  }

  const updateAnimeRating = (id: number, rating: number | null) => {
    setAnimeList((prevList) => 
      prevList.map((anime) => 
        anime.id === id 
          ? {...anime, rating} : anime
      )
    );
  }

  return (
    <AnimeListContext.Provider 
      value={{ 
        animeList, 
        addAnime, 
        removeAnime, 
        updateAnimeStatus, 
        updateEpisodesWatched,
        updateAnimeRating,
      }}
    >
      {children}
    </AnimeListContext.Provider>
  )
}

export function useAnimeList() {
  //hakee yhteisen tilan käyttöön
  const context = useContext(AnimeListContext);

  if (!context) {
    throw new Error('uselist must be inside provider')
  }

  return context;
}