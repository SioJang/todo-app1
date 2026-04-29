# 투두리스트 앱 설계 문서

**날짜:** 2026-04-29  
**상태:** 승인됨

---

## 개요

React + Vite 기반의 3컬럼 웹 투두리스트 앱. 오늘/내일/내일모레 날짜별로 할 일을 관리하며, 상단에 다마고치 캐릭터가 완료 현황에 따라 성장하고 감정을 표현한다. 데이터는 localStorage에 저장한다.

---

## 기술 스택

- **프레임워크:** React + Vite (JavaScript, TypeScript 없음)
- **스타일:** CSS Modules
- **드래그앤드롭:** @dnd-kit/sortable
- **저장소:** localStorage
- **빌드/의존성:** npm

---

## UI 레이아웃

### 전체 구조

```
┌─────────────────────────────────────────────────────┐
│              [다마고치 헤더]                         │
│         🐣  레벨 3 · 😊 기분 좋음  [경험치 바]      │
├───────────────┬───────────────┬─────────────────────┤
│     오늘      │     내일      │     내일모레         │
│  [입력 + 추가]│  [입력 + 추가]│  [입력 + 추가]       │
│  [필터 탭]    │  [필터 탭]    │  [필터 탭]           │
│  [할 일 목록] │  [할 일 목록] │  [할 일 목록]        │
└───────────────┴───────────────┴─────────────────────┘
```

### 할 일 아이템

- 드래그 핸들(⠿) + 체크박스 + 텍스트 + 우선순위 배지 + 삭제 버튼
- 기한 초과 항목: 빨간 테두리 강조
- 완료 항목: 텍스트 취소선, 흐리게 표시

### 디자인 원칙

- 미니멀/클린: 흰 배경, 단순한 타이포그래피
- 색상 강조는 우선순위 배지와 기한 초과 표시에만 사용

---

## 컴포넌트 아키텍처

```
App.jsx
├── TodoContext.jsx        ← useReducer + localStorage 동기화
├── TamagotchiHeader.jsx   ← 캐릭터 + 레벨 + 기분 + 경험치 바
└── DayColumn.jsx × 3     ← 날짜(date) prop으로 오늘/내일/내일모레
    ├── AddTodo.jsx        ← 텍스트 입력 + 우선순위 선택 + 추가
    ├── FilterBar.jsx      ← 전체/진행중/완료 탭 (컬럼별 독립 상태)
    └── TodoList.jsx       ← @dnd-kit/sortable 래퍼
        └── TodoItem.jsx   ← 단일 할 일 아이템
```

---

## 데이터 모델

### Todo 항목

```js
{
  id: string,                          // crypto.randomUUID()
  text: string,                        // 할 일 텍스트
  completed: boolean,
  priority: 'high' | 'medium' | 'low',
  dueDate: string,                     // 'YYYY-MM-DD' — 어느 컬럼에 속하는지 결정
  order: number,                       // 컬럼 내 드래그 순서
  createdAt: string                    // ISO datetime
}
```

### 전역 상태

```js
{
  todos: Todo[],
  filters: {
    today:     'all' | 'active' | 'completed',
    tomorrow:  'all' | 'active' | 'completed',
    dayAfter:  'all' | 'active' | 'completed',
  }
}
```

### Reducer 액션

| 액션 | 설명 |
|------|------|
| `ADD_TODO` | 새 할 일 추가 (dueDate는 해당 컬럼의 날짜로 자동 지정) |
| `TOGGLE_TODO` | 완료 상태 토글 |
| `DELETE_TODO` | 할 일 삭제 |
| `SET_PRIORITY` | 우선순위 변경 |
| `REORDER_TODOS` | 드래그앤드롭 후 순서 업데이트 |
| `SET_FILTER` | 컬럼별 필터 변경 |

---

## 다마고치 캐릭터 시스템

### 배치

상단 헤더 중앙에 고정. 레벨, 캐릭터 이모지, 기분 이모지, 경험치 바를 나란히 표시.

### 성장 (완료한 할 일 총 누적 수 기준)

| 레벨 | 완료 수 | 캐릭터 |
|------|---------|--------|
| 1    | 0–4     | 🥚 알  |
| 2    | 5–14    | 🐣 부화 |
| 3    | 15–29   | 🐥 병아리 |
| 4    | 30+     | 🐦 성체 |

경험치 바: 현재 레벨 내 진행도를 시각적으로 표시.

### 기분 (매 렌더링마다 평가, 우선순위 순서로 적용)

| 조건 | 기분 |
|------|------|
| 기한 초과 항목이 1개 이상 | 😢 슬픔 |
| 오늘 할 일이 1개 이상이고 모두 완료 | 😊 기쁨 |
| 현재 시각이 22:00–06:00 | 😴 수면 |
| 그 외 | 😐 보통 |

---

## 핵심 동작 규칙

- 각 컬럼에서 추가한 할 일은 해당 컬럼의 날짜를 `dueDate`로 자동 지정
- 드래그앤드롭은 **같은 컬럼 내** 순서 변경만 지원 (컬럼 간 이동 없음)
- 빈 텍스트 추가는 무시 (입력창 shake 애니메이션으로 피드백)
- 날짜 컬럼은 앱이 처음 열린 시점 기준으로 결정, 새로고침 시 갱신

---

## localStorage 동기화

- 키: `'todos'`
- 앱 시작 시 로드, JSON 파싱 실패 시 빈 배열로 폴백
- `todos` 상태가 변경될 때마다 `useEffect`로 자동 저장
- `filters` 상태는 저장하지 않음 (새로고침 시 '전체' 필터로 초기화)

---

## 프로젝트 구조

```
todo-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.module.css
    ├── context/
    │   └── TodoContext.jsx
    ├── components/
    │   ├── TamagotchiHeader/
    │   │   ├── TamagotchiHeader.jsx
    │   │   └── TamagotchiHeader.module.css
    │   ├── DayColumn/
    │   │   ├── DayColumn.jsx
    │   │   └── DayColumn.module.css
    │   ├── AddTodo/
    │   │   ├── AddTodo.jsx
    │   │   └── AddTodo.module.css
    │   ├── FilterBar/
    │   │   ├── FilterBar.jsx
    │   │   └── FilterBar.module.css
    │   ├── TodoList/
    │   │   ├── TodoList.jsx
    │   │   └── TodoList.module.css
    │   └── TodoItem/
    │       ├── TodoItem.jsx
    │       └── TodoItem.module.css
    └── utils/
        └── dateUtils.js   ← 오늘/내일/내일모레 날짜 계산
```
