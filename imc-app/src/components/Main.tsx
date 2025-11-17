import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback
} from 'react-native';

type Resultado = {
  imc: number;
  classificacao: string;
};

const Main: React.FC = () => {
  const [altura, setAltura] = useState<string>('');
  const [peso, setPeso] = useState<string>('');
  const [erro, setErro] = useState<string>('');
  const [resultado, setResultado] = useState<Resultado | null>(null);

  useEffect(() => {
    if (altura || peso) {
      setErro('');
      setResultado(null);
    }
  }, [altura, peso]);

  const validar = (): boolean => {
    const a = parseFloat(altura.replace(',', '.'));
    const p = parseFloat(peso.replace(',', '.'));
    if (isNaN(a) || isNaN(p) || a <= 0 || p <= 0) {
      setErro('Preencha o peso e a altura');
      setResultado(null);
      return false;
    }
    return true;
  };

  const calcular = () => {
    if (!validar()) return;
    const a = parseFloat(altura.replace(',', '.'));
    const p = parseFloat(peso.replace(',', '.'));
    const imc = p / (a * a);
    let classificacao = '';
    if (imc < 18.5) classificacao = 'Abaixo do peso';
    else if (imc >= 18.5 && imc < 25) classificacao = 'Peso ideal';
    else classificacao = 'Acima do peso';

    setResultado({ imc: Number(imc.toFixed(2)), classificacao });
    setErro('');
    Keyboard.dismiss();
  };

  const limpar = () => {
    setAltura('');
    setPeso('');
    setErro('');
    setResultado(null);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View style={styles.card}>
          <Text style={styles.label}>Altura</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 1.75"
            keyboardType="decimal-pad"
            value={altura}
            onChangeText={setAltura}
            placeholderTextColor="#9ca3af"
          />

          <Text style={[styles.label, { marginTop: 12 }]}>Peso</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 70"
            keyboardType="decimal-pad"
            value={peso}
            onChangeText={setPeso}
            placeholderTextColor="#9ca3af"
          />

          <TouchableOpacity style={styles.button} onPress={calcular} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Calcular</Text>
          </TouchableOpacity>

          {erro ? <Text style={styles.error}>{erro}</Text> : null}

          {resultado && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>IMC: {resultado.imc}</Text>
              <Text style={styles.resultText}>Classificação: {resultado.classificacao}</Text>
              <TouchableOpacity style={styles.clearBtn} onPress={limpar}>
                <Text style={styles.clearText}>Novo cálculo</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'flex-start'
  },
  card: {
    marginTop: 24,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    elevation: 2
  },
  label: {
    color: '#374151',
    fontSize: 14,
    marginBottom: 6
  },
  input: {
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e6e7ea',
    color: '#111827'
  },
  button: {
    marginTop: 16,
    backgroundColor: '#ff0066', // botão rosa
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700'
  },
  error: {
    marginTop: 10,
    color: '#ef4444',
    textAlign: 'center'
  },
  resultBox: {
    marginTop: 14,
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    alignItems: 'center'
  },
  resultText: {
    color: '#0f172a',
    fontWeight: '600',
    marginVertical: 4
  },
  clearBtn: {
    marginTop: 8
  },
  clearText: {
    color: '#2563eb',
    textDecorationLine: 'underline'
  }
});

export default Main;
