import React, { useEffect } from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolate,
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';
import { Card } from './Card';

const { width, height } = Dimensions.get('window');

// Threshold for swipe action
const SWIPE_THRESHOLD = width * 0.25;

export const SwipeableCard = ({ profile, onSwipeLeft, onSwipeRight, isTop }) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    // Reset position when profile changes (though usually component is unmounted)
    useEffect(() => {
        translateX.value = 0;
        translateY.value = 0;
    }, [profile]);

    const panGesture = Gesture.Pan()
        .onUpdate((event) => {
            translateX.value = event.translationX;
            // Restrict vertical movement as requested
            translateY.value = 0;
        })
        .onEnd((event) => {
            if (translateX.value > SWIPE_THRESHOLD) {
                // Swipe Right
                translateX.value = withSpring(width + 100);
                runOnJS(onSwipeRight)(profile);
            } else if (translateX.value < -SWIPE_THRESHOLD) {
                // Swipe Left
                translateX.value = withSpring(-width - 100);
                runOnJS(onSwipeLeft)(profile);
            } else {
                // Return to center
                translateX.value = withSpring(0);
                translateY.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => {
        const rotate = interpolate(
            translateX.value,
            [-width / 2, 0, width / 2],
            [-10, 0, 10],
            Extrapolate.CLAMP
        );

        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value },
                { rotate: `${rotate}deg` },
            ],
        };
    });

    if (!isTop) {
        return (
            <Animated.View style={[styles.container]}>
                <Card profile={profile} />
            </Animated.View>
        );
    }

    return (
        <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.container, animatedStyle]}>
                <Card profile={profile} />
            </Animated.View>
        </GestureDetector>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
