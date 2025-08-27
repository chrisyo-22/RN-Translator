import { StyleSheet, Text, View, StatusBar, TextInput, Pressable, Keyboard } from "react-native";
import { useState } from "react";
import translate from "../api/translate";
import { useSelector, useDispatch } from "react-redux";
import { addHistory } from "../redux/slice";

export default function HomeScreen() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const curIndex = useSelector(state => state.translate.curIndex);
  const languages = useSelector(state => state.translate.LANGUAGE_LIST);
  const dispatch = useDispatch();

  const handleTranslate = () => {
    if (text.trim()) {
      // Dismiss keyboard when translating
      Keyboard.dismiss();
      translate(text, { from: "auto", to: languages[curIndex].code })
        .then(res => {
          setResult(res);
          //add to history
          dispatch(addHistory({ text: text, result: res }));
        }).catch(err => {
          console.log(err);
        });
    }
  }

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  }
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4b3c96" />
      {/* Language to be translated */}
      <View style={styles.lan}>
        <Text style={styles.lanTxt}>Language to be translated
          <Text style={{ color: "#1c1b21", fontWeight: "900" }}> {languages[curIndex].language} </Text>
        </Text>
      </View>

      {/* Translated language input*/}
      <TextInput
        multiline
        numberOfLines={10}
        style={styles.txtInput}
        placeholder="Enter the text to be translated"
        placeholderTextColor={"#c7c7c7"}
        textAlignVertical="top"
        value={text}
        onChangeText={(text) => setText(text)}
      />
      {/* Translate button/Area to display the translated text */}
      <Pressable style={styles.resultContainer} onPress={handleTranslate}>
        <Text style={styles.resultTitle}>Translated Text: </Text>
        <Text style={styles.resultText}>{result}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  lan: {
    // width: 250,
    height: 30,
    marginLeft: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  lanTxt: {
    color: "#888",
    fontSize: 14
  },
  txtInput: {
    borderColor: "grey",
    borderBottomWidth: 1,
    backgroundColor: "#fff",
    padding: 10,
    paddingTop: 15,
    flex: 0.7
  },
  resultContainer: {
    flex: 1,
    padding: 10
  },
  resultTitle: {
    fontSize: 18,
    marginBottom: 10
  }
});
