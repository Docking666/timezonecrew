
## 1. Architecture Design
```mermaid
graph TD
  A["React Frontend"] --> B["Three.js 3D Scene"]
  A --> C["Tailwind CSS Styling"]
  A --> D["Zustand State Management"]
  A --> E["Timezone Utils"]
  A --> F["Schedule Parser"]
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + Vite
- **3D Library**: three.js + @react-three/fiber + @react-three/drei
- **Styling**: Tailwind CSS@3
- **State Management**: Zustand
- **Timezone Handling**: date-fns-tz + luxon
- **Icons**: lucide-react

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 主应用页面 |
| /share/:id | 共享链接页面 |

## 4. Data Model

### 4.1 Team Member Type Definition
```typescript
interface TeamMember {
  id: string;
  name: string;
  timezone: string;
  avatar?: string;
  workingHours: {
    start: string; // "09:00"
    end: string; // "18:00"
  };
}
```

### 4.2 App State (Zustand)
```typescript
interface AppState {
  members: TeamMember[];
  addMember: (member: Omit&lt;TeamMember, 'id'&gt;) =&gt; void;
  removeMember: (id: string) =&gt; void;
  updateMember: (id: string, member: Partial&lt;TeamMember&gt;) =&gt; void;
  currentTime: Date;
  parsedSchedule: ParsedSchedule | null;
  setParsedSchedule: (schedule: ParsedSchedule | null) =&gt; void;
}
```

### 4.3 Parsed Schedule Type
```typescript
interface ParsedEvent {
  originalText: string;
  startTime: Date;
  endTime?: Date;
  localTimes: { [memberId: string]: Date };
}

interface ParsedSchedule {
  events: ParsedEvent[];
  rawText: string;
}
```

## 5. File Structure
```
/workspace
├── src/
│   ├── components/
│   │   ├── Globe3D.tsx          # 3D 地球仪组件
│   │   ├── TimezoneCard.tsx    # 时区卡片
│   │   ├── ScheduleParser.tsx  # 日程解析器
│   │   ├── FreeTimeHeatmap.tsx # 空闲热力图
│   │   ├── AddMemberModal.tsx  # 添加成员弹窗
│   │   └── ShareModal.tsx      # 分享弹窗
│   ├── hooks/
│   │   ├── useTimezone.ts      # 时区处理 hook
│   │   └── useScheduleParser.ts # 日程解析 hook
│   ├── store/
│   │   └── useAppStore.ts      # Zustand store
│   ├── utils/
│   │   ├── timezone.ts         # 时区工具函数
│   │   └── parser.ts           # 日程解析器
│   ├── pages/
│   │   ├── Home.tsx            # 主页
│   │   └── Share.tsx           # 分享页面
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```
