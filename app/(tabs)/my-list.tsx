import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { useAnimeList } from '../../context/AnimeListContext';

export default function MyAnimeList() {
  const { animeList, removeAnime } = useAnimeList();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Anime List</Text>

      {animeList.length === 0 ? (
        <Text>No anime added yet</Text>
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
                <Pressable
                  onPress={() => removeAnime(item.id)}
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
});
