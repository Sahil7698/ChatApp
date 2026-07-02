import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';

interface recordProps {
  name: string;
  age: string;
}

const AddProductScreen = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [record, setRecord] = useState<any | string[]>([]);
  const [editIndex, setEditIndex] = useState(-1);

  const addData = () => {
    if (!name.trim() || !age.trim()) {
      Alert.alert('Please Enter Data');
    }

    if (editIndex !== -1) {
      const updatedRecords = [...record];
      updatedRecords[editIndex] = { name, age };
      setRecord(updatedRecords);
      setEditIndex(-1);
    } else {
      setRecord([...record, { name, age }]);
    }
    setName('');
    setAge('');
  };

  const editButton = (index: number) => {
    const records = record[index];

    setName(records.name);
    setAge(records.age);
    setEditIndex(index);
  };

  const deleteButton = (index: number) => {
    const updateRecords = record.filter((_: any, i: number) => i !== index);
    setRecord(updateRecords);
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: recordProps;
    index: number;
  }) => {
    return (
      <View style={styles.listStyle}>
        <Text>{item?.name}</Text>
        <Text>{item?.age}</Text>
        <TouchableOpacity onPress={() => editButton(index)}>
          <Text>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteButton(index)}>
          <Text>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <TextInput
        value={name}
        onChangeText={text => setName(text)}
        placeholder="Enter Name"
        style={styles.textInputStyle}
      />
      <TextInput
        value={age}
        onChangeText={v => setAge(v)}
        placeholder="Enter Age"
        style={styles.textInputStyle}
      />

      <TouchableOpacity style={styles.buttonStyle} onPress={addData}>
        <Text>{editIndex !== -1 ? 'Edit Data' : 'Add Data'}</Text>
      </TouchableOpacity>

      <FlatList data={record} renderItem={renderItem} />
    </View>
  );
};

export default AddProductScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  textInputStyle: {
    height: 50,
    borderRadius: 15,
    borderColor: 'black',
    borderWidth: 2,
    width: '100%',
    padding: 12,
    marginBottom: 15,
  },
  buttonStyle: {
    height: 50,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightblue',
    borderRadius: 15,
  },
  listStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});
