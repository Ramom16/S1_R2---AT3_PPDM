import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";

const Produtos = () => {
  // Função simples para adicionar um alert quando o usuário clicar em comprar o produto
  const avisarCarrinho = () => {
    Alert.alert("Carrinho", "Produto adicionado ao carrinho!");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Catálogo Pristino Builds</Text>

      <View style={styles.produto}>
        <Image
          source={require('../../../assets/arcanodestreza.jpg')} 
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Build Arcano + Destreza</Text>
          <Text style={styles.preco}>Normal: R$ 50,00</Text>
          <Text style={styles.pix}>PIX: R$ 45,00</Text>
          <TextInput
            style={styles.input}
            placeholder="Qtd"
            keyboardType="numeric"
            defaultValue="1"
          />
          <TouchableOpacity style={styles.button} onPress={avisarCarrinho}>
            <Text style={styles.buttonText}>Comprar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.produto}>
        <Image
          source={require('../../../assets/forçafé.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Build Força + Fé</Text>
          <Text style={styles.preco}>Normal: R$ 55,00</Text>
          <Text style={styles.pix}>PIX: R$ 50,00</Text>
          <TextInput
            style={styles.input}
            placeholder="Qtd"
            keyboardType="numeric"
            defaultValue="1"
          />
          <TouchableOpacity style={styles.button} onPress={avisarCarrinho}>
            <Text style={styles.buttonText}>Comprar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.produto}>
        <Image
          source={require('../../../assets/inteligencia.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Build Inteligência Pura</Text>
          <Text style={styles.preco}>Normal: R$ 60,00</Text>
          <Text style={styles.pix}>PIX: R$ 55,00</Text>
          <TextInput
            style={styles.input}
            placeholder="Qtd"
            keyboardType="numeric"
            defaultValue="1"
          />
          <TouchableOpacity style={styles.button} onPress={avisarCarrinho}>
            <Text style={styles.buttonText}>Comprar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.produto}>
        <Image
          source={require('../../../assets/samuraidesangue.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Build Samurai Sangrento</Text>
          <Text style={styles.preco}>Normal: R$ 65,00</Text>
          <Text style={styles.pix}>PIX: R$ 60,00</Text>
          <TextInput
            style={styles.input}
            placeholder="Qtd"
            keyboardType="numeric"
            defaultValue="1"
          />
          <TouchableOpacity style={styles.button} onPress={avisarCarrinho}>
            <Text style={styles.buttonText}>Comprar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.produto}>
        <Image
          source={require('../../../assets/paladino.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Build Paladino Sagrado</Text>
          <Text style={styles.preco}>Normal: R$ 70,00</Text>
          <Text style={styles.pix}>PIX: R$ 65,00</Text>
          <TextInput
            style={styles.input}
            placeholder="Qtd"
            keyboardType="numeric"
            defaultValue="1"
          />
          <TouchableOpacity style={styles.button} onPress={avisarCarrinho}>
            <Text style={styles.buttonText}>Comprar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#1a1a1a" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#eddb74",
  },
  produto: {
    flexDirection: "row",
    backgroundColor: "#2a2a2a",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#eddb74",
  },
  imagem: { width: 80, height: 80, borderRadius: 5 },
  info: { flex: 1, marginLeft: 15 },
  nome: { fontSize: 16, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  preco: { color: "#ccc", fontSize: 13 },
  pix: { color: "#4caf50", fontWeight: "bold", fontSize: 14, marginBottom: 5 },
  input: {
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 4,
    width: 60,
    marginBottom: 10,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#eddb74",
    padding: 8,
    borderRadius: 4,
    alignItems: "center",
  },
  buttonText: { color: "#000", fontWeight: "bold" },
});

export default Produtos;
