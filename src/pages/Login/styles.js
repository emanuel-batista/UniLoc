import React from "react";
import {  StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#014195',
  },
  keyboardView: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff ',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'Roboto_700Bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#F2F2F2',
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: 'Roboto_400Regular',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#F3F3F3',
    marginBottom: 8,
    fontWeight: '500',
    fontFamily: 'Roboto_500Medium',
  },
  input: {
    backgroundColor: '#fff',
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    fontFamily: 'Roboto_400Regular',
  },
  forgotPassword: {
    textAlign: 'right',
    color: '#f1f1f1ff',
    fontSize: 14,
    marginBottom: 20,
    fontFamily: 'Roboto_400Regular',
  },
  loginButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',

  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Roboto_700Bold',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  signupText: {
    fontSize: 16,
    color: '#F2F2F2',
    fontFamily: 'Roboto_400Regular',
  },
  signupLink: {
    fontSize: 16,
    color: '#00ccffff',
    fontWeight: 'bold',
    fontFamily: 'Roboto_700Bold',
  },
})