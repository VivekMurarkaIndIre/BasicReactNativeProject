import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, Modal,Image } from 'react-native';

const GoalInput = (props) => {
    const [enteredGoalText, setEnteredGoalText] = useState('');

    function goalInputHandler(enteredText) {
        setEnteredGoalText(enteredText);
    }

    function addGoalHandler() {
        props.onAddGoal(enteredGoalText);
        setEnteredGoalText('');
    }
    function isEmpty() {
        return enteredGoalText.trim().length === 0;
    }
    return (
        <Modal visible={props.visible} animationType='slide'>
        <View style={styles.inputContainer}>
              <Image source={require('../assets/images/goal.png')} style={{width: 100, height: 100}} />
            <TextInput
                style={styles.textInput}
                placeholder='Your First Goal'
                onChangeText={goalInputHandler}
                value={enteredGoalText}
            />
            <View style={{flexDirection: 'row', justifyContent: 'space-around', width: '60%'}}>
            {!isEmpty() && <Button title="Add Goal" onPress={addGoalHandler} />}
            <Button title="Close" color="#f31282" onPress={props.onCancel} />
            </View>
        </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
inputContainer : {
    flex: 1,
    // flexDirection: 'row',
    // justifyContent: 'space-around',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#5f1fc5',
    backgroundColor: '#311b6b',

  },
  textInput:{
    color: 'white',
    borderWidth: 1,
    borderColor: '#fff',
    width: '50%',
    marginRight: 8,
    padding: 8
  },
});

export default GoalInput;