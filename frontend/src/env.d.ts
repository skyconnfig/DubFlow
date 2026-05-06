/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module '@vicons/ionicons5' {
  import type { Component } from 'vue'
  export const MenuOutline: Component
  export const CloseOutline: Component
  export const LogInOutline: Component
  export const PersonOutline: Component
  export const KeyOutline: Component
  export const SettingsOutline: Component
  export const StatsChartOutline: Component
  export const PeopleOutline: Component
  export const ShieldOutline: Component
  export const DocumentTextOutline: Component
  export const ClipboardOutline: Component
  export const BarChartOutline: Component
  export const TrendingUpOutline: Component
  export const PieChartOutline: Component
  export const SpeedometerOutline: Component
  export const GridOutline: Component
  export const FolderOpenOutline: Component
  export const RefreshOutline: Component
  export const SearchOutline: Component
  export const AddOutline: Component
  export const CreateOutline: Component
  export const TrashOutline: Component
  export const ChevronBackOutline: Component
  export const ChevronForwardOutline: Component
  export const ChevronDownOutline: Component
  export const ChevronUpOutline: Component
  export const LogOutOutline: Component
  export const LockClosedOutline: Component
  export const EarthOutline: Component
  export const InformationCircleOutline: Component
  export const WarningOutline: Component
  export const CheckmarkCircleOutline: Component
  export const EllipsisVerticalOutline: Component
  export const TimeOutline: Component
  export const ServerOutline: Component
  export const CloudUploadOutline: Component
}
