# 이상심리학 게임 학습 (Abnormal Psychology Game Learning)

이상심리학 용어를 8가지 게임 + 실전문제로 학습하는 웹앱. 13개 카테고리.

## 프로젝트 구조

```
abnormal_psychology/
├── index.html                  # 메인 SPA 셸 (라우터, 공통 UI)
├── css/
│   └── style.css               # 전체 스타일 (CSS 변수, 다크모드, 애니메이션)
├── js/
│   ├── app.js                  # SPA 라우터, 데이터 로더, 유틸
│   ├── sound.js                # 사운드 시스템 (Web Audio API 합성)
│   ├── components.js           # 공통 컴포넌트 (점수, 타이머, 콤보, 별점, 컨페티)
│   ├── game-quiz.js            # 게임 1: 4지선다 퀴즈
│   ├── game-card.js            # 게임 2: 카드 매칭
│   ├── game-typing.js          # 게임 3: 타이핑 낙하
│   ├── game-swipe.js           # 게임 4: 스와이프 분류
│   ├── game-connect.js         # 게임 5: 선 잇기
│   ├── game-crossword.js       # 게임 6: 십자말 퍼즐
│   ├── game-hierarchy.js       # 게임 7: 계층 분류
│   ├── game-timeline.js        # 게임 8: 순서 배열
│   ├── game-exam.js            # 실전문제 풀기
│   └── game-english.js         # 영어공부하기
├── .claude/commands/           # 스킬 (슬래시 커맨드)
│   ├── generate-terms.md       # /generate-terms — 카테고리별 용어 JSON 생성
│   ├── validate-terms.md       # /validate-terms — 12항목 품질 검증
│   └── generate-quiz.md        # /generate-quiz — 퀴즈 문제 JSON 생성
├── data/
│   ├── terms/                  # 카테고리별 용어 JSON (13개 파일)
│   │   ├── found.json          # FOUND — 이상심리학 기초와 모형
│   │   ├── assess.json         # ASSESS — 평가와 진단분류
│   │   ├── anxiety.json        # ANXIETY — 불안장애
│   │   ├── obsess.json         # OBSESS — 강박 및 관련 장애
│   │   ├── trauma.json         # TRAUMA — 외상 및 스트레스 관련 장애
│   │   ├── mood.json           # MOOD — 우울장애와 양극성 장애
│   │   ├── schizo.json         # SCHIZO — 조현병 스펙트럼 장애
│   │   ├── person.json         # PERSON — 성격장애
│   │   ├── subst.json          # SUBST — 물질관련 및 중독 장애
│   │   ├── somdis.json         # SOMDIS — 신체증상 및 해리장애
│   │   ├── eating.json         # EATING — 섭식장애
│   │   ├── sexual.json         # SEXUAL — 성관련 및 충동조절 장애
│   │   └── neuro.json          # NEURO — 신경발달 및 신경인지장애
│   ├── exam/
│   │   └── exam-data.js        # 기출문제 데이터 (준비 중)
│   ├── quiz/                   # 퀴즈 문제 JSON (선택적)
│   └── game/                   # 게임 데이터 JSON (선택적)
└── CLAUDE.md
```

## 기술 스택

- **프론트엔드**: HTML5 + CSS3 + Vanilla JS (프레임워크 없음)
- **SPA**: 해시 기반 라우팅 (index.html 단일 진입점)
- **사운드**: Web Audio API 프로그래밍 합성 (외부 파일 불필요)
- **저장**: localStorage 기반 진행도 추적
- **배포**: TBD
- **리포**: TBD
- **상위 프로젝트**: `psy-study/` (심리학 과목 통합 관리)
- **localStorage 접두사**: `abnpsy_` (theme, leaderboard, progress)

## 8가지 게임 + 실전문제 + 영어공부

| 게임 | 파일 | 메커니즘 | 데이터 활용 |
|------|------|---------|------------|
| 4지선다 퀴즈 | game-quiz.js | 정의→용어, 용어→정의, 연구자→개념 | definition, quiz_hints, related_concepts |
| 카드 매칭 | game-card.js | 메모리 게임, 한↔영 짝 맞추기 | terminology_ko, terminology_en |
| 타이핑 낙하 | game-typing.js | 떨어지는 정의, 용어 타이핑 | definition, terminology_ko/en |
| 스와이프 분류 | game-swipe.js | Tinder 스타일 2개 카테고리 분류 | category, terminology |
| 선 잇기 | game-connect.js | 별자리 테마, 연구자↔개념 연결 | key_researchers, terminology |
| 십자말 퍼즐 | game-crossword.js | 한글 십자말, 정의=힌트 | terminology_ko, definition |
| 계층 분류 | game-hierarchy.js | 트리 구조 드래그 배치 | category, sub_types |
| 순서 배열 | game-timeline.js | 역사/과정 순서 정렬 | 사전 정의 순서 세트 |
| **실전문제 풀기** | game-exam.js | 기출 랜덤 10문제 | EXAM_DATA (준비 중) |
| **영어공부하기** | game-english.js | ko2en 타이핑 + en2ko 4지선다 | terminology_ko, terminology_en |

## 카테고리 코드 (13개)

| 코드 | 한국어 | 영어 | 파일 | 용어 수 |
|------|--------|------|------|--------|
| FOUND | 이상심리학 기초와 모형 | Foundations and Models | found.json | TBD |
| ASSESS | 평가와 진단분류 | Assessment and Classification | assess.json | TBD |
| ANXIETY | 불안장애 | Anxiety Disorders | anxiety.json | TBD |
| OBSESS | 강박 및 관련 장애 | OCD and Related Disorders | obsess.json | TBD |
| TRAUMA | 외상 및 스트레스 관련 장애 | Trauma and Stressor-Related Disorders | trauma.json | TBD |
| MOOD | 우울장애와 양극성 장애 | Mood Disorders | mood.json | TBD |
| SCHIZO | 조현병 스펙트럼 장애 | Schizophrenia Spectrum | schizo.json | TBD |
| PERSON | 성격장애 | Personality Disorders | person.json | TBD |
| SUBST | 물질관련 및 중독 장애 | Substance and Addictive Disorders | subst.json | TBD |
| SOMDIS | 신체증상 및 해리장애 | Somatic and Dissociative Disorders | somdis.json | TBD |
| EATING | 섭식장애 | Eating Disorders | eating.json | TBD |
| SEXUAL | 성관련 및 충동조절 장애 | Sexual and Impulse-Control Disorders | sexual.json | TBD |
| NEURO | 신경발달 및 신경인지장애 | Neurodevelopmental and Neurocognitive Disorders | neuro.json | TBD |

## 용어 객체 스키마 (필수 12필드)

```json
{
  "id": "ANXIETY_GAD_001",
  "terminology": "범불안장애 (Generalized Anxiety Disorder)",
  "terminology_ko": "범불안장애",
  "terminology_en": "Generalized Anxiety Disorder",
  "category": "ANXIETY",
  "category_name": "불안장애 (Anxiety Disorders)",
  "definition": "한국어 정의 1-2문장",
  "definition_en": "English definition",
  "significance": "이상심리학에서의 의의/중요성",
  "key_researchers": [
    {"name_ko": "연구자 한국어", "name_en": "Researcher English", "contribution": "주요 기여"}
  ],
  "related_concepts": [
    {"name_ko": "관련개념", "name_en": "Related Concept", "id": "ANXIETY_XX_002"}
  ],
  "sub_types": [],
  "quiz_hints": {
    "mnemonic": "암기 팁",
    "differential": "유사 개념과의 구분",
    "key_point": "핵심 포인트",
    "common_mistake": "흔한 오류"
  }
}
```

## 데이터 작업 워크플로우

1. `/generate-terms {카테고리}` — 용어 JSON 생성 → `data/terms/`
2. `/validate-terms {파일 또는 ALL}` — 12개 항목 품질 검증 + 교차 참조
3. `/generate-quiz {유형} {카테고리} {수량}` — 퀴즈 문제 JSON 생성 → `data/quiz/`

## 병렬 작업 가이드

Agent(Task 도구)로 여러 카테고리를 동시에 생성할 수 있다:
- 각 에이전트에게 generate-terms 스킬의 규칙과 스키마를 전달
- 카테고리 간 ID 충돌 없음 (ID에 카테고리 코드 포함)
- 생성 후 validate-terms ALL로 교차 검증

## 데이터 품질 기준

- 모든 용어는 한/영 병기
- 정의는 Barlow & Durand / Comer / Kring 수준의 정확성
- 핵심 연구자와 대표 실험 반드시 포함
- 퀴즈 오답 선택지는 혼동 가능한 유사 개념에서 선택

## 참고 교재

- Barlow, D. H. & Durand, V. M. (2023). *Abnormal Psychology: An Integrative Approach* (9th ed.). Cengage.
- Kring, A. M. et al. (2018). *Abnormal Psychology* (14th ed.). Wiley.
- Comer, R. J. & Comer, J. S. (2021). *Abnormal Psychology* (11th ed.). Worth Publishers.
- 권석만 (2013). *현대 이상심리학* (2판). 학지사.
- 최정윤, 박경, 서혜희 (2018). *이상심리학* (3판). 학지사.

## 변경 이력

### 2026-02-23

#### 프로젝트 생성
- psy-study/abnormal_psychology/ 디렉토리 생성
- intro_psychology 템플릿 기반 스캐폴딩
- 13개 카테고리 설계
- 용어 데이터 생성 예정
