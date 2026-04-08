
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, ScrollView, FlatList,Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import GoalInput from './component/GoalInput';
import GoalItem from './component/GoalItem';


/** Part 1 
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={{margin: 16, borderWidth: 1, borderColor: 'red', padding: 16}}>Hello World !</Text>
      <Text style = {styles.textBorderRed}> Using Style Sheet</Text>
      <Button title='Tap Me'/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBorderRed: {
    margin: 16,
    borderWidth: 2,
    borderColor: 'blue',
    padding: 16
  }
});
*/



export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  const [modalIsVisible, setModalIsVisible] = useState(false);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function addGoalHandler(enteredGoalText) {
    setCourseGoals(currentCourseGoals => [
      ...currentCourseGoals,
      { id: Math.random().toString(), text: enteredGoalText }
    ]);
  }

  function deleteGoalHandler(id) {
    setCourseGoals(currentCourseGoals => {
      return currentCourseGoals.filter((goal) => goal.id !== id);
    });
  }

  function endAddGoalHandler() {
    setModalIsVisible(false);
  }

  return (
    <>
    <StatusBar style="light" />
    <View style={styles.appContainer}>
        <Pressable style={styles.addGoalButton} onPress={startAddGoalHandler}>
    <Text style={{ color: 'white', textAlign: 'center' }}>Add New Goal</Text>
  </Pressable>
      {modalIsVisible && <GoalInput onAddGoal={addGoalHandler} onCancel={endAddGoalHandler} />}
      <View style={styles.goalContainer}>
      
        <Text style={{color: 'white', fontSize: 18, marginBottom: 8}}> My Goals</Text>
        <FlatList
          data={courseGoals}
          renderItem={(itemData) => {
            return (
              <GoalItem
                text={itemData.item.text}
                onDeleteItem={() => deleteGoalHandler(itemData.item.id)}
              />
            );
          }}
          keyExtractor={(item, index) => item.id}
        />
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor : "#311b6b"

  },
  addGoalButton: {
    backgroundColor: '#f31282',
    color: 'white',
    padding: 8,
    borderRadius: 6,
    marginBottom: 16
  },
  goalContainer: {
    flex: 4,
      marginTop: 16,
        borderWidth: 1,
        borderColor: '#fff',
         backgroundColor: '#5f1fc5',
          padding: 16,
           borderRadius: 6,
            color: 'white'  
  },
})



// export default function App() {
//   return (
//     <Flex />
//   )
// }



