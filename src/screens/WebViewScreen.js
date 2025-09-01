import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import { WebView } from 'react-native-webview';
import PushNotification from 'react-native-push-notification';
import CustomButton from '../components/CustomButton';
import Header from '../components/Header';

const WebViewScreen = ({ navigation }) => {
  useEffect(() => {
    PushNotification.createChannel({
      channelId: 'default',
      channelName: 'Default Channel',
    });

    PushNotification.configure({
      onNotification: function (notification) {
        if (notification?.data?.screen === 'VideoPlayer')
          navigation.navigate('VideoPlayer');
      },
      requestPermissions: Platform.OS === 'ios',
    });

    if (Platform.OS === 'android' && Platform.Version >= 33) {
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      ).then(result => {
        if (result !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert(
            'Permission Needed',
            'Please enable notifications in system settings for best experience.',
          );
        }
      });
    }
  }, [navigation]);

  const triggerNotification = (message, delay, goToVideo = false) => {
    setTimeout(() => {
      PushNotification.localNotification({
        channelId: 'default',
        title: 'App Notification',
        message,
        data: { screen: goToVideo ? 'VideoPlayer' : '' },
      });
    }, delay * 1000);
  };

  const headerRight = () => Alert.alert('This section is not functional yet!');

  return (
    <View style={styles.container}>
      <Header title="Web View" onRightPress={headerRight} />
      <WebView
        source={{ uri: 'https://reactnative.dev' }}
        style={styles.webview}
        onLoadEnd={() => {
          PushNotification.localNotification({
            channelId: 'default',
            title: 'WebView Loaded',
            message: 'Website finished loading 🎉',
          });
        }}
      />

      <View style={styles.buttons}>
        <CustomButton
          title="Notify: Hello User"
          onPress={() => triggerNotification('Hello from RN!', 3)}
        />
        <CustomButton
          title="Notify & Open Video"
          color="#10b981"
          onPress={() => {
            triggerNotification('Tap to watch video 🎥', 4, true);
            Alert.alert(
              'Tip',
              'Notification will arrive in 4s. Tap it to open Video Player.',
            );
          }}
        />
        <CustomButton
          title="Go to Video Player"
          color="#f59e0b"
          onPress={() => navigation.navigate('VideoPlayer')}
        />
      </View>
    </View>
  );
};

export default WebViewScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  webview: { flex: 1, borderBottomWidth: 1, borderColor: '#e5e7eb' },
  buttons: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#e5e7eb',
  },
});
