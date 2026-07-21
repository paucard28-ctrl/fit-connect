import {
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <View style={styles.logoBox}>
          <Text style={styles.logoLetter}>M</Text>
        </View>

        <Text style={styles.title}>Move</Text>
        <Text style={styles.subtitle}>WITH PAULIS</Text>

        <Text style={styles.description}>
          Personal training, strength and wellness designed to help you move
          with intention.
        </Text>

        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </Pressable>

        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Log In</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1EB',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  logoBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: '#A8AB7A',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 22,
  },
  logoLetter: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '700',
  },
  title: {
    fontSize: 44,
    fontWeight: '700',
    color: '#2F2F2F',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    letterSpacing: 4,
    color: '#737373',
    textAlign: 'center',
    marginTop: 3,
  },
  description: {
    fontSize: 17,
    lineHeight: 25,
    color: '#666666',
    textAlign: 'center',
    marginTop: 28,
    marginBottom: 46,
    paddingHorizontal: 8,
  },
  primaryButton: {
    backgroundColor: '#A8AB7A',
    paddingVertical: 17,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8D3C8',
    paddingVertical: 17,
    borderRadius: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#2F2F2F',
    fontSize: 17,
    fontWeight: '600',
  },
});