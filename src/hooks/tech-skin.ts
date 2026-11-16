import { onUnmounted, watch } from 'vue';
import { useAppStore } from '@/store';

/**
 * 科技皮肤开关：把 appStore.techSkin 同步为 html.tech-skin class。
 * 只在样式层生效，不改变 Arco 的 light/dark 主题状态，关闭即可完全还原。
 */
export default function useTechSkin() {
  const appStore = useAppStore();

  watch(
    () => appStore.techSkin,
    (enabled) => {
      document.documentElement.classList.toggle('tech-skin', Boolean(enabled));
    },
    { immediate: true },
  );

  // 组件卸载时清理全局 class，避免热更新 / 测试环境残留。
  onUnmounted(() => {
    document.documentElement.classList.remove('tech-skin');
  });
}
