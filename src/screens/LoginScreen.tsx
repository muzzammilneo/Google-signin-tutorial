import {
    GoogleSignin,
    GoogleSigninButton,
    statusCodes,
} from '@react-native-google-signin/google-signin';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

GoogleSignin.configure({
    webClientId: '444795179175-sjrc7d6ppmt6an1ie9a2a00bg833d5jm.apps.googleusercontent.com',
    scopes: ['profile', 'email'],
});

export default function LoginScreen() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        checkIfLoggedIn();
    }, []);

    const checkIfLoggedIn = async () => {
        try {
            const response: any = await GoogleSignin.getCurrentUser();
            if (response && response.data) {
                setUser(response.data.user);
                console.log("response.data: ", response.data);
            }
        } catch (error) {
            console.log('Not logged in');
        }
    };

    const signIn = async () => {
        setLoading(true);
        try {
            await GoogleSignin.hasPlayServices();
            const response: any = await GoogleSignin.signIn();

            if (response.type === 'success') {
                setUser(response.data.user);
                console.log("response.data: ", response.data);
            } else {
                console.log('Sign-in cancelled');
            }
        } catch (error: any) {
            if (error.code === statusCodes.SIGN_IN_CANCELLED) {
                console.log('User cancelled');
            } else if (error.code === statusCodes.IN_PROGRESS) {
                console.log('Sign-in already in progress');
            } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
                console.log('Play Services not available');
            } else {
                console.error(error);
            }
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        try {
            await GoogleSignin.signOut();
            setUser(null);
        } catch (error) {
            console.error(error);
        }
    };

    if (user) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.content}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Welcome Back!</Text>
                        <Text style={styles.subtitle}>You are signed in with Google</Text>
                    </View>

                    <View style={styles.profileCard}>
                        {user.photo ? (
                            <Image source={{ uri: user.photo }} style={styles.avatar} />
                        ) : (
                            <View style={[styles.avatar, styles.placeholderAvatar]}>
                                <Text style={styles.avatarLetter}>{user.name?.charAt(0)}</Text>
                            </View>
                        )}
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.userEmail}>{user.email}</Text>
                    </View>

                    <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
                        <Text style={styles.logoutButtonText}>Sign Out</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Google Auth</Text>
                    <Text style={styles.subtitle}>Fast and secure access to your account</Text>
                </View>

                <View style={styles.illustrationContainer}>
                    <View style={styles.circle} />
                    <View style={[styles.circle, styles.circleSmall]} />
                </View>

                {loading ? (
                    <ActivityIndicator size="large" color="#4285F4" />
                ) : (
                    <GoogleSigninButton
                        style={styles.googleButton}
                        size={GoogleSigninButton.Size.Wide}
                        color={GoogleSigninButton.Color.Dark}
                        onPress={signIn}
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FE',
    },
    content: {
        flex: 1,
        padding: 30,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginTop: 50,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1A1C1E',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#6C727A',
        textAlign: 'center',
    },
    illustrationContainer: {
        height: 200,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    circle: {
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: '#4285F420',
        position: 'absolute',
    },
    circleSmall: {
        width: 80,
        height: 80,
        backgroundColor: '#4285F440',
        top: 20,
        right: 40,
    },
    googleButton: {
        width: '100%',
        height: 60,
        marginBottom: 40,
    },
    profileCard: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 30,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 5,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 20,
        borderWidth: 4,
        borderColor: '#4285F420',
    },
    placeholderAvatar: {
        backgroundColor: '#4285F4',
        justifyContent: 'center',
    },
    avatarLetter: {
        fontSize: 40,
        color: '#FFF',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    userName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1A1C1E',
        marginBottom: 5,
    },
    userEmail: {
        fontSize: 14,
        color: '#6C727A',
    },
    logoutButton: {
        width: '100%',
        height: 56,
        backgroundColor: '#FFF',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E1E3E6',
        marginBottom: 20,
    },
    logoutButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FF3B30',
    },
});