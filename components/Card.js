import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

export const Card = ({ profile }) => {
    const { width, height } = useWindowDimensions();

    // Responsive calculations
    // On web/large screens, limit the card width
    const cardWidth = Math.min(width * 0.9, 400);
    const cardHeight = cardWidth + 150; // Maintain aspect ratio logic

    return (
        <View style={[styles.card, { width: cardWidth, height: cardHeight, top: (height - cardHeight) / 2 - 50 }]}>
            <Image source={{ uri: profile.image }} style={styles.image} />
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{profile.name}, {profile.age}</Text>
                <Text style={styles.bio}>{profile.bio}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        position: 'absolute',
        alignSelf: 'center',
        // 'top' is determined dynamically now
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#FF8C00',
    },
    image: {
        width: '100%',
        aspectRatio: 1,
        resizeMode: 'cover',
    },
    infoContainer: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#FFF5E6',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FF4500',
    },
    bio: {
        fontSize: 16,
        color: '#333',
        marginTop: 5,
    },
});
