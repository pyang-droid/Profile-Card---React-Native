import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';

export default function App() {
  const email = '1700876@ub.edu.ph';
  const phone = '09396398995';

  const handleEmailPress = () => {
    const gmailUrl = `googlegmail:///co?to=${email}`;
    Linking.canOpenURL(gmailUrl)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(gmailUrl);
        } else {
          return Linking.openURL(`mailto:${email}`);
        }
      })
      .catch(() => Alert.alert('Error', 'Cannot open Gmail'));
  };

  const handlePhonePress = () => {
    Linking.openURL(`tel:${phone}`).catch(() =>
      Alert.alert('Error', 'Cannot open phone dialer')
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileBox}>
        <Image
          source={require('./assets/gg.jpg')}
          style={styles.profileImage}
        />
        <View style={styles.profileText}>
          <Text style={styles.name}>Sophia Malabanan</Text>
          <Text style={styles.description}>
            Traveler | Learner | Dreamer
          </Text>
        </View>
      </View>

      <View style={styles.contactBox}>
        <Text style={styles.contactTitle}>Contact Information</Text>
        <TouchableOpacity onPress={handleEmailPress}>
          <Text style={styles.contactText}>📧 {email}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePhonePress}>
          <Text style={styles.contactText}>📞 {phone}</Text>
        </TouchableOpacity>
        <Text style={styles.contactText}>📍Los Angeles, CA</Text>
      </View>

      <TouchableOpacity style={styles.contactButton} onPress={handleEmailPress}>
        <Text style={styles.buttonText}>Contact Me</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F2D9',
    padding: 20,
    justifyContent: 'center',
  },
  profileBox: {
    flexDirection: 'row',
    backgroundColor: '#F9FBF7',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#8FB339',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
    marginBottom: 30,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#8FB339',
  },
  profileText: {
    flex: 1,
    marginLeft: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#557A46',
    marginBottom: 6,
  },
  description: {
    fontSize: 16,
    color: '#4B5D3B',
    lineHeight: 22,
  },
  contactBox: {
    backgroundColor: '#F9FBF7',
    borderRadius: 15,
    paddingVertical: 25,
    paddingHorizontal: 20,
    shadowColor: '#8FB339',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    alignItems: 'flex-start',
    marginBottom: 40,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#557A46',
  },
  contactText: {
    fontSize: 16,
    color: '#3E522F',
    marginBottom: 12,
    textDecorationLine: 'underline',
  },
  contactButton: {
    backgroundColor: '#8FB339',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 30,
    alignSelf: 'center',
    shadowColor: '#5E7A22',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
