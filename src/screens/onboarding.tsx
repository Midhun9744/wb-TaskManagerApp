import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

const {width} = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

const slides = [
  {
    id: '1',
    title: 'Organize Your Tasks',
    description:
      'Create, manage and track your daily tasks with ease.',
    image:
      'https://cdn-icons-png.flaticon.com/512/9068/9068756.png',
  },
  {
    id: '2',
    title: 'Stay Productive',
    description:
      'Never miss an important deadline with reminders.',
    image:
      'https://cdn-icons-png.flaticon.com/512/3094/3094837.png',
  },
  {
    id: '3',
    title: 'Achieve Your Goals',
    description:
      'Complete your tasks and improve your productivity every day.',
    image:
      'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  },
];

const Onboarding = ({navigation}: Props) => {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / width,
    );
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
      });
    } else {
      navigation.navigate('Login');
    }
  };

  return (
    <LinearGradient
      colors={['#6C63FF', '#8B80FF']}
      style={styles.container}>
      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => navigation.navigate('Login')}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.slide}>
            <Image
              source={{uri: item.image}}
              style={styles.image}
              resizeMode="contain"
            />

            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.description}>
              {item.description}
            </Text>
          </View>
        )}
      />

      <View style={styles.bottomContainer}>
        <View style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={nextSlide}>
          <Text style={styles.buttonText}>
            {currentIndex === slides.length - 1
              ? 'Get Started'
              : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  skipButton: {
    marginTop: 50,
    alignSelf: 'flex-end',
    marginRight: 20,
  },

  skipText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  slide: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  image: {
    width: 260,
    height: 260,
    marginBottom: 40,
  },

  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  description: {
    marginTop: 20,
    color: '#F3F3F3',
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 25,
  },

  bottomContainer: {
    marginBottom: 50,
    alignItems: 'center',
  },

  dotsContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D1D1D1',
    marginHorizontal: 5,
  },

  activeDot: {
    width: 28,
    backgroundColor: '#fff',
  },

  button: {
    backgroundColor: '#fff',
    width: width - 60,
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#6C63FF',
    fontWeight: 'bold',
    fontSize: 18,
  },
});