import { StyleSheet, Text, View, Button } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import React, { useEffect, useState } from 'react';
import TextRecognition from 'react-native-text-recognition';
import { useNavigation } from '@react-navigation/native';

const Camera_Screen = () => {
  const navigation = useNavigation();
  const [image, setImage] = useState(null);
  const [text, setText] = useState(null);

  useEffect(() => {
    launchImageLibrary({ mediaType: 'photo' }, (response) => {
      if (!response.didCancel && !response.errorCode) {
        setImage(response);
      }
    });
  }, []);
  
  useEffect(() => {
    (async () => {
      if (image && image.assets && image.assets.length > 0) {
        try {
          const result = await TextRecognition.recognize(image.assets[0].uri);
          console.log("OCR Result:", result);
          setText(result.join(" "));
        } catch (err) {
          console.log("OCR Error:", err);
        }
      }
    })();
  }, [image]);

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 35 , color: 'white'}}>Camera Screen</Text>
      {text ? <Text style={styles.result}>{text}</Text> : <Text style={{color: 'white', fontSize: 20, fontWeight: 600}}>No text detected yet</Text>}
      {text && (
        <Button 
          title="Use Text" 
          onPress={() => navigation.navigate("Calculator", { ocrText: text })} 
        />
      )}
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

export default Camera_Screen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'black',
    gap: 20,
  },
  result: {
    color: 'black',
    marginTop: 20,
    fontSize: 20,
    fontWeight: 600,
    textAlign: 'center',
    color: 'white'
  },
});
