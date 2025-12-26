import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SwipeableCard } from '../../components/SwipeableCard';

const DUMMY_PROFILES = [
    {
        id: '1',
        name: 'Budi',
        age: 25,
        bio: 'Suka makan nasi goreng dan nongkrong di warkop 🍛',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=687&q=80',
    },
    {
        id: '2',
        name: 'Siti',
        age: 23,
        bio: 'Hobi traveling ke Bali dan pantai 🏖️',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=688&q=80',
    },
    {
        id: '3',
        name: 'Agus',
        age: 28,
        bio: 'Programmer handal, cari jodoh sesama dev 💻',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=687&q=80',
    },
    {
        id: '4',
        name: 'Dewi',
        age: 22,
        bio: 'Mahasiswi seni, suka melukis senja 🎨',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80',
    },
    {
        id: '5',
        name: 'Eko',
        age: 26,
        bio: 'Fotografer alam bebas 📸',
        image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-1.2.1&auto=format&fit=crop&w=1331&q=80',
    },
    {
        id: '6',
        name: 'Rina',
        age: 24,
        bio: 'Pecinta kucing dan kopi susu 🐱',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=764&q=80',
    },
];

export default function HomeScreen() {
    const [profiles, setProfiles] = useState(DUMMY_PROFILES);

    const onSwipeLeft = (profile) => {
        console.log('Swiped LEFT (Nope):', profile.name);
        removeTopCard();
    };

    const onSwipeRight = (profile) => {
        console.log('Swiped RIGHT (Like):', profile.name);
        removeTopCard();
    };

    const removeTopCard = () => {
        setProfiles((current) => {
            const newProfiles = [...current];
            newProfiles.shift();
            return newProfiles;
        });
    };

    return (
        <GestureHandlerRootView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>🔥 Tynder</Text>
                <TouchableOpacity onPress={() => console.log('Settings Pressed')}>
                    <Ionicons name="settings-outline" size={28} color="#FF4500" />
                </TouchableOpacity>
            </View>
            <View style={styles.cardsContainer}>
                {profiles.map((profile, index) => {
                    // We only want the TOP card to be interactable.
                    // The top card is the one at index 0 of our state array.
                    const isTop = index === 0;
                    return (
                        <SwipeableCard
                            key={profile.id}
                            profile={profile}
                            onSwipeLeft={() => onSwipeLeft(profile)}
                            onSwipeRight={() => onSwipeRight(profile)}
                            isTop={isTop}
                        />
                    );
                }).reverse()}
                {profiles.length === 0 && (
                    <View style={styles.noMoreCards}>
                        <Text style={styles.noMoreText}>No more profiles!</Text>
                        <Button title="Reset" onPress={() => setProfiles(DUMMY_PROFILES)} color="#FF4500" />
                    </View>
                )}
            </View>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF0D4', // very light orange
    },
    header: {
        height: 100,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingBottom: 15,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FF4500',
    },
    cardsContainer: {
        flex: 1,
        alignItems: 'center', // Center horizontally
        justifyContent: 'center', // Center vertically
        // We need relative positioning context for absolute cards
        position: 'relative',
    },
    noMoreCards: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    noMoreText: {
        fontSize: 20,
        color: '#333',
        marginBottom: 20,
    }
});
