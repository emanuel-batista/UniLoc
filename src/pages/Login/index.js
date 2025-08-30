import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    Image,

} from 'react-native';

import { styles } from './styles';
import Logotipo from '../../../assets';
import { auth, database } from '../../api/firebaseConfig';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { ref, set, get } from 'firebase/database';
import { useFonts, Roboto_400Regular, Roboto_500Medium, Roboto_700Bold } from '@expo-google-fonts/roboto';

import { useNavigation } from '@react-navigation/native';


export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [emailError, setEmailError] = useState('');
    
    // Navigation hook at the top level
    const navigator = useNavigation();

    // Load fonts
    const [fontsLoaded] = useFonts({
        Roboto_400Regular,
        Roboto_500Medium,
        Roboto_700Bold,
    });

    if (!fontsLoaded) {
        return null; // or a loading spinner
    }

    // Função para validar formato do email
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Função para validar se o domínio do email existe (verificação mais robusta)
    const isValidEmailDomain = async (email) => {
        try {
            // Lista de domínios conhecidos como válidos
            const commonDomains = [
                'gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 
                'live.com', 'icloud.com', 'aol.com', 'protonmail.com',
                'uol.com.br', 'terra.com.br', 'bol.com.br', 'globo.com'
            ];
            
            const domain = email.split('@')[1]?.toLowerCase();
            
            // Verificar se é um domínio comum
            if (commonDomains.includes(domain)) {
                return true;
            }
            
            // Verificação básica de formato de domínio
            const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
            return domainRegex.test(domain);
        } catch (error) {
            console.log('Domain validation error:', error);
            return true; // Em caso de erro, permitir o email
        }
    };

    // Função para salvar dados do usuário no Realtime Database
    const saveUserToDatabase = async (user) => {
        try {
            const userRef = ref(database, `users/${user.uid}`);
            
            // Verificar se o usuário já existe no banco
            const snapshot = await get(userRef);
            
            if (!snapshot.exists()) {
                // Usuário não existe, criar novo registro
                await set(userRef, {
                    email: user.email,
                    role: '1',
                    createdAt: new Date().toISOString(),
                    lastLogin: new Date().toISOString()
                });
                console.log('New user data saved to database');
            } else {
                // Usuário já existe, atualizar apenas o lastLogin
                const userData = snapshot.val();
                await set(userRef, {
                    ...userData,
                    lastLogin: new Date().toISOString()
                });
                console.log('User lastLogin updated in database');
            }
        } catch (error) {
            console.error('Error saving user to database:', error);
        }
    };

    // Função para lidar com mudanças no campo de email
    const handleEmailChange = (text) => {
        setEmail(text);
        
        // Validação em tempo real
        if (text && !isValidEmail(text)) {
            setEmailError('Formato de email inválido');
        } else {
            setEmailError('');
        }
    };

    // Função para lidar com o login de um usuário existente
    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Erro', 'Por favor, preencha o email e a senha.')
            return
        }

        // Validar formato do email
        if (!isValidEmail(email)) {
            Alert.alert('Erro', 'Por favor, insira um email válido.')
            return
        }

        // Validar domínio do email
        const isDomainValid = await isValidEmailDomain(email);
        if (!isDomainValid) {
            Alert.alert('Erro', 'O domínio do email parece ser inválido.')
            return
        }
        
        console.log('Attempting login with email:', email)
        setLoading(true)
        
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            console.log('Login successful:', userCredential.user.email)
            
            // Salvar dados do usuário no Realtime Database
            await saveUserToDatabase(userCredential.user);
            
            Alert.alert('Sucesso', `Bem-vindo de volta, ${userCredential.user.email}!`)
            // Navigate to Home screen after successful login
            navigator.navigate('Home');
        } catch (error) {
            console.log('Login error:', error.code, error.message)
            let errorMessage = 'Ocorreu um erro ao tentar fazer login.'
            switch (error.code) {
                case 'auth/user-not-found':
                case 'auth/invalid-credential':
                    errorMessage = 'Email ou senha inválidos.'
                    break
                case 'auth/invalid-email':
                    errorMessage = 'O formato do email é inválido.'
                    break
                case 'auth/network-request-failed':
                    errorMessage = 'Erro de conexão. Verifique sua internet.'
                    break
                default:
                    errorMessage = `Falha no login: ${error.message}`
                    break
            }
            Alert.alert('Erro de Login', errorMessage)
        } finally {
            setLoading(false)
        }
    }

    // Função para criar um novo usuário
    const handleSignUp = async () => {
        if (!email || !password) {
            Alert.alert('Erro', 'Preencha o email e a senha para se cadastrar.')
            return
        }

        // Validar formato do email
        if (!isValidEmail(email)) {
            Alert.alert('Erro', 'Por favor, insira um email válido.')
            return
        }

        // Validar domínio do email
        const isDomainValid = await isValidEmailDomain(email);
        if (!isDomainValid) {
            Alert.alert('Erro', 'O domínio do email parece ser inválido.')
            return
        }
        
        console.log('Attempting signup with email:', email)
        setLoading(true)
        
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password)
            console.log('Signup successful:', userCredential.user.email)
            
            // Salvar dados do novo usuário no Realtime Database
            await saveUserToDatabase(userCredential.user);
            
            Alert.alert('Cadastro Realizado', `Sua conta para ${userCredential.user.email} foi criada com sucesso!`)
        } catch (error) {
            console.log('Signup error:', error.code, error.message)
            let errorMessage = 'Ocorreu um erro ao criar a conta.'
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'Este email já está em uso por outra conta.'
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'A senha é muito fraca (mínimo 6 caracteres).'
            } else if (error.code === 'auth/network-request-failed') {
                errorMessage = 'Erro de conexão. Verifique sua internet.'
            } else {
                errorMessage = `Erro no cadastro: ${error.message}`
            }
            Alert.alert('Erro de Cadastro', errorMessage)
        } finally {
            setLoading(false)
        }
    }


    
    return (
        <SafeAreaView style={[styles.container, {fontFamily: 'Roboto_400Regular'}]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.innerContainer}>
                    <Logotipo color="white" />
                    <Text style={styles.subtitle}>Faça login para continuar</Text>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={[styles.input, emailError ? {borderColor: 'red', borderWidth: 2} : {}]}
                            placeholder="seuemail@exemplo.com"
                            placeholderTextColor="#999"
                            value={email}
                            onChangeText={handleEmailChange}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        {emailError ? (
                            <Text style={{color: 'red', fontSize: 12, marginTop: 4}}>
                                {emailError}
                            </Text>
                        ) : null}
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Senha</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="********"
                            placeholderTextColor="#999"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </View>

                    <TouchableOpacity onPress={() => Alert.alert('Aviso', 'Funcionalidade a ser implementada.')}>
                        <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={handleLogin}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.loginButtonText}>Entrar</Text>
                        )}
                    </TouchableOpacity>

                    <View style={styles.signupContainer}>
                        <Text style={styles.signupText}>Não tem uma conta?</Text>
                        <TouchableOpacity onPress={handleSignUp} disabled={loading}>
                            <Text style={styles.signupLink}> Cadastre-se</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}