import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { RootStackParamList } from '../types/RootStackProps';
import { NavigationProp, useNavigation } from '@react-navigation/native';

interface ListItemProps {
  id: string;
  name: string;
}

const HomeScreen = () => {
  const [favorites, setFavorite] = useState<string[]>([]);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const DATA = [
    { id: '1', name: 'Wireless Headphones' },
    { id: '2', name: 'Mechanical Keyboard' },
    { id: '3', name: 'Gaming Mouse' },
    { id: '4', name: '4K Monitor' },
  ];

  const toggleFavorite = (id: string) => {
    if (favorites.includes(id)) {
      setFavorite(favorites.filter(favId => favId !== id));
    } else {
      setFavorite([...favorites, id]);
    }
  };

  const renderItem = ({ item }: { item: ListItemProps }) => {
    const isFavorited = favorites.includes(item?.id);
    return (
      <View style={styles.itemContainer}>
        <Text style={styles.itemText}>{item.name}</Text>
        <TouchableOpacity
          style={[
            styles.button,
            isFavorited ? styles.favButton : styles.unfavButton,
          ]}
          onPress={() => toggleFavorite(item.id)}
        >
          <Text style={styles.buttonText}>
            {isFavorited ? '❤️ Favorited' : '🤍 Favorite'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product List</Text>
      <FlatList
        keyExtractor={item => item.id}
        data={DATA}
        renderItem={renderItem}
        extraData={favorites}
      />
      <TouchableOpacity
        onPress={() => navigation.navigate('ProductListScreen')}
        style={styles.buttonStyle}
      >
        <Text>{'ProductList'}</Text>
      </TouchableOpacity>
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>
          Total Favorites: {favorites.length}
        </Text>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemText: {
    fontSize: 16,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  unfavButton: {
    backgroundColor: '#f0f0f0',
  },
  favButton: {
    backgroundColor: '#ffe3e3',
  },
  buttonText: {
    fontWeight: '600',
  },
  summaryContainer: {
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    paddingVertical: 20,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonStyle: {
    marginBottom: 20,
    alignItems: 'center',
    backgroundColor: '#34908B',
    padding: 10,
    borderRadius: 25,
  },
});
