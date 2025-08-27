import { StyleSheet, Text, View, Pressable, ScrollView } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useSelector, useDispatch } from "react-redux";
import { deleteHistory } from "../redux/slice";


export default function HistoryScreen() {

  const history = useSelector(state => state.translate.history);
  const dispatch = useDispatch();

  function handleClearHistory() {
    dispatch(deleteHistory());
  }


  return (
    <View style={styles.container}>
      {/* Header part */}
      <View style={styles.header}>
        <Text style={styles.font16}>History</Text>
        <Pressable style={styles.clearBtn} onPress={handleClearHistory}>
          <Text>Clear All History</Text>
          <AntDesign name="delete" size={14} color="black" />
        </Pressable>
      </View>

      {/* History list */}
      <ScrollView>
        {
          history.map((item, index) => (
            (
              <View style={styles.item} key={index}>
                <View >
                  <Text style={[styles.text, styles.font16]}>{item.text}</Text>
                </View>
                <View>
                  <Text style={[styles.font16]}>{item.result}</Text>
                </View>
                <View style={styles.separator} />
              </View>
            )
          ))
        }
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,

  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

  },
  item: {
    marginTop: 15,
  },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 120
  },
  text: {
    color: "#888",
    marginBottom: 5,
  },
  font16: {
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginTop: 10,
  },

});
