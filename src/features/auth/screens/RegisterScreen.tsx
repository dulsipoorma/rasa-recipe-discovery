import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getErrorMessage } from '@/api/constants';
import { Button } from '@/components/Button';
import type { AuthStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme/tokens';
import { useRegisterMutation } from '../api/auth.api';
import type { RegisterRequest } from '../types';
import { nameRules, passwordRules, usernameRules } from '../validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [apiError, setApiError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterRequest>({
    defaultValues: { firstName: '', lastName: '', username: '', password: '' },
  });

  const onSubmit = async (data: RegisterRequest) => {
    setApiError(null);
    try {
      await registerUser(data).unwrap();
      navigation.replace('Login');
    } catch (e) {
      setApiError(getErrorMessage(e));
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>
      {(['firstName', 'lastName', 'username', 'password'] as const).map(
        fieldName => (
          <React.Fragment key={fieldName}>
            <Controller
              control={control}
              name={fieldName}
              rules={
                fieldName === 'username'
                  ? usernameRules
                  : fieldName === 'password'
                  ? passwordRules
                  : nameRules
              }
              render={({ field: { onChange, value } }) => (
                <TextInput
                  placeholder={fieldName}
                  placeholderTextColor={colors.textMuted}
                  value={value}
                  onChangeText={onChange}
                  secureTextEntry={fieldName === 'password'}
                  autoCapitalize={fieldName === 'username' ? 'none' : 'words'}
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
            {errors[fieldName] ? (
              <Text style={[styles.err, { color: colors.error }]}>
                {errors[fieldName]?.message}
              </Text>
            ) : null}
          </React.Fragment>
        ),
      )}
      {apiError ? (
        <Text style={[styles.err, { color: colors.error }]}>{apiError}</Text>
      ) : null}
      <Button
        title={isLoading ? 'Creating...' : 'Register'}
        onPress={handleSubmit(onSubmit)}
        disabled={isLoading}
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
  title: { ...typography.title, marginBottom: spacing.md },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
  },
  err: { ...typography.caption },
});
