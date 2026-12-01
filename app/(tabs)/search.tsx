import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, 
         Pressable, ActivityIndicator, Image } from 'react-native';
import { searchAnime } from '../../services/animeApi';
import { Anime } from '../../types/Anime';
import { router } from 'expo-router';
import { Button, TextInput } from 'react-native-paper';

export default function SearchAnime() {
  const [searchQuery, setSearchQuery] = useState('');
  const [result, setResult] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  //Virhekäsittely: 403
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  
  const handleSearch = async () => {
    //hakukenttä ei tyhjä
    if (!searchQuery.trim()) return;

    setSearched(true);
    setLoading(true);
    setError('');
    setResult([]);

    try {
      const anime = await searchAnime(searchQuery);
      setResult(anime);
    } catch (error) {
      //console.error('failed: ', error)
      setError('Failed to search anime. Please try again after few seconds');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Search Anime</Text>
      <Text>Find anime you want to watch</Text>

      <View style={styles.searchContainer}>
        <TextInput
          mode="outlined"
          placeholder="Search anime..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          right={
            searchQuery.length > 0 ? (
              <TextInput.Icon
                icon="close"
                onPress={() => {
                  setSearchQuery('');
                  setResult([]);
                  setError('');
                  setSearched(false);
                }}
              />
            ) : null
          }
        />
      </View>

      <Button
        mode='contained'
        onPress={handleSearch}
        disabled={loading}
        style={styles.searchButton}
      >
        Search
      </Button>

      {loading && (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      )}

      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      {/* !loading: varmistaa ettei n näytetä kesken haun */}
      {!loading && result.length > 0 && (
        <Text style={styles.resultCount}>
          Found {result.length} anime
        </Text>
      )}

      {result.map((anime) => (
        <Pressable 
          key={anime.id} 
          style={styles.resultCard}
          //push: navigoi uudelle sivulle
          onPress={() => router.push(`/anime/${anime.id}`)}
        >
          {/* tarkistaa onko kuva olemassa */}
          {anime.coverImage?.large && (
            <Image 
            source={{ uri: anime.coverImage.large }}
            style={styles.resultImage}
            />
          )}

          <View style={styles.resultInfo}>
            <Text style={styles.animeTitle}>
              {anime.title?.english || anime.title?.romaji || 'Unknown title'}
            </Text>

            {anime.format && (
              <Text style={styles.animeFormat}>
                {anime.format}
              </Text>
            )}

            <Text>★ {anime.averageScore ?? 'N/A'}</Text>

            <Text>
               Episodes: {anime.episodes ?? 'Unknown'}
            </Text>
          </View>
        </Pressable>
      ))}

      {/* haku ei ole käynnis/tuloksia x/!hakukenttä.empty/!virhe */}
      {!loading && searched && result.length === 0 && searchQuery.trim() !== '' && !error && (
          <Text style={styles.noResults}>
            No anime found. Try another search.
          </Text>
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
    marginBottom: 10,
  },
  searchButton: {
    backgroundColor: '#7866c6',
    padding: 5, 
    borderRadius: 10,
    marginTop: 10,
  },
  resultCard: {
    flexDirection: 'row',
    marginTop: 15,
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  resultImage: {
    width: 80,
    height: 110,
    borderRadius: 8,
  },
  resultInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  errorText: {
    color: 'red',
    marginTop: 15,
  },
  animeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  noResults: {
    marginTop: 20,
    textAlign: 'center',
    color: '#777',
    fontSize: 14,
  },
  resultCount: {
    marginTop: 20,
    marginBottom: 5,
    fontSize: 14,
    color: '#777',
  },
  searchContainer: {
    //pysyy norm asettelus mut sen sisäl olevia muit
    //elementtejä voi sijoittaa suhtees siihen
    position: 'relative',
    justifyContent: 'center',
  },
  animeFormat: {
    alignSelf: 'flex-start',
    backgroundColor: '#e8e8e8',
    color: '#555',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 5,
  },
});
