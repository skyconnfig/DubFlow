/**
 * Naive UI 主题覆盖配置
 *
 * 主色：绿色 #18A058
 * 参考 Figma 设计令牌注入 themeOverrides
 */

import type { GlobalThemeOverrides } from 'naive-ui'

export const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#18A058',
    primaryColorHover: '#36AD6A',
    primaryColorPressed: '#0E7A42',
    primaryColorSuppl: '#18A058',
    textColorBase: '#1F2937',
    textColor2: '#6B7280',
    borderColor: '#E5E7EB',
    borderRadius: '6px',
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans SC', sans-serif",
  },
  Menu: {
    itemColorActive: 'rgba(24, 160, 88, 0.12)',
    itemTextColorActive: '#18A058',
    arrowColorActive: '#18A058',
  },
  Button: {
    borderRadius: '6px',
  },
  Card: {
    borderRadius: '8px',
    borderColor: '#E5E7EB',
    paddingMedium: '20px',
  },
  Table: {
    borderRadius: '6px',
    tdColor: '#FFFFFF',
    thColor: '#F9FAFB',
    borderColor: '#E5E7EB',
  },
  DataTable: {
    borderRadius: '6px',
    tdColor: '#FFFFFF',
    thColor: '#F9FAFB',
    borderColor: '#E5E7EB',
  },
}
