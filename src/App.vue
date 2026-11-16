<template>
  <a-config-provider :locale="locale">
    <router-view />
    <global-setting />
  </a-config-provider>
</template>

<!-- 2 -->
<script lang="ts" setup>
  import { computed } from 'vue';
  import enUS from '@arco-design/web-vue/es/locale/lang/en-us';
  import zhCN from '@arco-design/web-vue/es/locale/lang/zh-cn';
  import jaJP from '@arco-design/web-vue/es/locale/lang/ja-jp';
  import GlobalSetting from '@/components/global-setting/index.vue';
  import useLocale from '@/hooks/locale';
  import useTechSkin from '@/hooks/tech-skin';

  // 科技皮肤开关只切换样式 class，不参与路由 / 权限 / 主题状态。
  useTechSkin();
  const { currentLocale } = useLocale();

  const locale = computed(() => {
    switch (currentLocale.value) {
      case 'zh-CN':
        return zhCN;
      case 'en-US':
        return enUS;
      case 'ja-JP':
        return jaJP;
      default:
        return zhCN;
    }
  });
</script>
