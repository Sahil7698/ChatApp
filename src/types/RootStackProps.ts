import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  WelcomeScreen?: undefined;
  RegisterScreen?: undefined;
  LoginScreen?: undefined;
  HomeScreen?: undefined;
  AddProductScreen?: undefined;
  ProductListScreen?: undefined;
  ProductDetailsScreen?: { productId?: string | number };
};

export type RootRouteProps<RouteName extends keyof RootStackParamList> =
  RouteProp<RootStackParamList, RouteName>;