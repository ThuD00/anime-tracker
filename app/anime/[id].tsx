import { useLocalSearchParams } from 'expo-router';
import { View, StyleSheet, ActivityIndicator, ScrollView, Image } from 'react-native';
import { AnimeDetails } from "../../types/Anime";
import { getAnimeById } from '../../services/animeApi';
import { useEffect, useState } from 'react';
import { useAnimeList } from '../../context/AnimeListContext';
import { Button, Card, Chip, Text } from 'react-native-paper';

export default function AnimeDetailsScreen() {
  //lukee reitin mukana tulevan ID:n
  const { id } = useLocalSearchParams<{ id: string }>();
  const { animeList, addAnime, removeAnime } = useAnimeList();

  const [anime, setAnime] = useState<AnimeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isAdded = animeList.some((item) => item.id === anime?.id);
  
  //hakee animen tiedot ku sivu avataa
  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const data = await getAnimeById(id);
        setAnime(data)
      } catch (error) {
        console.log(error);
        setError(
          error instanceof Error ? error.message : 'Unknown error'
        );
        //setError('Failed to load anime details')
      } finally {
        setLoading(false);
      }
    };

    fetchAnime();
  }, [id]);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loading} />
  }

  if (error || !anime) {
    return (
      <View style={styles.container}>
        <Text>{error || 'Anime not found'}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        {anime.coverImage?.large && (
          <Image 
            source={{ uri: anime.coverImage.large }}
            style={styles.animeImage}
          />
        )}
        <Text style={styles.title}>
          {anime.title?.english || anime.title?.romaji || 'Unknown title'}
        </Text>
        <Text style={styles.idText}>AniList ID: {anime.id}</Text>
      </View>

      <Button
        mode="contained"
        buttonColor={isAdded ? '#d9534f' : '#6750A4'}
        onPress={() => {
          if (isAdded) removeAnime(anime.id);
          else addAnime(anime);
        }}
      >
        {isAdded ? 'Remove from My List' : 'Add to My List'}
      </Button>

      <View style={styles.genreContainer}>
        {anime.genres.map((genre) => (
          <Chip
            key={genre}
            style={styles.genreTag}
            textStyle={styles.genreText}
            compact
          >
            {genre}
          </Chip>
        ))}
      </View>
      
      <View style={styles.infoContainer}>
        <Card style={styles.infoCard}>
          <Card.Content>
            <Text variant="labelMedium" style={styles.infoLabel}>Score</Text>
            <Text variant="titleMedium" style={styles.infoValue}>
              ★ {anime.averageScore ?? 'N/A'}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard}>
          <Card.Content>
            <Text variant="labelMedium" style={styles.infoLabel}>Episodes</Text>
            <Text variant="titleMedium" style={styles.infoValue}>
              {anime.episodes ?? 'Unknown'}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard}>
          <Card.Content>
            <Text variant="labelMedium" style={styles.infoLabel}>Format</Text>
            <Text variant="titleMedium" style={styles.infoValue}>
              {anime.format ?? 'Unknown'}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard}>
          <Card.Content>
            <Text variant="labelMedium" style={styles.infoLabel}>Status</Text>
            <Text variant="titleMedium" style={styles.infoValue}>
              {anime.status ?? 'Unknown'}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard}>
          <Card.Content>
            <Text variant="labelMedium" style={styles.infoLabel}>Year</Text>
            <Text variant="titleMedium" style={styles.infoValue}>
              {anime.seasonYear ?? 'Unknown'}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.descriptionContainer}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.descriptionTitle}>
              About
            </Text>

            <Text variant="bodyMedium" style={styles.descriptionText}>
              {anime.description
                ?.replace(/<br\s*\/?>+/gi, '\n')
                .replace(/<[^>]*>/g, '')
                || 'No description available'}
            </Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    marginTop: 100,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  loading: {
    flex: 1,
  },
  id: {
    marginBottom: 15,
    color: 'gray',
  },
  animeImage: {
    width: 180,
    height: 250,
    borderRadius: 10,
    marginBottom: 15,
  },
  descriptionContainer: {
    backgroundColor: '#f2f0fa',
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  descriptionTitle: {
    color: '#7866c6',
    marginBottom: 10,
  },
  descriptionText: {
    color: '#555',
    lineHeight: 22,
  },
  addButton: {
    backgroundColor: '#6750A4',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 15,
  },
  idText: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  animeImages: {
    width: 180,
    height: 250,
    borderRadius: 12,
    marginBottom: 15,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 15,
  },
  genreTag: {
    backgroundColor: '#f2f0fa',
    borderRadius: 10,
  },
  genreText: {
    color: '#7866c6',
    fontSize: 12,
    fontWeight: '600',
  },
  infoContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 15,
  },
  infoCard: {
    width: '48%',
    backgroundColor: '#f2f0fa',
    borderRadius: 12,
  },
  infoLabel: {
    //fontSize: 12,
    color: '#888',
  },
  infoValue: {
    //fontSize: 16,
    fontWeight: 'bold',
    color: '#7866c6',
  },
});