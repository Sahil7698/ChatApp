import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../types/RootStackProps';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const ProductDetailsScreen = () => {
  const route =
    useRoute<RouteProp<RootStackParamList, 'ProductDetailsScreen'>>();
  console.log(route.params?.productId, 'route.params?.productId');
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [productDetails, setProductDetails] = useState<any>(null);

  useEffect(() => {
    const getProductDetailsApi = async () => {
      try {
        const response = await fetch(
          `https://fakestoreapi.com/products/${route.params?.productId}`,
          {
            method: 'get',
            headers: {
              'Content-Type': 'application/json',
            },
          },
        );
        const data = await response.json();
        console.log(data, 'Product Details');
        setProductDetails(data);
      } catch (error) {
        console.log(error, 'Error fetching product details');
      }
    };

    getProductDetailsApi();
  }, [route.params?.productId]);

  return (
    <View style={styles.container}>
      <View style={styles.headerStyle}>
        <TouchableOpacity
          style={styles.backButtonStyle}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Text>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTextStyle}>Product Details</Text>
      </View>
      {productDetails ? (
        <View>
          <Image
            source={{ uri: productDetails.image }}
            style={styles.productImage}
          />
          <Text style={styles.productTitle}>Title: {productDetails.title}</Text>
          <Text style={styles.productPrice}>Price: {productDetails.price}</Text>
          <Text style={styles.productCategory}>
            Category:{' '}
            {productDetails.category.charAt(0).toUpperCase() +
              productDetails.category.slice(1)}
          </Text>
          <Text style={styles.productRating}>
            Rating: {productDetails.rating?.rate}
          </Text>
          <Text style={styles.productCount}>
            Count: {productDetails.rating?.count}
          </Text>
          <Text style={styles.productDescription}>
            Description: {productDetails.description}
          </Text>
        </View>
      ) : (
        <ActivityIndicator size="large" />
      )}
    </View>
  );
};

export default ProductDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF4AF',
    paddingTop: 30,
    paddingHorizontal: 20,
  },
  headerStyle: {
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTextStyle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  backButtonStyle: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#34908B',
    alignSelf: 'flex-start',
  },
  productImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  productTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  productCategory: {
    fontSize: 16,
    marginBottom: 10,
  },
  productRating: {
    fontSize: 16,
    marginBottom: 10,
  },
  productCount: {
    fontSize: 16,
    marginBottom: 10,
  },
  productDescription: {
    fontSize: 16,
    marginBottom: 10,
  },
});
