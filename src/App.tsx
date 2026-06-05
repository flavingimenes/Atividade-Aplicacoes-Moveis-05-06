import { useState } from 'react';
import { Text, TouchableOpacity, View, Image, ScrollView } from 'react-native';

async function delay(timeout: number) {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve("ok");
    }, timeout);
  });
}

type Personagens = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
};

export default function AppHooks() {
  const [personagens, setPersonagens] = useState<Personagens[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  async function handleFetchPersonagens() {
    setLoading(true);

    try {
      await delay(2000);

      const request = await fetch(`https://rickandmortyapi.com/api/character/?page=1`, {
        method: "GET",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
      });

      const data = await request.json();

      setPersonagens(data.results);

    } catch (error) {
      console.log("Deu erro:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Carregando dados da API... Aguarde</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ padding: 20, display: "flex" }}>
      <TouchableOpacity
        onPress={handleFetchPersonagens}
        style={{
          width: 430,
          backgroundColor: "#222",
          padding: 12,
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Mostrar Personagens
        </Text>
      </TouchableOpacity>

      {personagens.map((personagem) => (
        <View>
          <View
            key={personagem.id}
            style={{
              display: "flex",
              width: 430,
              marginBottom: 20,
              padding: 12,
              borderWidth: 1,
              borderRadius: 18,
            }}
          >
            <Image
              source={{ uri: personagem.image }}
              style={{
                width: 400,
                height: 350,
                borderRadius: 9,
                marginBottom: 10,
              }}
            />
            <View style={{ display: "flex", gap: 6 }}>
              <Text>Nome: {personagem.name}</Text>
              <Text>Status: {personagem.status}</Text>
              <Text>Espécie: {personagem.species}</Text>
              <Text>Gênero: {personagem.gender}</Text>
              <Text>Origem: {personagem.origin.name}</Text>
              <Text>Localização: {personagem.location.name}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}