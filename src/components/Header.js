import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import React from 'react';
import { ArrowLeft, Bell } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const Header = ({ title = 'My App', onRightPress }) => {
  const navigation = useNavigation();
  const route = useRoute();

  const backHandler = () => {
    if (route.name === 'WebView') {
      BackHandler.exitApp();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconBtn} onPress={backHandler}>
        <ArrowLeft size={24} color="#fff" strokeWidth={2} />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <TouchableOpacity style={styles.iconBtn} onPress={onRightPress}>
        <Bell size={24} color="#fff" strokeWidth={2} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e293b',
    elevation: 4,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 20,
  },
});
