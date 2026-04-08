
import { StyleSheet, Text, View, Pressable } from 'react-native';

const GoalItem = (props) => {
    return (
        <View style={styles.goalItem}>
             <Pressable onPress={props.onDeleteItem.bind(this, props.id)} android_ripple={{color: '#3d2ec2'}}
             style={({pressed}) => pressed && styles.pressedItem}>
       
                <Text style={styles.goalText}>{props.text}</Text>
            </Pressable>
        </View>
        
    )
}



const styles = StyleSheet.create({
    goalItem: {
        margin: 8,
        padding: 8,
        borderRadius: 6,
        textShadowColor: '#d03a92',
        backgroundColor: '#7a10de',
        color: 'white'
      },
    pressedItem: {
        opacity: 0.5,
    },
    goalText: {
        color: 'white'
    }
    
})

export default GoalItem;