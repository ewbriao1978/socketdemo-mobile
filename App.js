import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList } from 'react-native';
import io from 'socket.io-client';

const socket = io('http://10.113.114.45:3000'); // IP da sua máquina
//const socket = io('http://localhost:3000'); // Use localhost for local development

export default function App() {
  const [mensagem, setMensagem] = useState('');
  const [mensagens, setMensagens] = useState([]);

  useEffect(() => {
    socket.on('mensagem', (novaMensagem) => {
      setMensagens((prev) => [...prev, novaMensagem]);
    });

    return () => {
      socket.off('mensagem');
    };
  }, []);

  function enviarMensagem() {
    socket.emit('mensagem', mensagem);
    setMensagem('');
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={mensagens}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text>{item}</Text>}
      />
      <TextInput
        placeholder="Digite sua mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />
      <Button title="Enviar" onPress={enviarMensagem} />
    </View>
  );
}
