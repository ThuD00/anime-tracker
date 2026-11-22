//mahollistaa saman listan jako usean sivun välil
//ilman et tietoja tarvii kuljettaa propsien kautta

import { createContext, useContext, useState, ReactNode } from "react";
import { AnimeDetails } from '../types/Anime';

type AnimeListContextType = {
  animeList: AnimeDetails[];
  //ottaa parametrinä 1 animen ja ei palauta mitää
  addAnime: (anime: AnimeDetails) => void;
  removeAnime: (id: number) => void;
}
//undefined: yhteistä anime-listaa ei viel ennen Provider
const AnimeListContext = createContext<AnimeListContextType | undefined>(undefined);

//children: komponentin sisäl tulevaa sisältöö
//node: toinen/useampi komponentti
export function AnimeListProvider ({ children }: {children: ReactNode}) {
  const [animeList, setAnimeList] = useState<AnimeDetails[]>([]);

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

      return [...currentList, anime];
    });
  };

  const removeAnime = (id: number) => {
    setAnimeList((currentList) => 
      //käy kaikki listan alkiot läpi ja palauttaa
      //kaikki paitsi poistettavan animen ID
      currentList.filter((anime) => anime.id !== id));
  };

  return (
    <AnimeListContext.Provider value={{ animeList, addAnime, removeAnime }}>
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