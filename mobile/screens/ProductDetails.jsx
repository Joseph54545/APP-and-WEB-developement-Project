import {
  View,
  Text,
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import Carousel from 'react-native-snap-carousel';
import { colors, defaultStyle, formStyles } from '../styles/style';
import Header from '../components/Header';
import { Avatar, Button } from 'react-native-paper';
import Toast from 'react-native-toast-message';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import { getProductDetail } from '../stateManagement/actions/productAction';

const SLIDER_WIDTH = Dimensions.get('window').width;
const ITEM_WIDTH = SLIDER_WIDTH;

export const iconOptions = {
  size: 20,
  style: {
    borderColor: 5,
    backgroundColor: colors.color5,
    height: 25,
    width: 25,
  },
};

const ProductDetails = ({ route: { params } }) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [quantity, setQuantity] = useState(1);

  const { product, loading } = useSelector((state) => state.product) || {}; // Ensure state is defined
  const name = product?.name || '';
const price = product?.price || 0;
const stock = product?.stock || 0;
const description = product?.description || '';
const images = Array.isArray(product?.images) ? product.images : [];
// Ensure product exists with images array

  const isCarousel = useRef(null);

  const decrementQty = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const incrementQty = () => {
    if (stock > quantity) {
      setQuantity((prev) => prev + 1);
    } else {
      Toast.show({ type: 'error', text1: 'Maximum value added' });
    }
  };

  const addToCartHandler = () => {
    if (stock === 0) {
      Toast.show({ type: 'error', text1: 'Out of Stock' });
      return;
    }
    dispatch({
      type: 'addToCart',
      payload: {
        product: params?.id,
        name,
        price,
        image: images.length > 0 ? images[0]?.url : '',
        stock,
        quantity,
      },
    });
    Toast.show({ type: 'success', text1: 'Added To Cart' });
  };

  useEffect(() => {
    if (params?.id) {
      dispatch(getProductDetail(params.id));
    }
  }, [dispatch, isFocused, params?.id]);

  return (
    <View style={{ ...defaultStyle, padding: 0, backgroundColor: colors.color1, paddingTop: 125 }}>
      <Header back={true} />

      {loading ? (
        <ActivityIndicator size="large" color={colors.color3} style={{ marginVertical: 20 }} />
      ) : images && images.length > 0 ? (
        <Carousel
          layout="stack"
          sliderWidth={SLIDER_WIDTH}
          itemWidth={ITEM_WIDTH}
          ref={isCarousel}
          data={Array.isArray(images) ? images : [{ url: 'https://via.placeholder.com/300' }]} // Ensure it's an array
          renderItem={({ item }) => <CarouselCardItem item={item} />} // Fixed function call
        />
      ) : (
        <Text style={style.noImageText}>No images available</Text>
      )}

      <View style={style.productContainer}>
        <Text numberOfLines={2} style={{ fontSize: 25 }}>{name || 'Product Name'}</Text>
        <Text style={{ fontSize: 18, fontWeight: '900' }}>${price || '0.00'}</Text>
        <Text numberOfLines={8} style={style.description}>{description || 'No description available.'}</Text>

        <View style={style.quantityContainer}>
          <Text style={{ color: colors.color3, fontWeight: '100' }}>Quantity</Text>
          <View style={style.quantityControls}>
            <TouchableOpacity onPress={decrementQty}>
              <Avatar.Icon icon={'minus'} {...iconOptions} />
            </TouchableOpacity>
            <Text style={style.quantity}>{quantity}</Text>
            <TouchableOpacity onPress={incrementQty}>
              <Avatar.Icon icon={'plus'} {...iconOptions} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity activeOpacity={0.9} onPress={addToCartHandler}>
          <Button icon={'cart'} style={style.btn} textColor={colors.color2}>
            Add To Cart
          </Button>
        </TouchableOpacity>
      </View>
    </View>
  ); 
};

const CarouselCardItem = ({ item }) => (
  <View style={style.container}>
    <Image
      source={{ uri: item?.url || 'https://via.placeholder.com/300' }}
      style={style.image}
    />
  </View>
);

const style = StyleSheet.create({
  container: { backgroundColor: colors.color1, width: ITEM_WIDTH, height: 270 },
  image: { width: ITEM_WIDTH, resizeMode: 'contain', height: 210 },
  noImageText: { textAlign: 'center', fontSize: 16, color: 'gray', marginVertical: 20 },
  productContainer: {
    backgroundColor: colors.color2,
    padding: 35,
    flex: 1,
    marginTop: -360,
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
  },
  description: { letterSpacing: 2, lineHeight: 20, marginVertical: 15 },
  quantityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  quantityControls: {
    width: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantity: {
    backgroundColor: colors.color4,
    height: 25,  
    width: 25,
    textAlignVertical: 'center',
    textAlign: 'center',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: colors.color5,
  },
  btn: {
    backgroundColor: colors.color3,
    borderRadius: 100,
    padding: 5,
    marginVertical: 35,
  },
});

export default ProductDetails;
