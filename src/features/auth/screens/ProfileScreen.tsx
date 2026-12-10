import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme/tokens';
import { authSagaActions } from '../saga/authSaga';

export function ProfileScreen() {
  const { colors, mode, toggleTheme } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);

  const displayName = user
    ? `${user.firstName} ${user.lastName}`.trim() || user.username
    : 'Guest';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}>
        <Text style={[styles.name, { color: colors.text }]}>{displayName}</Text>
        {user?.email ? (
          <Text style={{ color: colors.textMuted }}>{user.email}</Text>
        ) : null}
      </View>

      <View
        style={[
          styles.row,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}>
        <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
        <Switch value={mode === 'dark'} onValueChange={toggleTheme} />
      </View>

      <Button
        title="Log Out"
        variant="secondary"
        onPress={() => dispatch(authSagaActions.logout())}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, gap: spacing.md },
  card: {
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    gap: spacing.xs,
  },
  name: { ...typography.heading },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 56,
  },
  label: { ...typography.body, fontWeight: '600' },
});
