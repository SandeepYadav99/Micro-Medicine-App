import React from 'react';
import { View, ActivityIndicator, StyleSheet, Image as RNImage, StyleProp } from 'react-native';
import { Image as ExpoImage, ImageStyle } from 'expo-image';

type CustomImageProps = {
  uri?: string;
  width?: number | string;
  height?: number | string;
  fit?: 'cover' | 'contain' | 'stretch' | 'center' | 'repeat' | 'none' | 'fill' | 'scale-down' | 'inherit';
  errorComponent?: React.ReactNode;
};
const CustomImage: React.FC<CustomImageProps> = ({
  uri,
  width,
  height,
  fit = 'cover',
  errorComponent,
}) => {
  const [error, setError] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  const fallbackUri =
    'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop';

  const imageStyle: any =
    width && height
      ? { width, height }
      : StyleSheet.absoluteFillObject;

  if (error) {
    return errorComponent ? (
      errorComponent
    ) : (
      <RNImage
        source={require('../assets/no-image.jpg')}
        style={[imageStyle, { resizeMode: fit }]}
      />
    );
  }

  return (
    <View style={{ width: width ?? '100%', height: height ?? '100%' }}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="small" color="#aaa" />
        </View>
      )}
      <ExpoImage
        source={uri ?? fallbackUri}
        style={imageStyle}
        contentFit={fit}
        onLoadStart={() => setLoading(true)}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
      />
    </View>
  );
};

export default CustomImage;

const styles = StyleSheet.create({
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
    zIndex: 1,
  },
});
