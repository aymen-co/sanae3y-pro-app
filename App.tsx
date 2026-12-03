import React, { useState } from 'react';
import { I18nManager, View, StyleSheet } from 'react-native';
import SplashScreen from './src/pages/SplashScreen';
import LoginScreen from './src/pages/LoginScreen';
import HomeScreen from './src/pages/HomeScreen';
import OrdersScreen from './src/pages/OrdersScreen';
import MenuScreen from './src/pages/MenuScreen';
import ProfileScreen from './src/pages/ProfileScreen';
import CategoriesScreen from './src/pages/CategoriesScreen';
import OrderFormScreen from './src/pages/OrderFormScreen';
import BottomNav, { TabKey } from './src/components/BottomNav';
import { colors } from './src/styles/colors';
import { logout } from './src/api/session';

try {
  I18nManager.allowRTL(true);
  I18nManager.forceRTL(true);
} catch {}

type Screen = 'splash' | 'login' | 'main' | 'categories' | 'orderForm' | 'profile';

// Preview helper (web): open a screen directly via ?screen=login|home|orders|menu|profile|categories|orderForm
function initialScreen(): { screen: Screen; tab: TabKey } {
  if (typeof window !== 'undefined' && window.location && window.location.search) {
    const q = new URLSearchParams(window.location.search).get('screen');
    if (q === 'login') return { screen: 'login', tab: 'home' };
    if (q === 'home') return { screen: 'main', tab: 'home' };
    if (q === 'orders') return { screen: 'main', tab: 'orders' };
    if (q === 'menu') return { screen: 'main', tab: 'menu' };
    if (q === 'profile') return { screen: 'profile', tab: 'menu' };
    if (q === 'categories') return { screen: 'categories', tab: 'home' };
    if (q === 'orderForm') return { screen: 'orderForm', tab: 'home' };
  }
  return { screen: 'splash', tab: 'home' };
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(initialScreen().screen);
  const [tab, setTab] = useState<TabKey>(initialScreen().tab);
  const [categoryId, setCategoryId] = useState<string>('carpenter');

  const openCategory = (id: string) => {
    setCategoryId(id);
    setScreen('orderForm');
  };

  let content: React.ReactNode = null;

  if (screen === 'splash') {
    content = <SplashScreen onDone={() => setScreen('login')} />;
  } else if (screen === 'login') {
    content = <LoginScreen onLogin={() => { setTab('home'); setScreen('main'); }} />;
  } else if (screen === 'categories') {
    content = <CategoriesScreen onBack={() => setScreen('main')} onPick={openCategory} />;
  } else if (screen === 'orderForm') {
    content = (
      <OrderFormScreen
        categoryId={categoryId}
        onBack={() => setScreen('categories')}
        onDone={() => { setTab('orders'); setScreen('main'); }}
      />
    );
  } else if (screen === 'profile') {
    content = <ProfileScreen onBack={() => setScreen('main')} />;
  } else {
    content = (
      <View style={styles.mainWrap}>
        <View style={{ flex: 1 }}>
          {tab === 'home' && (
            <HomeScreen onShowAllCategories={() => setScreen('categories')} onPickCategory={openCategory} />
          )}
          {tab === 'orders' && <OrdersScreen onNewOrder={() => setScreen('categories')} />}
          {tab === 'menu' && (
            <MenuScreen onProfile={() => setScreen('profile')} onLogout={() => { logout(); setScreen('login'); }} />
          )}
        </View>
        <BottomNav active={tab} onNavigate={setTab} />
      </View>
    );
  }

  return <View style={styles.root}>{content}</View>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.page },
  mainWrap: { flex: 1 },
});
