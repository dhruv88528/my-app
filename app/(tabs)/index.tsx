import { StyleSheet, Text, View, FlatList, TouchableOpacity} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native-gesture-handler'
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Phone from '@/components/phone/Phone';
import {iconData} from '@/assets/dataset/iconDataset';
// import IconCard from '@/components/global/IconCard';
import GridImage from '@/components/global/GridImage';
import Other from '@/components/global/Other';
import { ScrollView } from 'react-native';
const index = () => {
return (
    <ScrollView >
      <SafeAreaView>
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Search "
          />
          <EvilIcons name="search" size={24} color="black" style={{position:'absolute', right: 20, alignContent:'center',}}/>
       
      </View>
      
      <Phone />

      <FlatList
            data={iconData}
            showsHorizontalScrollIndicator={false}

            style={{ maxHeight: 95 }}
            horizontal renderItem={({ item, index }) => {
              return (
                <View>

                <View style={styles.icon}>{item.icon}</View>
                <Text style={{color:'black', fontSize:12, textAlign:'center'}}>{item.name}</Text>
                </View>
              )
            }}

          />
      <GridImage />
      <Other />
      <GridImage />
    </SafeAreaView>
    </ScrollView>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    
  },
  input: {
    width: '95%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingLeft: 10,
    borderRadius: 5,
    alignItems: 'center',
    flexDirection: 'row',
    
  },
  icon: {
    borderRadius: 37,
    width: 75,
    backgroundColor: 'black',
    height: 75,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 12,
  },

})
   