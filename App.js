// Import necessary components from React and React Native
import LottieView from 'lottie-react-native';
import { Image } from 'react-native';

import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList,
  ScrollView
} from 'react-native';

export default function App() {
  // STATE MANAGEMENT
  const [showTasks, setShowTasks] = useState(false);
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // FUNCTION: Add a new task
  const addTask = () => {
    if (task.trim()) {
      const newTask = {
        id: Date.now().toString(),
        text: task,
        completed: false
      };
      setTasks([...tasks, newTask]);
      setTask('');
    }
  };

  // FUNCTION: Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(item => 
      item.id === id 
        ? { ...item, completed: !item.completed } 
        : item
    ));
  };

  // FUNCTION: Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  // WELCOME PAGE - Beautiful design inspired by the mockup
  if (!showTasks) {
    return (
      <View style={styles.welcomeContainer}>
        {/* Background gradient effect */}
        <View style={styles.topSection}>
          {/* Illustration placeholder - you can add an image here later */}
          <View style={styles.illustrationContainer}>
            <LottieView
              source={require('./assets/check list.json')}   // your downloaded Lottie file
              autoPlay                                  // start automatically
              loop                                      // repeat forever
              style={{ width: 220, height: 220 }}       // size of animation
            />
          </View>

          {/* Title */}
          <Text style={styles.welcomeTitle}>Manage your Task</Text>
          
          {/* Subtitle */}
          <Text style={styles.welcomeSubtitle}>
            Organize all your to-dos in one and{'\n'}
            projects. Color tag them to set priorities{'\n'}
            and categories.
          </Text>
        </View>

        {/* Bottom Section with Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity 
            style={styles.startButton}
            onPress={() => setShowTasks(true)}
          >
            <Text style={styles.startButtonText}>Let's Get Started</Text>
            <View style={styles.arrowCircle}>
              <Text style={styles.arrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // TASK PAGE
  return (
    <View style={styles.container}>
      <View style={styles.header}>
       <View style={styles.titleContainer}>
  <Image
    source={require('./assets/tasks.png')}  // your logo image
    style={styles.logo}
  />
  <Text style={styles.title}>My Tasks</Text>
</View>

        <Text style={styles.subtitle}>Keep track of your daily tasks</Text>
      </View>
      
      {/* Input Section */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task..."
          placeholderTextColor="#999"
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Tasks Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{tasks.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={[styles.statBox, styles.statBoxMiddle]}>
          <Text style={styles.statNumber}>{tasks.filter(t => !t.completed).length}</Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{tasks.filter(t => t.completed).length}</Text>
          <Text style={styles.statLabel}>Done</Text>
        </View>
      </View>

      {/* List of Tasks */}
      <Text style={styles.sectionTitle}>On Going</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[
            styles.taskItem,
            item.completed && styles.taskItemCompleted
          ]}>
            <TouchableOpacity 
              style={styles.taskContent}
              onPress={() => toggleTask(item.id)}
            >
              <View style={[
                styles.checkbox,
                item.completed && styles.checkboxCompleted
              ]}>
                {item.completed && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={[
                styles.taskText,
                item.completed && styles.taskTextCompleted
              ]}>
                {item.text}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => deleteTask(item.id)}
            >
              <Text style={styles.deleteIcon}>×</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📝</Text>
            <Text style={styles.emptyText}>No tasks yet!</Text>
            <Text style={styles.emptySubtext}>Add your first task above</Text>
          </View>
        }
      />
    </View>
  );
}

// STYLES
const styles = StyleSheet.create({
  // WELCOME PAGE STYLES
  welcomeContainer: {
    flex: 1,
    backgroundColor: 'white', // white background like the mockup
  },
  topSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 60,
  },
  illustrationContainer: {
    marginBottom: 40,
  },
  illustrationCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#912b81',//violet shade
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#E086D3',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  illustrationEmoji: {
    fontSize: 70,
    color: 'white',
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2D2D2D',
    marginBottom: 15,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomSection: {
    paddingHorizontal: 30,
    paddingBottom: 50,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 30,
  },
  startButton: {
    backgroundColor: '#FF6B9D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 25,
    borderRadius: 30,
    shadowColor: '#FF6B9D',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  arrowCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  // TASK PAGE STYLES
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2D2D2D',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 15,
    color: '#999',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    fontSize: 16,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  addButton: {
    backgroundColor: '#FF6B9D',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B9D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addButtonText: {
    color: 'white',
    fontSize: 30,
    fontWeight: '300',
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#6C5CE7',  // Professional violet/purple
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  statBoxMiddle: {
    marginHorizontal: 10,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',  // White text for clear contrast
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 11,
    color: '#E8E4FF',  // Light violet for label
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D2D2D',
    marginBottom: 15,
  },
  taskItem: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  taskItemCompleted: {
    opacity: 0.6,
  },
  taskContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DDD',
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#FF6B9D',
    borderColor: '#FF6B9D',
  },
  checkmark: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  taskText: {
    fontSize: 16,
    color: '#2D2D2D',
    flex: 1,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFE4E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteIcon: {
    color: '#FF6B9D',
    fontSize: 24,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D2D2D',
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  titleContainer: {
  flexDirection: 'row',   // puts logo and text side by side
  alignItems: 'center',
  marginBottom: 20,
},

logo: {
  width: 30,
  height: 30,
  marginRight: 10,        // space between logo and text
},

title: {
  fontSize: 28,
  fontWeight: 'bold',
  color: '#333',
},

});