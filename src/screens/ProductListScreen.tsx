import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../types/RootStackProps';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store/store';
import { fetchProducts } from '../redux/slice/productSlice';
interface productProps {
  id: number;
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const ProductListScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { productData, isLoading } = useSelector(
    (state: RootState) => state.products,
  );
  // const [isLoading, setIsLoading] = useState(false);
  // const [productData, setProductData] = useState<productProps[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // const getProductListApi = async () => {
  //   setIsLoading(true);
  //   try {
  //     const response = await fetch('https://fakestoreapi.com/products', {
  //       method: 'get',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //     });
  //     const data = (await response.json()) as productProps[];
  //     setProductData(data);
  //     setIsLoading(false);
  //     const uniqueCategory = Array.from(
  //       new Set(data.map(item => item.category)),
  //     );
  //     console.log(uniqueCategory);
  //   } catch (error) {
  //     console.log(error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  useEffect(() => {
    // getProductListApi();
    dispatch(fetchProducts() as any);
  }, [dispatch]);

  const categories = useMemo(() => {
    // 'All' allows the user to reset the filter and see everything
    const uniqueCats = Array.from(
      new Set(productData.map(item => item?.category)),
    );
    return ['All', ...uniqueCats];
  }, [productData]);

  const filteredData = useMemo(() => {
    if (selectedCategory === 'All') {
      return productData;
    }
    return productData.filter(item => item.category === selectedCategory);
  }, [selectedCategory, productData]);

  const renderData = ({ item }: { item: productProps }) => {
    return (
      <TouchableOpacity
        style={styles.listStyle}
        onPress={() => {
          navigation.navigate('ProductDetailsScreen', { productId: item.id });
        }}
      >
        <View style={styles.productView}>
          <Image
            source={{ uri: item?.image }}
            style={styles.productImageStyle}
            resizeMode="contain"
          />
          <View style={styles.productDetailsView}>
            <Text style={styles.productTitle}>{item?.title}</Text>
            <Text style={styles.productPrice}>{`RS. ${item?.price}`}</Text>
            <Text style={styles.productPrice}>
              {item?.category.charAt(0).toUpperCase() + item?.category.slice(1)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.indicatorStyle}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <>
          {productData.length > 0 && (
            <View style={styles.tabBarContainer}>
              <FlatList
                data={categories}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item}
                renderItem={({ item }) => {
                  const isActive = selectedCategory === item;
                  return (
                    <TouchableOpacity
                      style={[
                        styles.tabButton,
                        isActive && styles.activeTabButton,
                      ]}
                      onPress={() => setSelectedCategory(item)}
                    >
                      <Text
                        style={[
                          styles.tabText,
                          isActive && styles.activeTabText,
                        ]}
                      >
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          )}
          <FlatList
            data={filteredData}
            renderItem={renderData}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No items found in this category.
              </Text>
            }
          />
        </>
      )}
    </View>
  );
};

export default ProductListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF4AF',
    paddingTop: 30,
    paddingHorizontal: 20,
  },
  indicatorStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  listStyle: {
    width: '100%',
    backgroundColor: '#34908B',
    marginBottom: 10,
    borderRadius: 10,
  },
  productImageStyle: { height: 100, width: 100 },
  productView: { flexDirection: 'row', padding: 10 },
  productDetailsView: { flex: 1, marginLeft: 10 },
  productTitle: { color: '#A5E9DD' },
  productPrice: { color: '#ffff' },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },
  tabButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginHorizontal: 3,
  },
  activeTabButton: {
    backgroundColor: '#34908B',
  },
  tabText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#fff',
  },
  tabBarContainer: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eaeaea',
  },
});
