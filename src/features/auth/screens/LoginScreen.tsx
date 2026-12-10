import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/Button';
import type { AuthStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme/tokens';
import { authSagaActions } from '../saga/authSaga';
import type { SignInRequest } from '../types';
import { passwordRules, usernameRules } from '../validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(s => s.auth);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInRequest>({
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = (data: SignInRequest) =>
    dispatch(authSagaActions.login(data));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Rasa</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>
        Sign in to discover recipes
      </Text>

      <Controller
        control={control}
        name="username"
        rules={usernameRules}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Username (e.g. emilys)"
            placeholderTextColor={colors.textMuted}
            value={value}
            onChangeText={onChange}
            autoCapitalize="none"
            style={[
              styles.input,
              {
                color: colors.text,
                borderColor: colors.border,
                backgroundColor: colors.surface,
              },
            ]}
          />
        )}
      />
      {errors.username ? (
        <Text style={[styles.err, { color: colors.error }]}>
          {errors.username.message}
        </Text>
      ) : null}

      <Controller
        control={control}
        name="password"
        rules={passwordRules}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Password (e.g. emilyspass)"
            placeholderTextColor={colors.textMuted}
            value={value}
            onChangeText={onChange}
            secureTextEntry
            style={[
              styles.input,
              {
                color: colors.text,
                borderColor: colors.border,
                backgroundColor: colors.surface,
              },
            ]}
          />
        )}
      />
      {errors.password ? (
        <Text style={[styles.err, { color: colors.error }]}>
          {errors.password.message}
        </Text>
      ) : null}
      {error ? (
        <Text style={[styles.err, { color: colors.error }]}>{error}</Text>
      ) : null}

      <Button
        title={loading ? 'Signing in...' : 'Sign In'}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      />
      <Button
        title="Create Account"
        variant="secondary"
        onPress={() => navigation.navigate('Register')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.sm,
  },
  title: { ...typography.title, fontSize: 32 },
  subtitle: { ...typography.body, marginBottom: spacing.md },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
  },
  err: { ...typography.caption },
});
