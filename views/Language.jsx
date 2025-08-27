import { StyleSheet, Text, View, ScrollView, Pressable } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useSelector, useDispatch } from "react-redux";
import { changeLan } from "../redux/slice";

export default function LanguageScreen() {
  const languages = useSelector(state => state.translate.LANGUAGE_LIST);
  const curIndex = useSelector(state => state.translate.curIndex);
  const dispatch = useDispatch();


  function handleChangeLan(index) {
    dispatch(changeLan(index));
  }

  return (
    <ScrollView >
      {
        languages.map((item, index) => (
          <Pressable key={index} onPress={() => handleChangeLan(index)}>
            {index === curIndex ?
              (<View style={[styles.lanItem, styles.selected]}>
                <Text style={styles.languageText}>{item.language} </Text>
                <AntDesign name="check" size={15} color="#555" style={{ marginRight: 10 }} />
              </View>) :
              (<View style={styles.lanItem}>
                <Text style={styles.languageText}>{item.language} </Text>
              </View>)}
          </Pressable>
        ))
      }
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  lanItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  selected: {
    paddingRight: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  languageText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
