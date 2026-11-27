import { View, Text, StyleSheet, TextInput, ScrollView, Image, Pressable } from 'react-native';
import { recentlyWatched } from '../../data/animeData';
import { useEffect, useState } from 'react';
import { Anime } from '../../types/Anime';
import { getTopAnime } from '../../services/animeApi';
import { useAnimeList } from '../../context/AnimeListContext';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { animeList } = useAnimeList();
  
  const currentlyWatching = animeList.filter(
    (anime) => anime.status ==='Watching'
  );

  const watchingCount = animeList.filter(
    (anime) => anime.status === 'Watching'
  ).length;

  const planToWatchCount = animeList.filter(
    (anime) => anime.status === 'Plan to Watch'
  ).length;

  const completedCount = animeList.filter(
    (anime) => anime.status === 'Completed'
  ).length;

  const recentlyWatched = [...animeList]
    .filter((anime) => anime.episodesWatched > 0)
    //järjestää viimeisimmän päivityksen mukaa
    .sort((a, b) => b.updatedAt - a.updatedAt)
    //max 5 anime
    .slice(0, 5);

  const [topAnime, setTopAnime] = useState<Anime[]>([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTopAnime = async () => {
      try {
        const anime = await getTopAnime();
        setTopAnime(anime);
      } catch (error) {
        setError('Failed to load anime');
      } finally {
        setLoading(false);
      }
    };

    fetchTopAnime();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Discover Anime!</Text>
      <Text style={styles.subtitle}>Find your next favorite anime.</Text>

      <Text style={styles.sectionTitle}>Top anime</Text>

      {/*<TextInput
        style={styles.searchInput}
        placeholder="Search anime..."
      />

      {/* vaakasuuntainen vieritys */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {loading ? (
          <Text>Loading anime...</Text>
        ) : error ? (
          <Text>{error}</Text>
        ) : (
          //käy taulukon jokaisen alkion läpi ja luo kortin
          topAnime.map((anime) =>(
            <View key={anime.id} style={styles.animeCard}>
              <Pressable
                key={anime.id} 
                onPress={() => router.push(`/anime/${anime.id}`)}    
              >
                <Image 
                source={{ uri: anime.coverImage?.large ?? undefined }}
                style={styles.animeImage}
                />

                <Text style={styles.animeTitle}>
                  {anime.title.english ?? anime.title.romaji}
                </Text>

                <Text style={styles.animeScore}>
                  ★ {anime.averageScore ?? 'N/A'}
                </Text>
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>

      <Text style={styles.sectionTitle}>Currently Watching</Text>

      {currentlyWatching.length === 0 ? (
        <Text>You are not watching any anime yet...</Text>
      ) : (
        currentlyWatching.map((anime) => {
          const progress = 
            anime.episodes && anime.episodes > 0
            ?  (anime.episodesWatched / anime.episodes) * 100
            : 0;
          
        return (
          <Pressable
            key={anime.id} 
            style={styles.watchingCard}
            onPress={() => router.push(`/anime/${anime.id}`)}    
          >
            <Image 
              source={{ uri: anime.coverImage?.large ?? undefined }}
              style={styles.watchingImage}
            />
            <View style={styles.watchingInfo}>
              <Text style={styles.animeTitle}>
                {anime.title.english ?? anime.title.romaji}
              </Text>

              <Text style={styles.animeScore}>
                Episode {anime.episodesWatched} / {anime.episodes ?? '?'}
              </Text>

              <View style={styles.progressBackground}>
                <View style={[
                  styles.progressBar,
                  {width: `${progress}%`},
                ]}
                />
              </View>
            </View>
          </Pressable>
        )})
      )}

      <Text style={styles.sectionTitle}>Quick Stats</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{completedCount}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{watchingCount}</Text>
          <Text style={styles.statLabel}>Watching</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{planToWatchCount}</Text>
          <Text style={styles.statLabel}>Plan to Watch</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Recently Watched</Text>
      {recentlyWatched.length === 0 ? (
        <Text>You haven't watched any episodes yet...</Text>
      ) : (
        recentlyWatched.map((anime) => (
          <Pressable 
            key={anime.id} 
            style={styles.watchingCard}
            onPress={() => router.push(`/anime/${anime.id}`)}    
          >
            <Image 
              source={{ uri: anime.coverImage?.large ?? undefined }}
              style={styles.watchingImage}
            />
            <View style={styles.watchingInfo}>
              <Text style={styles.animeTitle}>
                {anime.title.english ?? anime.title.romaji}
              </Text>
              <Text style={styles.animeScore}>
                Episode {anime.episodesWatched}
              </Text>
              <Text style={styles.animeScore}>
                {new Date(anime.updatedAt).toLocaleDateString()}
              </Text>
            </View>
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    //määrittää kuinka suuren osan säiliön ylim.
    //vapaast tilasta elementti saa kasvaessa
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15,
  },
  animeCard: {
    width: 140,
    marginRight: 15,
  },
  animeImage: {
    width: 140,
    height: 190,
    borderRadius: 10,
  },
  animeTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  animeScore: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  watchingCard: {
    flexDirection: 'row',
    marginBottom: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 10,
  },
  watchingImage: {
    width: 80,
    height: 110,
    borderRadius: 8,
  },
  watchingInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#ddd',
    borderRadius: 5,
    marginTop: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#7866c6',
    borderRadius: 5,
  },
  statsContainer: {
    //asettaa kortit vierekkäin
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7866c6',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
});
