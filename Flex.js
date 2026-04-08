import React from 'react';
import {StyleSheet, View} from 'react-native';

const Flex = () => {
  return (
    <View
      style={[
        styles.container,
        {
       
          flexDirection: 'column',// default is column
        //   flexDirection: 'row-reverse' 
        },
      ]}>
      <View style={{flex: 1, height: 50, width: '80%', backgroundColor: 'red'}} />
      <View style={{flex: 2, height: 50, width: '80%', backgroundColor: 'darkorange'}} />
      <View style={{flex: 3, height: 50, width: '80%', backgroundColor: 'green'}} />
    </View>
  );
};
    
const styles = StyleSheet.create({
  container: {
    flex: 6,
    padding: 50,
    justifyContent: 'stretch', // default is stretch
    alignItems: 'flex-end', // default is stretch; centers children on cross axis. If children have no height, they may disappear because they're centered but have no size.
  },
});

export default Flex;