import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  StatusBar,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  TextInput,
  Modal,
  Alert
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

export default function App() {
  const [members, setMembers] = useState([
    { id: '1', name: 'Emily Ruth', role: 'Admin', avatar: 'https://ui-avatars.com/api/?name=Emily+Ruth&background=0D8ABC&color=fff', status: 'online' },
    { id: '2', name: 'James Lee', role: 'Recipient', avatar: 'https://ui-avatars.com/api/?name=James+Lee&background=7B61FF&color=fff', status: 'online' },
    { id: '3', name: 'Sara Khan', role: 'Member', avatar: 'https://ui-avatars.com/api/?name=Sara+K&background=FFB000&color=fff', status: 'offline' },
    { id: '4', name: 'Liam Zhang', role: 'Member', avatar: 'https://ui-avatars.com/api/?name=Liam+Z&background=20C997&color=fff', status: 'online' }
  ]);

  const [transactions, setTransactions] = useState([
    { id: 't1', date: '2025-02-01', desc: 'Rent, Feb 2025', amount: '€850', status: 'pending' },
    { id: 't2', date: '2025-01-01', desc: 'Rent, Jan 2025', amount: '€850', status: 'paid' },
    { id: 't3', date: '2024-12-01', desc: 'Rent, Dec 2024', amount: '€850', status: 'paid' }
  ]);

  const [pinned, setPinned] = useState([
    { id: 'p1', sender: 'Emily Ruth', content: 'Maintenance inspection on 2025-12-02 at 10:00', date: 'Nov 12, 2025', time: '10:30 AM' },
    { id: 'p2', sender: 'James Lee', content: 'Reminder: Please separate waste into bins A/B', date: 'Nov 08, 2025', time: '3:45 PM' }
  ]);

  const [gallery] = useState([
    { id: 'g1', uri: 'https://images.unsplash.com/photo-1560184897-6f4d4f6b2a73?w=800&q=60' },
    { id: 'g2', uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=60' },
    { id: 'g3', uri: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=60' },
    { id: 'g4', uri: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=60' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [showPinnedModal, setShowPinnedModal] = useState(false);
  const [newPinnedMsg, setNewPinnedMsg] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Real-time clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate member status changes
  useEffect(() => {
    const statusInterval = setInterval(() => {
      setMembers(prev => prev.map(m => ({
        ...m,
        status: Math.random() > 0.7 ? (m.status === 'online' ? 'offline' : 'online') : m.status
      })));
    }, 15000);
    return () => clearInterval(statusInterval);
  }, []);

  const handleAddMember = () => {
    if (newMemberName.trim()) {
      const newMember = {
        id: Date.now().toString(),
        name: newMemberName,
        role: 'Member',
        avatar: `https://ui-avatars.com/api/?name=${newMemberName}&background=${Math.floor(Math.random()*16777215).toString(16)}&color=fff`,
        status: 'online'
      };
      setMembers([...members, newMember]);
      setNewMemberName('');
      setShowAddModal(false);
      Alert.alert('Success', `${newMemberName} added to the group!`);
    }
  };

  const handleAddPinned = () => {
    if (newPinnedMsg.trim()) {
      const newMsg = {
        id: Date.now().toString(),
        sender: 'You',
        content: newPinnedMsg,
        date: currentTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setPinned([newMsg, ...pinned]);
      setNewPinnedMsg('');
      setShowPinnedModal(false);
      Alert.alert('Success', 'Message pinned!');
    }
  };

  const handleRemoveMember = (id) => {
    Alert.alert('Remove Member', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Remove', onPress: () => setMembers(members.filter(m => m.id !== id)) }
    ]);
  };

  const handleExitGroup = () => {
    Alert.alert('Exit Group', 'Are you sure you want to leave?', [
      { text: 'Cancel' },
      { text: 'Exit', style: 'destructive', onPress: () => Alert.alert('You have left the group') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ExpoStatusBar style="auto" />

      {/* Header with Real-Time Clock */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerLeft} onPress={() => handleExitGroup()}>
          <Ionicons name="arrow-back" size={22} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.primaryName}>Emily Ruth</Text>
          <Text style={styles.liveTime}>{currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</Text>
          <View style={styles.previewRow}>
            {members.slice(0, 3).map(m => (
              <View key={m.id} style={{ position: 'relative' }}>
                <Image source={{ uri: m.avatar }} style={styles.smallAvatar} />
                <View style={[styles.statusDot, { backgroundColor: m.status === 'online' ? '#27AE60' : '#95A5A6' }]} />
              </View>
            ))}
          </View>
        </View>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Group Identity */}
        <View style={styles.groupCard}>
          <View style={styles.groupLeft}>
            <Image source={{ uri: 'https://ui-avatars.com/api/?name=DH1+Family&background=FFD43B&color=000' }} style={styles.groupIcon} />
          </View>
          <View style={styles.groupRight}>
            <Text style={styles.groupName}>DH1 Family</Text>
            <Text style={styles.groupSubtitle}>Home & rental group • {members.length} members</Text>
            <View style={styles.onlineIndicator}>
              <View style={styles.greenDot} />
              <Text style={styles.onlineText}>{members.filter(m => m.status === 'online').length} online now</Text>
            </View>
          </View>
        </View>

        {/* Members List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Members ({members.length})</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => setShowAddModal(true)}>
              <Ionicons name="person-add" size={18} color="#fff" />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>

          {members.map(m => (
            <View key={m.id} style={styles.memberRow}>
              <View style={{ position: 'relative' }}>
                <Image source={{ uri: m.avatar }} style={styles.memberAvatar} />
                <View style={[styles.statusIndicator, { backgroundColor: m.status === 'online' ? '#27AE60' : '#95A5A6' }]} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.memberName}>{m.name}</Text>
                <Text style={[styles.memberRole, { color: m.status === 'online' ? '#27AE60' : '#888' }]}>
                  {m.role} • {m.status === 'online' ? 'Active now' : 'Offline'}
                </Text>
              </View>
              <TouchableOpacity style={styles.moreBtn} onPress={() => handleRemoveMember(m.id)}>
                <MaterialIcons name="more-vert" size={20} color="#666" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Group Actions */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.exitBtn} onPress={handleExitGroup}>
            <Text style={styles.exitText}>Exit Group</Text>
          </TouchableOpacity>
        </View>

        {/* Media Shared Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Media Shared ({gallery.length})</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
            {gallery.map(item => (
              <TouchableOpacity key={item.id} activeOpacity={0.7}>
                <Image source={{ uri: item.uri }} style={styles.mediaItem} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Pinned Messages */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Pinned Messages ({pinned.length})</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => setShowPinnedModal(true)}>
              <Ionicons name="add" size={18} color="#fff" />
              <Text style={styles.addButtonText}>Pin</Text>
            </TouchableOpacity>
          </View>
          {pinned.map(p => (
            <View key={p.id} style={styles.pinnedRow}>
              <View style={styles.pinnedLeft}>
                <View style={styles.pinnedAvatarPlaceholder}>
                  <Text style={{ color: '#fff', fontWeight: '700' }}>{p.sender.split(' ')[0][0]}</Text>
                </View>
              </View>
              <View style={styles.pinnedRight}>
                <Text style={styles.pinnedSender}>{p.sender}</Text>
                <Text style={styles.pinnedContent}>{p.content}</Text>
                <View style={styles.pinnedMeta}>
                  <Text style={styles.pinnedDate}>{p.date}</Text>
                  <Text style={styles.pinnedTime}>{p.time}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Transactions</Text>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableCell, styles.colDate]}>Date</Text>
            <Text style={[styles.tableCell, styles.colDesc]}>Description</Text>
            <Text style={[styles.tableCell, styles.colAmount]}>Amount</Text>
          </View>
          {transactions.map(t => (
            <View key={t.id} style={[styles.tableRow, t.status === 'pending' && styles.rowPending]}>
              <Text style={[styles.tableCell, styles.colDate]}>{t.date}</Text>
              <Text style={[styles.tableCell, styles.colDesc]}>{t.desc}</Text>
              <Text style={[styles.tableCell, styles.colAmount, t.status === 'pending' && { color: '#E74C3C' }]}>
                {t.amount}
              </Text>
              <View style={[styles.statusBadge, { backgroundColor: t.status === 'paid' ? '#27AE60' : '#E74C3C' }]}>
                <Text style={styles.statusText}>{t.status === 'paid' ? '✓' : '⏳'}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Add Member Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Member</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Ionicons name="close" size={28} color="#333" />
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter member name"
              value={newMemberName}
              onChangeText={setNewMemberName}
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={styles.submitBtn} onPress={handleAddMember}>
              <Text style={styles.submitText}>Add Member</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Pin Message Modal */}
      <Modal visible={showPinnedModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Pin Important Message</Text>
              <TouchableOpacity onPress={() => setShowPinnedModal(false)}>
                <Ionicons name="close" size={28} color="#333" />
              </TouchableOpacity>
            </View>
            <TextInput
              style={[styles.input, { height: 100 }]}
              placeholder="Enter message to pin..."
              value={newPinnedMsg}
              onChangeText={setNewPinnedMsg}
              placeholderTextColor="#999"
              multiline
            />
            <TouchableOpacity style={styles.submitBtn} onPress={handleAddPinned}>
              <Text style={styles.submitText}>Pin Message</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: StatusBar.currentHeight || 0 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  headerLeft: { width: 40, justifyContent: 'center', alignItems: 'flex-start' },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerRight: { width: 40 },
  primaryName: { fontSize: 16, fontWeight: '600' },
  liveTime: { fontSize: 12, color: '#27AE60', fontWeight: '700', marginTop: 2 },
  previewRow: { flexDirection: 'row', marginTop: 6 },
  smallAvatar: { width: 28, height: 28, borderRadius: 14, marginHorizontal: 3 },
  statusDot: { width: 8, height: 8, borderRadius: 4, position: 'absolute', bottom: 0, right: 0, borderWidth: 2, borderColor: '#fff' },
  content: { padding: 12 },
  groupCard: { backgroundColor: '#FFF7C0', borderRadius: 10, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  groupIcon: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: '#ffd43b' },
  groupLeft: { marginRight: 12 },
  groupRight: { flex: 1 },
  groupName: { fontSize: 18, fontWeight: '700' },
  groupSubtitle: { color: '#444', marginTop: 4, fontSize: 13 },
  onlineIndicator: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#27AE60', marginRight: 6 },
  onlineText: { fontSize: 12, color: '#27AE60', fontWeight: '600' },
  section: { marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2b8aef', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6 },
  addButtonText: { color: '#fff', marginLeft: 6, fontWeight: '600', fontSize: 12 },
  memberRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  memberAvatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  statusIndicator: { width: 12, height: 12, borderRadius: 6, position: 'absolute', bottom: 0, right: 0, borderWidth: 2, borderColor: '#fff' },
  memberName: { fontSize: 15, fontWeight: '600' },
  memberRole: { color: '#666', marginTop: 2, fontSize: 13 },
  moreBtn: { padding: 6 },
  exitBtn: { paddingVertical: 12, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#eee', marginTop: 8 },
  exitText: { color: '#D9534F', fontWeight: '700' },
  mediaItem: { width: 140, height: 90, borderRadius: 8, marginRight: 10 },
  pinnedRow: { flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  pinnedLeft: { width: 50, justifyContent: 'center', alignItems: 'center' },
  pinnedAvatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#6c757d', justifyContent: 'center', alignItems: 'center' },
  pinnedRight: { flex: 1 },
  pinnedSender: { fontWeight: '700', fontSize: 14 },
  pinnedContent: { marginTop: 4, fontSize: 13, color: '#333', lineHeight: 18 },
  pinnedMeta: { flexDirection: 'row', marginTop: 6, alignItems: 'center' },
  pinnedDate: { color: '#888', fontSize: 12, marginRight: 8 },
  pinnedTime: { color: '#27AE60', fontSize: 12, fontWeight: '600' },
  tableHeader: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 2, borderColor: '#ddd', marginTop: 8 },
  tableRow: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#f1f1f1', alignItems: 'center' },
  rowPending: { backgroundColor: '#FFF9E6' },
  tableCell: { fontSize: 13 },
  colDate: { width: 90 },
  colDesc: { flex: 1, marginLeft: 8 },
  colAmount: { width: 70, textAlign: 'right' },
  statusBadge: { width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  statusText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 40 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 14 },
  submitBtn: { backgroundColor: '#2b8aef', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 16 }
});
