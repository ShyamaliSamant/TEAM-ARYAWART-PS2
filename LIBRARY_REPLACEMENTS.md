# Library Replacement Details

## 📚 Complete Reference for All Library Conversions

### 1️⃣ Routing & Navigation

#### Web: react-router-dom
```jsx
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/demo" element={<Dashboard />} />
  </Routes>
  <Link to="/dashboard">Dashboard</Link>
</BrowserRouter>
```

#### Mobile: @react-navigation/native
```jsx
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

<NavigationContainer>
  <Tab.Navigator>
    <Tab.Screen name="Home" component={Home} />
    <Tab.Screen name="Dashboard" component={Dashboard} />
  </Tab.Navigator>
</NavigationContainer>
```

**Key Differences:**
- Tab-based navigation (bottom tabs) instead of header-based
- Screen components passed as `component` prop
- Navigation stack for nested screens
- Touch gesture support built-in

---

### 2️⃣ Styling

#### Web: Tailwind CSS
```jsx
<div className="bg-surface-900 rounded-lg p-4 border border-neon-green/30 flex flex-col gap-4">
  <span className="text-neon-green font-bold text-sm uppercase">Label</span>
</div>
```

#### Mobile: NativeWind + StyleSheet
```jsx
const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface[900],
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.neon.green + '30',
    flexDirection: 'column',
    gap: 16,
  },
  label: {
    color: COLORS.neon.green,
    fontWeight: '700',
    fontSize: 12,
    textTransform: 'uppercase',
  }
})

<View style={styles.container}>
  <Text style={styles.label}>Label</Text>
</View>
```

**Key Differences:**
- No class names - use StyleSheet objects
- Style properties use camelCase
- Colors need hex codes (can use string concatenation)
- `gap` requires Flexbox layout
- Border color combined with width

**Common Conversions:**
| Tailwind | React Native |
|----------|--------------|
| `p-4` | `padding: 16` |
| `rounded-lg` | `borderRadius: 12` |
| `border` | `borderWidth: 1` |
| `flex` | `display: 'flex'` |
| `flex-col` | `flexDirection: 'column'` |
| `gap-4` | `gap: 16` |
| `text-sm` | `fontSize: 12` |
| `font-bold` | `fontWeight: '700'` |

---

### 3️⃣ UI Components

#### Web: HTML + CSS
```jsx
<button className="px-4 py-2 rounded-lg bg-neon-green text-black">
  Click Me
</button>

<div className="relative inset-0">Content</div>
```

#### Mobile: React Native
```jsx
<Pressable 
  style={styles.button}
  onPress={handlePress}
  android_ripple={{ color: 'rgba(255, 255, 255, 0.1)' }}
>
  <Text style={styles.buttonText}>Click Me</Text>
</Pressable>

<View style={{ position: 'absolute', inset: 0 }}>Content</View>
```

**Component Mapping:**
| HTML | React Native |
|------|--------------|
| `<div>` | `<View>` |
| `<span>` | `<Text>` |
| `<button>` | `<Pressable>` / `<TouchableOpacity>` |
| `<input>` | `<TextInput>` |
| `<img>` | `<Image>` |
| `<scroll>` | `<ScrollView>` / `<FlatList>` |
| `<select>` | `<Picker>` (from react-native-picker) |
| `<textarea>` | `<TextInput multiline>` |

---

### 4️⃣ Animations

#### Web: Framer Motion
```jsx
import { motion, AnimatePresence } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.5, ease: 'easeOut' }}
/>

<motion.div
  animate={{ rotate: 360, scale: [1, 1.1, 1] }}
  transition={{ duration: 2, repeat: Infinity }}
/>
```

#### Mobile: React Native Reanimated
```jsx
import Animated, {
  FadeIn, SlideInUp, FadeOut,
  useSharedValue, useAnimatedStyle, withTiming, interpolate
} from 'react-native-reanimated'

// Preset animations
<Animated.View entering={FadeIn.duration(500)}>
  <Text>Animated In</Text>
</Animated.View>

// Custom shared value animations
const rotation = useSharedValue(0)
rotation.value = withTiming(360, { duration: 2000 })
const animStyle = useAnimatedStyle(() => ({
  transform: [{ rotate: `${rotation.value}deg` }]
}))
<Animated.View style={animStyle} />

// Scale animation with sequence
const scale = useSharedValue(1)
scale.value = withRepeat(
  withSequence(
    withTiming(1.1, { duration: 300 }),
    withTiming(1, { duration: 300 })
  ),
  -1,
  true
)
```

**Key Differences:**
- Use `useSharedValue` for animated state
- Use `useAnimatedStyle` to create style objects
- `withTiming` instead of duration
- `withRepeat` for infinite animations
- No exit animations in list (use layout animations)
- Gesture-driven animations via gesture handlers

---

### 5️⃣ Charts & Data Visualization

#### Web: Recharts
```jsx
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

<ResponsiveContainer width="100%" height={300}>
  <AreaChart data={data}>
    <defs>
      <linearGradient id="colorValue">
        <stop offset="0%" stopColor="#00ff88" stopOpacity={0.8}/>
        <stop offset="100%" stopColor="#00ff88" stopOpacity={0}/>
      </linearGradient>
    </defs>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Area type="monotone" dataKey="value" stroke="#00ff88" fill="url(#colorValue)" />
  </AreaChart>
</ResponsiveContainer>
```

#### Mobile: react-native-chart-kit
```jsx
import { LineChart, BarChart } from 'react-native-chart-kit'
import { Dimensions } from 'react-native'

const screenWidth = Dimensions.get("window").width

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      data: [20, 45, 28, 80, 99, 43]
    }
  ]
}

const chartConfig = {
  backgroundColor: "#e26a00",
  backgroundGradientFrom: "#fb8500",
  backgroundGradientTo: "#ffb703",
  color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
  strokeWidth: 2,
}

<LineChart
  data={data}
  width={screenWidth}
  height={220}
  chartConfig={chartConfig}
/>
```

**Chart Types Available:**
- LineChart
- BarChart
- PieChart
- ProgressChart
- ContributionGraph
- StackedBarChart

---

### 6️⃣ Icons

#### Web: lucide-react
```jsx
import { Activity, Zap, AlertTriangle, Cpu, Plus, X } from 'lucide-react'

<Activity size={24} color="#00ff88" strokeWidth={2} />
<Zap size={16} />
<X size={20} />
```

#### Mobile: expo-vector-icons
```jsx
import { MaterialCommunityIcons, AntDesign, Feather } from '@expo/vector-icons'

<MaterialCommunityIcons name="chart-line" size={24} color="#00ff88" />
<AntDesign name="plus" size={20} color="#00ff88" />
<Feather name="x" size={24} />
```

**Icon Families:**
- MaterialCommunityIcons - 6000+ icons
- MaterialIcons - Material Design
- FontAwesome5 - Popular icons
- Feather - Minimalist icons
- Entypo - Detailed icons

**Find Icon Names:**
https://icons.expo.fyi/

---

### 7️⃣ Lists & Scrolling

#### Web: Array mapping
```jsx
{items.map((item, idx) => (
  <div key={idx} className="p-4">
    <h3>{item.title}</h3>
    <p>{item.description}</p>
  </div>
))}
```

#### Mobile: FlatList (optimized)
```jsx
import { FlatList } from 'react-native'

<FlatList
  data={items}
  renderItem={({ item, index }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  )}
  keyExtractor={(item, index) => `${item.id}-${index}`}
  scrollEnabled={true}
  nestedScrollEnabled={true}
  removeClippedSubviews={false}
/>
```

**Why FlatList?**
- Virtualized rendering (only visible items rendered)
- Better memory management
- Horizontal/vertical scroll
- Pull-to-refresh support
- Sticky headers

---

### 8️⃣ Modals & Dialogs

#### Web: Portal/Overlay
```jsx
{showModal && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
    <div className="bg-white rounded-lg p-8">
      Modal Content
    </div>
  </div>
)}
```

#### Mobile: Modal Component
```jsx
import { Modal } from 'react-native'

<Modal
  visible={showModal}
  transparent
  animationType="fade"
  onRequestClose={handleClose}
>
  <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}>
    <Pressable onPress={handleClose} style={StyleSheet.absoluteFill} />
    <View style={styles.modal}>
      Modal Content
    </View>
  </View>
</Modal>
```

---

### 9️⃣ State Management

#### Web: Context API + useState
```jsx
const MyContext = createContext()

function Provider({ children }) {
  const [state, setState] = useState()
  return (
    <MyContext.Provider value={{ state, setState }}>
      {children}
    </MyContext.Provider>
  )
}

function useMyContext() {
  return useContext(MyContext)
}
```

#### Mobile: Same approach (Context API works identically)
```jsx
// Exact same code - Context API is platform-agnostic
const SimulationContext = createContext()

export function SimulationProvider({ children }) {
  const [demoActive, setDemoActive] = useState(false)
  // ... rest of logic
  return (
    <SimulationContext.Provider value={{ demoActive, setDemoActive, ... }}>
      {children}
    </SimulationContext.Provider>
  )
}

export function useSimulation() {
  return useContext(SimulationContext)
}
```

---

### 🔟 API & HTTP Requests

#### Web & Mobile: Fetch API (same)
```jsx
// Both use identical fetch
const response = await fetch('https://api.example.com/data', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
})

const data = await response.json()
```

**Mobile specific considerations:**
```jsx
import * as Network from 'expo-network'

// Check connectivity
const isConnected = await Network.getNetworkStateAsync()

// Handle offline
if (!isConnected.isInternetReachable) {
  // Use cached data
}
```

---

### 1️⃣1️⃣ Storage

#### Web: localStorage
```jsx
localStorage.setItem('key', JSON.stringify(data))
const data = JSON.parse(localStorage.getItem('key'))
```

#### Mobile: AsyncStorage
```jsx
import AsyncStorage from '@react-native-async-storage/async-storage'

await AsyncStorage.setItem('key', JSON.stringify(data))
const data = JSON.parse(await AsyncStorage.getItem('key'))
```

---

### 1️⃣2️⃣ Permissions

#### Web: Browser permissions
```js
// Microphone
const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
```

#### Mobile: Expo permissions
```jsx
import * as Permissions from 'expo-permissions'

const { status } = await Permissions.askAsync(Permissions.AUDIO)
if (status === 'granted') {
  // Start recording
}
```

---

## Quick Conversion Checklist

- [x] Replace react-router with @react-navigation
- [x] Convert Tailwind to StyleSheet + NativeWind
- [x] Replace HTML elements with React Native components
- [x] Convert Framer Motion to Reanimated
- [x] Replace Recharts with react-native-chart-kit
- [x] Replace lucide-react with expo-vector-icons
- [x] Update API endpoints for mobile
- [x] Add permissions for recording (if needed)
- [x] Test touch interactions
- [x] Test on both iOS and Android

## Resources

- [React Native Official Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Reanimated API](https://docs.swmansion.com/react-native-reanimated/)
- [Chart Kit](https://github.com/indiespirit/react-native-chart-kit)
- [Expo Vector Icons](https://icons.expo.fyi/)
