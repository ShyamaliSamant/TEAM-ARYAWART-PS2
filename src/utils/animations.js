import { useSharedValue, withSpring, withTiming, withRepeat, withSequence } from 'react-native-reanimated';

export const createPulseAnimation = (scale = [1, 1.1, 1], duration = 2000) => {
  const animValue = useSharedValue(0);
  
  animValue.value = withRepeat(
    withSequence(
      withTiming(1, { duration }),
      withTiming(0, { duration: 0 })
    ),
    -1,
    true
  );
  
  return animValue;
};

export const createGlowAnimation = (duration = 1500) => {
  const glowValue = useSharedValue(0);
  
  glowValue.value = withRepeat(
    withSequence(
      withTiming(1, { duration }),
      withTiming(0, { duration })
    ),
    -1,
    true
  );
  
  return glowValue;
};

export const createRotationAnimation = (duration = 8000) => {
  const rotation = useSharedValue(0);
  
  rotation.value = withRepeat(
    withTiming(360, { duration }),
    -1,
    false
  );
  
  return rotation;
};
