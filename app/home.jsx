
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DATA = [
  {
    id: '1',
    title: 'Bước 1 Xác định nhu cầu khách hàng',
    content: 'Vũ Văn Hoàng sắp đến hẹn lúc 01/08/2020 9:00',
    time: '20/08/2020, 06:00',
    icon: 'checkmark-circle',
  },
  {
    id: '2',
    title: 'Bạn có khách hàng mới',
    content: 'Chúc mừng bạn, bạn có khách hàng mới. Hãy mau chóng liên lạc ngay.',
    time: '20/08/2020, 06:00',
    icon: 'people',
  },
  {
    id: '3',
    title: 'Khách hàng được chia sẻ bị trùng',
    content: 'Rất tiếc, khách hàng được chia sẻ đã tồn tại.',
    time: '20/08/2020, 06:00',
    icon: 'people',
  },
  {
    id: '4',
    title: 'Công việc sắp đến hạn trong hôm nay',
    content: 'Bạn có 17 công việc sắp đến hạn.',
    time: '20/08/2020, 06:00',
    icon: 'checkmark-circle',
  },
  {
    id: '5',
    title: 'Công việc đã quá hạn',
    content: 'Bạn có 17 công việc bị quá hạn.',
    time: '20/08/2020, 06:00',
    icon: 'checkmark-circle',
  },
];

export default function App() {
  const renderItem = ({ item, index }) => (
    
    <View
      style={[
        styles.item,
        { backgroundColor: index % 2 === 0 ? '#f5f7fb' : '#ffffff' },
      ]}
    >
      <Ionicons name={item.icon} size={28} color="#3b5cff" />
      <View style={styles.textBox}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.content}>{item.content}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Trang Chủ</Text>

      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 15,
  },

  item: {
    flexDirection: 'row',
    padding: 15,
  },

  textBox: {
    marginLeft: 10,
    flex: 1,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 15,
  },

  content: {
    color: '#555',
    marginTop: 4,
  },

  time: {
    marginTop: 4,
    color: '#999',
    fontSize: 12,
  },
});