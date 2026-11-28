import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAnimeList } from '../../context/AnimeListContext';

export default function MyStatistics() {
  const { animeList } = useAnimeList();

  const totalAnime = animeList.length;
  const totalEpisodes = animeList.reduce(
    (total, anime) => total + anime.episodesWatched, 0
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

  const droppedCount = animeList.filter(
    (anime) => anime.status === 'Dropped'
  ).length;

  const statusTotal = completedCount + watchingCount +
    planToWatchCount + droppedCount;

  const getPercentage = (count: number) => {
    if (totalAnime === 0) 
      return 0;
    return Math.round((count/totalAnime) * 100);
  }

  //kuinka mont animea kuuluu kuhunkin genreen
  const genreCounts = animeList.reduce(
    (counts, anime) => {
      anime.genres.forEach((genre) => {
        counts[genre] = (counts[genre] || 0) + 1;
      });
      return counts;
    }, {} as Record<string, number>);
  
  //järjestää yleisimmistä harvinaisimpaa
  // Object.entries: muuttaa laskurin taulukoks
  const favoriteGenres = Object.entries(genreCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Statistics</Text>
      <Text style={styles.subtitle}>
        Your journey at a glance
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalAnime}</Text>
          <Text style={styles.statLabel}>Total Anime</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalEpisodes}</Text>
          <Text style={styles.statLabel}>Episodes Watched</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Anime Status</Text>
      <View style={styles.progressBar}>
        {statusTotal > 0 && (
          <>
            <View style={[styles.completedBar, {
              flex: completedCount
            }]}/>
            <View style={[styles.watchingBar, {
              flex: watchingCount
            }]}/>
            <View style={[styles.planBar, {
              flex: planToWatchCount
            }]}/>
            <View style={[styles.droppedBar, {
              flex: droppedCount
            }]}/>
          </>
        )}
      </View>

      <View style={styles.statusContainer}>
        <View style={styles.statusCard}>
          <Text style={styles.statNumber}>{completedCount}</Text>
          <Text style={styles.statLabel}>Completed</Text>
          <Text style={styles.percentage}>
            {getPercentage(completedCount)}%
          </Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statNumber}>{watchingCount}</Text>
          <Text style={styles.statLabel}>Watching</Text>
          <Text style={styles.percentage}>
            {getPercentage(watchingCount)}%
          </Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statNumber}>{planToWatchCount}</Text>
          <Text style={styles.statLabel}>Plan to Watch</Text>
          <Text style={styles.percentage}>
            {getPercentage(planToWatchCount)}%
          </Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statNumber}>{droppedCount}</Text>
          <Text style={styles.statLabel}>Dropped</Text>
          <Text style={styles.percentage}>
            {getPercentage(droppedCount)}%
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Favorite Genres</Text>
      {favoriteGenres.length === 0 ? (
        <Text style={styles.emptyText}>
          Add anime to see your favorite genres
        </Text>
      ) : (
        favoriteGenres.map(([genre, count]) => (
          <View key={genre} style={styles.genreCard}>
            <Text style={styles.genreName}>{genre}</Text>
            <Text style={styles.genreCount}>{count} anime</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
    marginBottom: 25,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f2f0fa',
    padding: 20,
    borderRadius: 12,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7866c6',
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15,
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statusCard: {
    width: '48%',
    backgroundColor: '#f2f0fa',
    padding: 16,
    borderRadius: 12,
  },
  statusNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7866c6',
  },
  statusLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 5,
  },
  genreCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f2f0fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  genreName: {
    fontSize: 15,
    fontWeight: '600',
  },
  genreCount: {
    fontSize: 13,
    color: '#7866c6',
  },
  emptyText: {
    color: '#777',
    marginTop: 5,
  },
  progressBar: {
    flexDirection: 'row',
    height: 14,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#e5e5e5',
    marginBottom: 15,
  },
  completedBar: {
    backgroundColor: '#7866c6',
  },
  watchingBar: {
    backgroundColor: '#5b9bd5',
  },
  planBar: {
    backgroundColor: '#e6b85c',
  },
  droppedBar: {
    backgroundColor: '#d97979',
  },
  percentage: {
    fontSize: 13,
    color: '#7866c6',
    fontWeight: '600',
    marginTop: 4,
  },
});
