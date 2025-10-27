import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const GridImage = () => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.box}>
        <Image
        source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRInwp3KwXrDSLlYu5VB6A5wwEG-yblJD_EOw&s' }}
        style={styles.image}/>
    </View>
    <View style={styles.box}>
          <Image
            source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRInwp3KwXrDSLlYu5VB6A5wwEG-yblJD_EOw&s' }}
      style={styles.image}/>
    </View>
    </View>
      <View style={styles.row}>
      <View style={styles.box}>
        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRInwp3KwXrDSLlYu5VB6A5wwEG-yblJD_EOw&s' }}
        style={styles.image}/>
        </View>
        <View style={styles.box}>
          <Image
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRInwp3KwXrDSLlYu5VB6A5wwEG-yblJD_EOw&s' }}
            style={styles.image}/>
        </View>
 </View>
 </View>
 )
}

export default GridImage;

const styles = StyleSheet.create({
  container:{
    
    justifyContent:'center',
    alignItems:'center',
    padding: 20,
  },
  row:{
    flexDirection:'row',
    marginBottom:20,
  },
  box:{
    width:180,
    height:140,
    backgroundColor:'#1e293b',
    borderRadius:12,
    marginHorizontal:10,
    overflow:'hidden',
  },
  image:{
    width:'100%',
    height:'100%',
    resizeMode:'cover',
  },
});