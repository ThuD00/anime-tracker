import { View, Text, StyleSheet, FlatList, Image, Alert } from 'react-native';
import { useAnimeList } from '../../context/AnimeListContext';
import { WatchStatus } from '../../types/Anime';
import { Button, IconButton } from 'react-native-paper';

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
    updateEpisodesWatched, 
    updateAnimeRating,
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
                  {item.title?.english || item.title?.romaji || 'Unknown anime'}
                </Text>

                <Text>
                  Episodes: {item.episodes ?? 'Unknown'}
                </Text>

                <Text style={styles.statusTitle}>
                  Status: {item.status}
                </Text>
                
                <View style={styles.statusContainer}>
                  {/*map luo jokaisel statuksel oman nappulan*/}
                  {statuses.map((status) => (
                    <Button
                      key={status}
                      //valitsee statuksen -> lila
                      mode={item.status === status ? 'contained' : 'outlined'}
                      compact
                      onPress={() => updateAnimeStatus(item.id, status)}
                      style={styles.statusButton}
                      labelStyle={styles.statusButtonText}
                    >
                      {status}
                    </Button>
                  ))}
                </View>

                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingTitle}>
                    My rating: {item.rating ?? 'Not rated'}
                    {item.rating !== null ? '/10' : ''}
                  </Text>

                  <View style={styles.ratingButtons}>
                    {/* taulukko x määrä alkiot, index: järjestysnro, +1 muuttaa nro välillä 1-x */}
                    {Array.from({ length: 10 }, (_, index) => index + 1).map((rating) => (
                      <IconButton
                        key={rating}
                        icon="star"
                        size={20}
                        iconColor={item.rating !== null && rating <= item.rating 
                          ? '#E5A000' 
                          : '#BDBDBD'}
                        onPress={() => updateAnimeRating(item.id, rating)}
                        style={styles.ratingIcon}
                      >
                      </IconButton>
                    ))}
                  </View>

                  {item.rating !== null && (
                    <Button
                      mode="text"
                      compact
                      textColor="#d9534f"
                      onPress={() => updateAnimeRating(item.id, null)}
                    >
                      Remove rating
                    </Button>
                  )}
                </View>

                <View style={styles.episodeContainer}>
                  <Text style={styles.episodeText}>
                    Episodes: {item.episodesWatched} / {item.episodes ?? '?'}
                  </Text>

                  <View style={styles.episodeButtons}>
                    <IconButton
                      icon="minus"
                      size={20}
                      iconColor="#ffffff"
                      style={styles.episodeButton}
                      onPress={() =>
                        updateEpisodesWatched(
                          item.id,
                          //estää neg luku
                          Math.max(0, item.episodesWatched - 1)
                        )
                      }
                    />

                    <IconButton
                      icon="plus"
                      size={20}
                      iconColor="#ffffff"
                      style={styles.episodeButton}
                      onPress={() =>
                        updateEpisodesWatched(
                          item.id,
                          //estää kokonaisjaksojen ylittämistä
                          //jos kokonaisjaksojen määrä unknown, ylärajaa ei ole
                          Math.min(item.episodes ?? Infinity, item.episodesWatched + 1)
                        )
                      }
                    />
                  </View>
                </View>

                <Button
                  mode="outlined"
                  textColor="#d9534f"
                  compact
                  onPress={() =>
                    confirmDel(
                      item.id,
                      item.title.english || item.title.romaji || 'Unknown anime'
                    )
                  }
                >
                  Remove
                </Button>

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
  animeItem: {
    flexDirection: 'row',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  animeImage: {
    width: 90,
    height: 160,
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
  statusTitle: {
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 5,
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  statusButton: {
    flexGrow: 1,
    flexBasis: '45%',
    margin: 0,
  },
  statusButtonText: {
    fontSize: 11,
  },
  episodeContainer: {
    marginTop: 10,
    marginBottom: 10,
  },
  episodeText: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  episodeButtons: {
    flexDirection: 'row',
    gap: 5,
  },
  episodeButton: {
    backgroundColor: '#6750A4', 
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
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
  ratingContainer: {
    marginTop: 10,
    marginBottom: 10,
  },
  ratingTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  ratingButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    //tila täsmälleen 5 * jonka leveys on 36
    width: 5 * 36,
  },
  ratingIcon: {
    margin: 0,
    width: 36,
    height: 36,
  },
});
