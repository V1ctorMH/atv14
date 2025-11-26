// App.js
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { Platform, Linking } from 'react-native';

const Stack = createNativeStackNavigator();

const SAMPLE_NEWS = [
  {
    author: "Dan Peck",
    title: "Hurricane Hanna makes landfall around 5 p.m. on Saturday.",
    description: "Hurricane Hanna battered southern Texas with sustained winds of 75 mph and continued to deliver heavy rain and flash flooding as it moved inland late Saturday.",
    url: "https://abcnews.go.com/US/hurricane-hanna-makes-landfall-texas/story?id=71985566",
    source: "ABC News",
    image: "https://s.abcnews.com/images/US/hanna-swimmer-mo_hpMain_20200725-163152_2_4x3t_384.jpg",
    category: "general",
    language: "en",
    country: "us",
    published_at: "2020-07-26T01:04:23+00:00",
  },
  {
    author: "TMZ Staff",
    title: "Nicki Minaj's Husband Gets Permission To Be There For Baby's Birth",
    description: "Kenneth can be in the room when Nicki gives birth ... a judge just granted his request to tweak his pre-trial release conditions so he can travel with Nicki.",
    url: "https://www.tmz.com/2020/07/30/nicki-minaj-husband-asks-judge-be-there-child-birth/",
    source: "TMZ.com",
    image: "https://imagez.tmz.com/image/c1/4by3/2020/07/30/c115ad2dc849438a97a0ad3097b416df_md.jpg",
    category: "general",
    language: "en",
    country: "us",
    published_at: "2020-08-01T05:34:47+00:00",
  },
  {
    author: "Michael Rothstein",
    title: "New Lions safety Jayron Kearse suspended three games",
    description: "Kearse, 26, signed with the Lions in March after four seasons in Minnesota...",
    url: "https://www.espn.com/nfl/story/_/id/29572640/new-lions-safety-jayron-kearse-suspended-three-games",
    source: "ESPN",
    image: "https://a4.espncdn.com/combiner/i?img=%2Fphoto%2F2020%2F0111%2Fr651071_1296x729_16%2D9.jpg",
    category: "sports",
    language: "en",
    country: "us",
    published_at: "2020-07-31T23:23:14+00:00",
  },
];

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch (e) {
    return iso;
  }
}

function HomeScreen({ navigation }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // For this exercise we use the provided SAMPLE_NEWS.
    // To use a real API, replace this block with a fetch() to your news API.
    setTimeout(() => {
      setNews(SAMPLE_NEWS);
      setLoading(false);
    }, 500); // simulate small loading delay
  }, []);

  if (loading) {
    return (
      <View style={styles.center}> 
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={news}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('Details', { url: item.url, title: item.title })}
        >
          {item.image && (
            <Image source={{ uri: item.image }} style={styles.image} />
          )}
          <View style={{paddingTop: 8}}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.source} • {formatDate(item.published_at)}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

function DetailsScreen({ route }) {
  const { url } = route.params;

  if (Platform.OS === 'web') {
    if (typeof window !== "undefined") {
      window.location.href = url;
    }
    return null;
  }

  return (
    <View style={{ flex: 1 }}>
      <WebView source={{ uri: url }} startInLoadingState />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Notícias' }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={({ route }) => ({ title: route.params?.title || 'Detalhes' })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'column',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4
  },
  meta: {
    marginTop: 6,
    fontSize: 12,
    color: '#666'
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
