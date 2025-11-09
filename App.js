import { useState } from 'react';
import { StyleSheet, View, FlatList, Text, Image, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ActionButton from './components/ActionButton';
import EntryCard from './components/EntryCard';

export default function App() {
  const [entries, setEntries] = useState([
    {
      id: '1',
      title: 'Sample Entry',
      caption: 'This is a sample journal entry to demonstrate the app',
      imageUrl: 'https://picsum.photos/200',
      date: new Date().toLocaleDateString(),
    },
  ]);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');

  // Add new entry function
  const addEntry = (newEntry) => {
    // HINT: Use Activity 03 pattern
    setEntries([...entries, { ...newEntry, id: Date.now().toString(), date: new Date().toLocaleDateString() }]);
  };

  // Delete entry function
  const deleteEntry = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  // TODO: View entry detail function
  const viewEntry = (entry) => {
    setSelectedEntry(entry);
  };

  // TODO: Go back to list function
  const backToList = () => {
    setSelectedEntry(null);
  };

  // TODO: Implement simple navigation with conditional rendering
  if (selectedEntry) {
    return (
      <View style={styles.container}>
        {/* Detail View - you build this! */}
        <ActionButton title="← Back" onPress={backToList} variant="secondary" />
        <Image source={{ uri: selectedEntry.imageUrl }} style={styles.detailImage} />
        <Text style={styles.detailTitle}>{selectedEntry.title}</Text>
        <Text style={styles.detailCaption}>{selectedEntry.caption}</Text>
        <Text style={styles.detailDate}>{selectedEntry.date}</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Photo Journal</Text>

      {/* List View (from Activity 03 FlatList pattern) */}
      {entries.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No journal entries yet</Text>
          <Text style={styles.emptySubtext}>Tap "New Entry" to start!</Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EntryCard 
              entry={item} 
              onPress={() => viewEntry(item)}
              onDelete={deleteEntry}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Add Entry Form */}
      {showAddForm && (
        <View style={styles.formContainer}>
          <TextInput
            placeholder="Entry Title"
            value={newTitle}
            onChangeText={setNewTitle}
            style={styles.input}
          />
          <TextInput
            placeholder="Write your thoughts..."
            value={newCaption}
            onChangeText={setNewCaption}
            multiline
            style={[styles.input, styles.multilineInput]}
          />
          <ActionButton
            title="Save Entry"
            onPress={() => {
              addEntry({ title: newTitle, caption: newCaption, imageUrl: 'https://picsum.photos/200' });
              setNewTitle('');
              setNewCaption('');
              setShowAddForm(false);
            }}
          />
        </View>
      )}

      {/* New Entry Button */}
      <View style={styles.footer}>
        <ActionButton 
          title="+ New Entry" 
          onPress={() => setShowAddForm(true)} 
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingBottom: 80, // Add padding to prevent content from being hidden behind the form
  },
  formContainer: {
    padding: 16,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    padding: 16,
    paddingTop: 60, // Safe area
    backgroundColor: '#fff',
  },
  listContent: {
    paddingBottom: 100,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  // Detail view styles
  detailImage: {
    width: '100%',
    height: 300,
    marginTop: 60,
  },
  detailTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 16,
  },
  detailCaption: {
    fontSize: 16,
    color: '#666',
    paddingHorizontal: 16,
    lineHeight: 24,
  },
  detailDate: {
    fontSize: 14,
    color: '#999',
    padding: 16,
  },
});
