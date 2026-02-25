이상심리학 전문가로서 용어 데이터를 기반으로 퀴즈 문제를 생성하라.

## 입력

$ARGUMENTS (퀴즈 유형 + 카테고리 + 수량)

예시:
- `ANXIETY` — 불안장애 카테고리, 기본 유형(4지선다) 20문제
- `MOOD 30문제` — 기분장애, 4지선다 30문제
- `multiple-choice SCHIZO 20문제` — 조현병, 4지선다 20문제
- `true-false PERSON 15문제` — 성격장애, O/X 15문제
- `matching SUBST 10문제` — 물질장애, 매칭형 10문제
- `researcher TRAUMA 10문제` — 외상장애, 연구자 매칭 10문제
- `mixed ANXIETY 30문제` — 불안장애, 모든 유형 혼합 30문제
- `ALL mixed 50문제` — 전 카테고리 혼합 50문제

## 카테고리 코드표

| 코드 | 한국어 | 영어 |
|------|--------|------|
| FOUND | 이상심리학 기초와 모형 | Foundations and Models |
| ASSESS | 평가와 진단분류 | Assessment and Classification |
| ANXIETY | 불안장애 | Anxiety Disorders |
| OBSESS | 강박 및 관련 장애 | OCD and Related Disorders |
| TRAUMA | 외상 및 스트레스 관련 장애 | Trauma and Stressor-Related Disorders |
| MOOD | 우울장애와 양극성 장애 | Mood Disorders |
| SCHIZO | 조현병 스펙트럼 장애 | Schizophrenia Spectrum |
| PERSON | 성격장애 | Personality Disorders |
| SUBST | 물질관련 및 중독 장애 | Substance and Addictive Disorders |
| SOMDIS | 신체증상 및 해리장애 | Somatic and Dissociative Disorders |
| EATING | 섭식장애 | Eating Disorders |
| SEXUAL | 성관련 및 충동조절 장애 | Sexual and Impulse-Control Disorders |
| NEURO | 신경발달 및 신경인지장애 | Neurodevelopmental and Neurocognitive Disorders |

## 레퍼런스

1. `CLAUDE.md`의 카테고리 코드표와 스키마를 **반드시** 참조
2. `data/terms/{category}.json` 파일을 읽어 용어 데이터를 기반으로 문제 생성
3. `data/quiz/` 폴더의 기존 퀴즈 파일을 읽어 **중복 문제 방지**
4. 기존 파일이 있으면 해당 파일에 추가 (없으면 새로 생성)

## 퀴즈 유형별 스키마

### 유형 1: 4지선다 (multiple-choice)

```json
{
  "id": "Q_ANXIETY_MC_001",
  "type": "multiple-choice",
  "category": "ANXIETY",
  "difficulty": "medium",
  "term_id": "ANXIETY_GAD_001",
  "question": "다양한 상황에서 과도한 걱정과 불안이 6개월 이상 지속되는 장애는?",
  "options": [
    {"label": "A", "text": "범불안장애", "is_correct": true},
    {"label": "B", "text": "공황장애", "is_correct": false},
    {"label": "C", "text": "사회불안장애", "is_correct": false},
    {"label": "D", "text": "특정공포증", "is_correct": false}
  ],
  "answer": "A",
  "explanation": "범불안장애는 다양한 상황에 대한 만성적 걱정이 특징이다.",
  "hint": "GAD의 핵심은 '통제할 수 없는 과도한 걱정'입니다."
}
```

### 유형 2: O/X (true-false)

```json
{
  "id": "Q_ANXIETY_TF_001",
  "type": "true-false",
  "category": "ANXIETY",
  "difficulty": "easy",
  "term_id": "ANXIETY_GAD_001",
  "question": "범불안장애의 진단에는 과도한 걱정이 최소 3개월 이상 지속되어야 한다.",
  "answer": false,
  "explanation": "범불안장애의 진단 기준은 6개월 이상이다.",
  "hint": "DSM-5 진단 기간 기준을 확인하세요."
}
```

### 유형 3: 매칭 (matching)

```json
{
  "id": "Q_ANXIETY_MT_001",
  "type": "matching",
  "category": "ANXIETY",
  "difficulty": "medium",
  "term_ids": ["ANXIETY_GAD_001", "ANXIETY_PD_002", "ANXIETY_SAD_003", "ANXIETY_SP_004"],
  "question": "다음 불안장애와 그 핵심 특징을 올바르게 연결하세요.",
  "pairs": [
    {"left": "범불안장애", "right": "다양한 상황에 대한 만성적 걱정"},
    {"left": "공황장애", "right": "갑작스러운 공황 발작의 반복"},
    {"left": "사회불안장애", "right": "사회적 상황에서의 과도한 두려움"},
    {"left": "특정공포증", "right": "특정 대상/상황에 대한 극심한 공포"}
  ],
  "explanation": "각 불안장애는 핵심 증상과 불안의 초점이 다르다."
}
```

### 유형 4: 연구자 매칭 (researcher)

```json
{
  "id": "Q_ANXIETY_RS_001",
  "type": "researcher",
  "category": "ANXIETY",
  "difficulty": "medium",
  "term_id": "ANXIETY_GAD_001",
  "question": "걱정의 회피 이론을 제안한 연구자는?",
  "options": [
    {"label": "A", "text": "토머스 보코벡 (Thomas Borkovec)", "is_correct": true},
    {"label": "B", "text": "아론 벡 (Aaron Beck)", "is_correct": false},
    {"label": "C", "text": "데이비드 바를로 (David Barlow)", "is_correct": false},
    {"label": "D", "text": "조지프 울프 (Joseph Wolpe)", "is_correct": false}
  ],
  "answer": "A",
  "explanation": "보코벡은 걱정이 정서적 처리를 회피하는 기능을 한다는 이론을 제안했다."
}
```

## 문제 생성 규칙

### 공통
1. **ID 형식**: `Q_{CATEGORY}_{유형코드}_{3자리숫자}` (MC/TF/MT/RS)
2. **난이도 분포**: easy 30% / medium 40% / hard 30%
3. **term_id**: 문제가 기반하는 용어의 ID (추적 가능하도록)
4. **explanation**: 정답 이유 + 오답이 왜 틀렸는지 간략 설명

### 4지선다 (multiple-choice) 규칙
1. **문제 출제 방향** (다양하게 혼합):
   - 정의→용어: 정의를 주고 용어 선택
   - 용어→정의: 용어를 주고 정의 선택
   - 사례→개념: 구체적 사례를 주고 해당 개념 선택
   - 구분→차이: 두 개념의 차이점을 묻는 문제
2. **오답 선택지**: `quiz_hints.differential`과 `related_concepts`에서 혼동 가능한 유사 개념 활용
3. **선택지 순서**: 정답 위치를 A/B/C/D에 균등 분배
4. **선택지 길이**: 4개 선택지의 길이가 비슷하게 (정답만 길거나 짧지 않도록)

### O/X (true-false) 규칙
1. 정답 비율: true 50% / false 50%
2. false 문제는 `quiz_hints.common_mistake`에서 착안
3. 미묘하게 틀린 진술 (명백한 거짓 지양)
4. 이중 부정 사용 금지

### 매칭 (matching) 규칙
1. 4~6쌍으로 구성
2. 같은 카테고리 내 유사하지만 구분되는 개념끼리 묶기
3. left-right 쌍이 1:1 대응

### 연구자 매칭 (researcher) 규칙
1. `key_researchers` 데이터 활용
2. 오답 연구자는 같은/유사 카테고리의 다른 연구자에서 선택
3. 연구자의 주요 공헌을 묻는 문제

## 난이도 기준

- **easy**: 핵심 장애의 기본 정의, 대표적 연구자 매칭
- **medium**: 유사 장애 구분, DSM-5 진단 기준, 사례 적용
- **hard**: 미묘한 진단적 차이, 감별 진단, 치료 접근 통합

## 출력

- `data/quiz/{category}.json` 파일로 저장
- 파일명은 소문자: `anxiety.json`, `mood.json` 등
- mixed/ALL인 경우 각 카테고리별 파일에 분배
- JSON 배열 형식: `[ {...}, {...}, ... ]`
- UTF-8 인코딩, 들여쓰기 2칸
- 생성 후 통계 출력:
  - 유형별 문제 수
  - 난이도별 분포
  - 정답 위치 분포 (4지선다의 경우)
  - 참조 용어 수 (전체 용어 대비 커버리지)
