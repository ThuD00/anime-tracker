# Anime-tracker
Anime Tracker on React Native -pohjainen mobiilisovellus, jonka avulla käyttäjä voi seurata katsomiaan animeja ja hallita omaa anime-seurantalistaansa.

Sovelluksen käyttäjä voi hakea animeja AniList GraphQL API:n avulla, tarkastella niiden tietoja, lisätä niitä henkilökohtaiseen seurantalistaan ja päivittää niiden katselutilaa. Lisäksi käyttäjä voi seurata katsottuja jaksojen määrä sekä tarkastella henkilökohtaisia katselutilastojaan että antaa omia arvioita animeille. 

Käyttäjän oma seurantalista ja katselutiedot tallennetaan laitteen paikalliseen tallennustilaan, joten tiedot säilyvät myös sovelluksen uudelleenkäynnistyksen jälkeen.

## Ominaisuudet 
Anime Trackerissa sitä käytetään esimerkiksi:

- Animejen hakeminen AniList API:n avulla (https://docs.anilist.co).
- Animejen tietojen tarkastelu.
- Animejen lisääminen henkilökohtaiseen seurantalistaan ja poistaminen siitä.
- Katsottujen jaksojen määrän seuranta ja päivittäminen.
- Animeiden katselutilan päivittäminen (Plan to Watch, Watching, Completed, Dropped).
- Seurantalistan ja katselutietojen tallentaminen  paikallisesti.
- Henkilökohtaisten katselutilastojen tarkastelu.
- Omien arvosanojen antaminen seurantalistan animeille (1–10).

## Tilastot
Sovellus tarjoaa käyttäjälle henkilökohtaisia katselutilastoja, kuten:

- Seurantalistalla olevien animeiden kokonaismäärä.
- Katsottujen jaksojen kokonaismäärä.
- Animeiden jakautuminen eri katselutiloihin.
- Suosituimmat genret omalla seurantalistalla.

## Käytetyt teknologiat

- TypeScript – ohjelmointikieli.
- React Native – mobiilisovelluksen kehittäminen.
- Expo & Expo Go – sovelluksen kehitys ja testaaminen.
- Expo Router – navigointi ja sivujen hallinta.
- AniList GraphQL API – anime-tietojen hakeminen.
- AsyncStorage – tietojen paikallinen tallentaminen.
- React Native Paper – käyttöliittymäkomponentit.
- React Native Chart Kit – tilastojen visualisointi.
