import { View, Text, StyleSheet, FlatList, Pressable, Image, Alert } from 'react-native';
import { useAnimeList } from '../../context/AnimeListContext';
import { WatchStatus } from '../../types/Anime';

const statuses: WatchStatus[] = [
  'Plan to Watch',
  'Watching',
  'Completed',
  'Dropped',
];

export default function MyAnimeList() {
  const { 
    animeList, 
    removeAnime, 
    updateAnimeStatus, 
    updateEpisodesWatched 
  } = useAnimeList();

  const confirmDel = (id: number, title: string) => {
    Alert.alert(
      'Remove anime',
      `Are you sure you want to remove "${title}" from your list?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeAnime(id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      {animeList.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your list is empty</Text>
          <Text style={styles.emptyText}>
            Start building your anime collection by adding anime from the Search page
          </Text>
        </View>
      ) : (
        <FlatList
          data={animeList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.animeItem}>
              {item.coverImage?.large && (
                <Image
                  source={{ uri: item.coverImage.large }}
                  style={styles.animeImage}
                />
              )}

              <View style={styles.animeInfo}>
                <Text style={styles.animeTitle}>
                  {item.title.english}
                </Text>

                <Text>
                  Episodes: {item.episodes ?? 'Unknown'}
                </Text>

                <Text style={styles.statusTitle}>
                  Status: {item.status}
                </Text>
                
                <View style={styles.statusContainer}>
                  {/* map luo jokaisel statuksel oman nappulan */}
                  {statuses.map((status) => (
                    <Pressable
                      key={status}
                      onPress={() => updateAnimeStatus(item.id, status)}
                      style={[
                        styles.statusButton,
                        //valitsee statuksen -> sininen
                        item.status === status && styles.selectedStatus,
                      ]}
                    >
                      <Text 
                        style={[
                        styles.statusText,
                        item.status === status && styles.selectedStatusText,
                      ]}
                      >
                        {status}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                <View style={styles.episodeContainer}>
                  <Text style={styles.episodeText}>
                    Episodes: {item.episodesWatched} / {item.episodes ?? '?'}
                  </Text>

                  <View style={styles.episodeButtons}>
                    <Pressable
                      style={styles.episodeButton}
                      onPress={() => 
                        updateEpisodesWatched(
                          item.id,
                          //estää - luku
                          Math.max(0, item.episodesWatched - 1)
                        )
                      }
                    >
                      <Text style={styles.episodeButtonText}>-</Text>
                    </Pressable>

                    <Pressable
                      style={styles.episodeButton}
                      onPress={() => 
                        updateEpisodesWatched(
                          item.id,
                          //estää kokonaisjaksojen ylittämistä
                          Math.min(
                            //jos kokonaisjaksojen määrä unknown, ylärajaa ei ole
                            item.episodes?? Infinity, 
                            item.episodesWatched + 1)
                        )
                      }
                    >
                      <Text style={styles.episodeButtonText}>+</Text>
                    </Pressable>
                  </View>
                </View>

                <Pressable
                  onPress={() => confirmDel(
                    item.id, item.title.english || 
                    item.title.romaji || 'Unknown anime'
                  )}
                  style={styles.removeButton}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  animeItem: {
    flexDirection: 'row',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  animeImage: {
    width: 90,
    height: 130,
    borderRadius: 8,
  },
  animeInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  animeTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  removeButton: {
    backgroundColor: '#d9534f',
    padding: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  removeText: {
    color: '#fff',
  },
  statusTitle: {
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 5,
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  statusButton: {
    backgroundColor: '#ddd',
    padding: 6,
    borderRadius: 6,
    marginTop: 4,
  },
  selectedStatus: {
    backgroundColor: '#4a90e2',
  },
  statusText: {
    fontSize: 11,
    color: '#333',
  },
  selectedStatusText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  episodeContainer: {
  marginTop: 10,
  },
  episodeText: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  episodeButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  episodeButton: {
    backgroundColor: '#4a90e2',
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  episodeButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  emptyText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    lineHeight: 21,
  },
});
