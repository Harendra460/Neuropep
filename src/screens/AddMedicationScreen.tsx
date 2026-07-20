import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TextInput, Pressable, Animated, Easing } from 'react-native';
import { AppText, ScreenHeader, AiBubble, Card, GradientView } from '../components';
import { SparkleIcon, SendIcon, ChevronUp } from '../components/icons';
import { chatSeed, autoCalculated, suggestions, ChatMessage } from '../data/mock';
import { colors, radius, spacing } from '../theme';
import type { RootScreenProps } from '../navigation/types';
import ProfileArt from '../assets/profile2.svg';
import Star from '../assets/star.svg'
import ScheduleArt from '../assets/schedule.svg';
import Save from '../assets/save.svg';

type Phase = 'parsing' | 'result';

/** One dot that fades in and out on a loop, offset by `delay` to create a wave. */
const LoaderDot: React.FC<{ delay: number }> = ({ delay }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 400,
          delay,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [opacity, delay]);

  return (
    <Animated.View style={{ opacity }}>
      <GradientView style={styles.dot} />
    </Animated.View>
  );
};

/** Three-dot typing/loader indicator. */
const ParsingDots: React.FC = () => (
  <View style={styles.dots}>
    <LoaderDot delay={0} />
    <LoaderDot delay={150} />
    <LoaderDot delay={300} />
  </View>
);

const AddMedicationScreen: React.FC<RootScreenProps<'AddMedication'>> = ({ navigation }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(chatSeed);
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState<Phase>('parsing');
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const t = setTimeout(() => setPhase('result'), 1800);
    return () => clearTimeout(t);
  }, []);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { id: `u${m.length}`, role: 'user', text }]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Add Medication" onBack={() => navigation.goBack()} />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((m) =>
          m.role === 'ai' ? (
            <AiBubble key={m.id} text={m.text} />
          ) : (
            <View key={m.id} style={styles.userRow}>
              <View style={styles.userBubble}>
                <AppText variant="body">{m.text}</AppText>
              </View>
              <View style={styles.userAvatar}>
                <ProfileArt width={12} height={15} />
              </View>
            </View>
          )
        )}

        {phase === 'parsing' ? (
          <View style={styles.parsing}>
            <View style={styles.parsingAvatar}>
              <SparkleIcon size={14} gradient />
            </View>
            <AppText variant="small">Parsing your request</AppText>
            <ParsingDots />
          </View>
        ) : (
          <>
            <AiBubble text="Hurray ! I have added your medication and you can review it." />

            <Card style={styles.resultCard} onPress={() => navigation.navigate('MedicationForm')}>
              <View style={styles.resultHead}>
                <Star width={20} height={20} />
                <AppText variant="h3" style={styles.textPrimary}>Auto Calculated</AppText>
              </View>
              {Object.entries(autoCalculated).map(([k, v]) => (
                <View key={k} style={styles.resultRow}>
                  <AppText variant="bodyMuted">{k}</AppText>
                  <AppText variant="body">{v}</AppText>
                </View>
              ))}
            </Card>

            <AppText variant="small" style={styles.nextPrompt}>What do you want me do next</AppText>
            <View style={styles.actionRow}>
              <Card style={styles.actionTile} fill onPress={() => navigation.navigate('MedicationForm')}>
                <ScheduleArt width={22} height={22} />
                <AppText variant="small" style={styles.actionText}>Create a schedule</AppText>
              </Card>
              <Card style={styles.actionTile} fill onPress={() => navigation.navigate('MedicationForm')}>
                <Save width={22} height={22} />
                <AppText variant="small" style={styles.actionText}>Save & go to preview</AppText>
              </Card>
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.dock}>
        <View style={styles.dockHead}>
          <Star width={20} height={20} />
          <AppText variant="h3">Tell AI what do to</AppText>
          <View style={styles.dockChevron}><ChevronUp size={18} color={colors.textSecondary} /></View>
        </View>

        <View style={styles.inputWrap}>
          <TextInput
            placeholder="eg : Add 5mcg , 5 ml of BPC with the cycle of on for 7 days and off for 7 days"
            placeholderTextColor={colors.textMuted}
            value={input}
            onChangeText={setInput}
            multiline
            style={styles.input}
          />
          <Pressable onPress={() => send(input)}>
            <GradientView style={styles.sendBtn} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
              <SendIcon size={18} color={colors.textOnPrimary} />
            </GradientView>
          </Pressable>
        </View>

        <View style={styles.suggestRow}>
          {suggestions.map((s) => (
            <Pressable key={s} style={styles.suggestChip} onPress={() => send(s)}>
              <AppText variant="small" style={styles.textPrimary}>{s}</AppText>
            </Pressable>
          ))}
        </View>

        <Card style={styles.manualBtn} flat onPress={() => navigation.navigate('MedicationForm')}>
          <AppText variant="h3" style={styles.manualText}>Add medication manually</AppText>
        </Card>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  scroll: { paddingBottom: spacing.lg, gap: spacing.lg },
  primaryText: { color: colors.primary },
  textPrimary: { color: colors.textPrimary },
  nextPrompt: { marginHorizontal: spacing.lg },
  userRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, justifyContent: 'flex-end' },
  userBubble: {
    flexShrink: 1, maxWidth: '65%', backgroundColor: colors.chatUserBubble,
    borderRadius: radius.lg, borderBottomRightRadius: 0, padding: spacing.lg,
  },
  userAvatar: {
    width: 34, height: 34, borderRadius: radius.pill,
    backgroundColor: colors.avatarDark,
    alignItems: 'center', justifyContent: 'center',
  },
  parsing: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  parsingAvatar: {
    width: 28, height: 28, borderRadius: radius.pill,
    borderWidth: 1.5, borderColor: colors.violetBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  dots: { flexDirection: 'row', gap: 4, marginLeft: spacing.xs },
  dot: { width: 6, height: 6, borderRadius: 3 },
  resultCard: { borderColor: colors.violetBorder, gap: spacing.md, marginHorizontal: spacing.lg, padding: spacing.md },
  resultHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actionRow: { flexDirection: 'row', gap: spacing.md, marginHorizontal: spacing.lg },
  actionTile: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingVertical: spacing.xl },
  actionText: { textAlign: 'center', color: colors.textPrimary },
  dock: {
    // Break out of the container's horizontal padding so the sheet spans full width.
    marginHorizontal: -spacing.lg,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl, paddingBottom: spacing.xl,
    gap: spacing.md,
    // Shadow cast upward, like a sheet lifting off the screen.
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 12,
  },
  dockHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dockChevron: { marginLeft: 'auto' },
  inputWrap: {
    flexDirection: 'row', alignItems: 'flex-end',
    borderWidth: 1, borderColor: colors.violetBorder, borderRadius: radius.md,
    padding: spacing.sm, gap: spacing.sm,
  },
  input: {
    flex: 1, fontFamily: 'Poppins-Regular', color: colors.textPrimary,
    paddingHorizontal: spacing.sm, maxHeight: 80,
  },
  sendBtn: {
    width: 40, height: 40, borderRadius: radius.md,
    alignItems: 'center', justifyContent: 'center',
  },
  suggestRow: { flexDirection: 'row', gap: spacing.sm },
  suggestChip: {
    backgroundColor: colors.violetTint, borderRadius: radius.pill,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
  },
  manualBtn: { alignItems: 'center', paddingVertical: spacing.md, borderWidth: 1, borderColor: colors.textSecondary },
  manualText: { color: colors.textPrimary },
});

export default AddMedicationScreen;
