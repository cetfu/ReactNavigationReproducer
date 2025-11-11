import React from 'react';
import { Button, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createStaticNavigation,
  StaticParamList,
  useNavigation,
} from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  const rootStack = () => {
    return navigation.getParent('RootStackId');
  };

  const onPress = () => {
    const root = rootStack();
    console.log(root?.getState());
  };

  return (
    <View style={{ flex: 1 }}>
      <Text>Home Screen</Text>
      <Button title={'get root stack'} onPress={onPress} />
    </View>
  );
};

const RootStack = createNativeStackNavigator({
  id: 'RootStackId',
  screens: {
    Home: HomeScreen,
  },
});

const Navigator = createStaticNavigation(RootStack);

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

const App = () => {
  return <Navigator />;
};

export default App;
